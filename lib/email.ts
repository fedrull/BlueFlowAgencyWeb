import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

// This module is only ever imported from server-only Route Handlers
// (app/api/contact, app/api/lead-magnet), so it never reaches the client bundle.

const GUIDE_PDF_PATH = "/guide-5-misstag-hantverkare.pdf";
const GUIDE_TITLE = "5 misstag lokala hantverkare gör i sin marknadsföring online";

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

/**
 * Sends the lead-magnet guide to a new subscriber and notifies the agency
 * inbox. Throws if Resend isn't configured or either send fails — callers
 * are expected to catch this and return a safe, generic error to the client.
 */
export async function sendLeadMagnetEmails(email: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const notifyEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !fromEmail || !notifyEmail) {
    throw new Error("Email delivery is not configured (missing RESEND_API_KEY, CONTACT_FROM_EMAIL or CONTACT_TO_EMAIL).");
  }

  const resend = new Resend(apiKey);
  const guideUrl = `${siteConfig.siteUrl}${GUIDE_PDF_PATH}`;

  const guideHtml = `
    <div style="font-family:-apple-system,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;">
      <h2 style="color:#0a0f1e;font-size:18px;margin-bottom:8px;">Här är din guide</h2>
      <p style="color:#566072;font-size:14px;line-height:1.6;">${escapeHtml(GUIDE_TITLE)}</p>
      <p style="margin:24px 0;">
        <a href="${guideUrl}" style="display:inline-block;background:#2456e6;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:8px;">
          Ladda ner guiden (PDF)
        </a>
      </p>
      <p style="color:#566072;font-size:13px;">Fungerar inte knappen? Kopiera länken: ${escapeHtml(guideUrl)}</p>
    </div>
  `;

  const guideText = [`Här är din guide: ${GUIDE_TITLE}`, "", `Ladda ner: ${guideUrl}`].join("\n");

  const notificationHtml = `
    <div style="font-family:-apple-system,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;">
      <h2 style="color:#0a0f1e;font-size:18px;margin-bottom:4px;">Ny lead via guide-popup</h2>
      <p style="color:#0a0f1e;font-size:14px;">${escapeHtml(email)}</p>
    </div>
  `;

  const [guideResult, notificationResult] = await Promise.all([
    resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `Din guide: ${GUIDE_TITLE}`,
      html: guideHtml,
      text: guideText,
    }),
    resend.emails.send({
      from: fromEmail,
      to: notifyEmail,
      subject: `Ny lead (guide-popup): ${email}`,
      html: notificationHtml,
      text: `Ny lead via guide-popup: ${email}`,
    }),
  ]);

  if (guideResult.error) {
    throw new Error(`Resend rejected the guide email: ${guideResult.error.message}`);
  }
  if (notificationResult.error) {
    throw new Error(`Resend rejected the notification email: ${notificationResult.error.message}`);
  }
}
