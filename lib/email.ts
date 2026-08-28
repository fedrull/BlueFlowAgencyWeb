import { Resend } from "resend";

// This module is only ever imported from app/api/contact/route.ts (a
// server-only Route Handler), so it never reaches the client bundle.

export type ContactSubmission = {
  name: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  budget: string;
  service: string;
  message: string;
  locale: "en" | "sv";
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const FIELD_LABELS: Record<string, [string, string]> = {
  company: ["Company", "Företag"],
  phone: ["Phone", "Telefon"],
  website: ["Website", "Webbplats"],
  budget: ["Monthly budget", "Månadsbudget"],
  service: ["Interested in", "Intresserad av"],
  language: ["Language", "Språk"],
};

function label(key: keyof typeof FIELD_LABELS, locale: "en" | "sv"): string {
  return FIELD_LABELS[key][locale === "sv" ? 1 : 0];
}

/**
 * Sends a lead-notification email to the agency owner via Resend.
 * Throws if Resend isn't configured or the send fails — callers are
 * expected to catch this and return a safe, generic error to the client.
 */
export async function sendContactNotification(data: ContactSubmission): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    throw new Error("Email delivery is not configured (missing RESEND_API_KEY, CONTACT_FROM_EMAIL or CONTACT_TO_EMAIL).");
  }

  const resend = new Resend(apiKey);

  const rows: [string, string][] = [
    [label("company", data.locale), data.company || "—"],
    ["Email", data.email],
    [label("phone", data.locale), data.phone || "—"],
    [label("website", data.locale), data.website || "—"],
    [label("budget", data.locale), data.budget || "—"],
    [label("service", data.locale), data.service || "—"],
    [label("language", data.locale), data.locale === "sv" ? "Swedish" : "English"],
  ];

  const rowsHtml = rows
    .map(
      ([fieldLabel, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#566072;font-size:13px;white-space:nowrap;vertical-align:top;">${escapeHtml(fieldLabel)}</td><td style="padding:6px 0;color:#0a0f1e;font-size:13px;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:-apple-system,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;">
      <h2 style="color:#0a0f1e;font-size:18px;margin-bottom:4px;">New strategy call request</h2>
      <p style="color:#566072;font-size:13px;margin-top:0;">${escapeHtml(data.name)}</p>
      <table style="border-collapse:collapse;width:100%;margin-top:12px;">${rowsHtml}</table>
      <div style="margin-top:20px;padding-top:16px;border-top:1px solid #e3e8ef;">
        <p style="color:#566072;font-size:13px;margin-bottom:4px;">Message</p>
        <p style="color:#0a0f1e;font-size:14px;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    </div>
  `;

  const text = [
    `New strategy call request from ${data.name}`,
    ...rows.map(([fieldLabel, value]) => `${fieldLabel}: ${value}`),
    "",
    "Message:",
    data.message,
  ].join("\n");

  const result = await resend.emails.send({
    from: fromEmail,
    to: toEmail,
    replyTo: data.email,
    subject: `New lead: ${data.name}${data.company ? ` (${data.company})` : ""}`,
    html,
    text,
  });

  if (result.error) {
    throw new Error(`Resend rejected the email: ${result.error.message}`);
  }
}
