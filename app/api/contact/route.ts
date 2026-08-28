import { NextResponse } from "next/server";
import { sendContactNotification } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;

type RawPayload = {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  website?: unknown;
  budget?: unknown;
  service?: unknown;
  message?: unknown;
  locale?: unknown;
  // Honeypot — real visitors never fill this in.
  company_website_confirm?: unknown;
};

function asString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  // Best-effort rate limiting per IP — see lib/rate-limit.ts for caveats.
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let raw: RawPayload;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }

  // Honeypot: bots that auto-fill every field will trip this. Pretend
  // success so the bot has no signal to adapt against, but never send
  // an email or do any real work.
  if (asString(raw.company_website_confirm, 50).length > 0) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const locale = raw.locale === "sv" ? "sv" : "en";

  const name = asString(raw.name, MAX_FIELD_LENGTH);
  const email = asString(raw.email, MAX_FIELD_LENGTH);
  const message = asString(raw.message, MAX_MESSAGE_LENGTH);
  const company = asString(raw.company, MAX_FIELD_LENGTH);
  const phone = asString(raw.phone, MAX_FIELD_LENGTH);
  const website = asString(raw.website, MAX_FIELD_LENGTH);
  const budget = asString(raw.budget, MAX_FIELD_LENGTH);
  const service = asString(raw.service, MAX_FIELD_LENGTH);

  if (!name || !email || !message) {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }

  if (!EMAIL_PATTERN.test(email) || email.length > MAX_FIELD_LENGTH) {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }

  try {
    await sendContactNotification({
      name,
      company,
      email,
      phone,
      website,
      budget,
      service,
      message,
      locale,
    });
  } catch (error) {
    // Never leak provider errors, stack traces or config details to the client.
    console.error("Contact form email delivery failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "server_error" }, { status: 502 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
