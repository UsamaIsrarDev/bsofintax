import nodemailer from "nodemailer";
import type Mail from "nodemailer/lib/mailer";

/** Server-only helpers shared by every route that sends email. Never import this in a client file. */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_RE = /^[+0-9\s()-]{7,20}$/;
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_RE = /^\d{2}:\d{2}$/;

export const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Strips line breaks so a visitor can never inject extra email headers. */
export const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** Today's date in UK time as "YYYY-MM-DD". */
export const londonToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

export const fail = (error: string, status: number) =>
  Response.json({ ok: false, error }, { status });

/** Reads a trimmed, length-limited string field from a parsed JSON body. */
export const readString = (body: Record<string, unknown>, key: string, max: number) =>
  typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

/** Parses the request body as a JSON object, or returns null. */
export async function readJsonBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await request.json();
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

type MailConfig = {
  host: string;
  port: number;
  user: string;
  pass: string;
  /** The inbox that receives every booking and enquiry. */
  to: string;
  from: string;
};

/** Returns the SMTP settings from the environment, or null when something is missing. */
export function getMailConfig(): MailConfig | null {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.FREE_CONSULTATION_TO;
  const from = process.env.MAIL_FROM ?? user;

  if (!host || !user || !pass || !to || !from) return null;
  return { host, port, user, pass, to, from };
}

export const MAIL_NOT_CONFIGURED =
  "Email is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS and FREE_CONSULTATION_TO.";

type Message = {
  subject: string;
  text: string;
  html: string;
  replyTo?: Mail.Options["replyTo"];
  attachments?: Mail.Attachment[];
};

/** Sends one email to the team inbox. Throws if SMTP rejects it. */
export async function sendToTeam(config: MailConfig, message: Message) {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
  });
  await transporter.sendMail({ from: config.from, to: config.to, ...message });
}

/** Builds the plain table layout used by every notification email. */
export function renderEmail({
  title,
  banner,
  rows,
  footer,
}: {
  title: string;
  /** Optional highlighted notice shown above the details, for example a test-payment warning. */
  banner?: string;
  rows: [string, string][];
  footer: string;
}) {
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
<h2 style="margin:0 0 12px">${escapeHtml(title)}</h2>
${
  banner
    ? `<p style="margin:0 0 16px;padding:10px 12px;background:#fff4d6;border:1px solid #e0b84c;border-radius:4px"><strong>${escapeHtml(banner)}</strong></p>`
    : ""
}<table cellpadding="6" style="border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="color:#555;vertical-align:top"><strong>${escapeHtml(k)}</strong></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:#555;margin-top:16px">${escapeHtml(footer)}</p>
</div>`;

  const text = [
    title,
    ...(banner ? ["", banner] : []),
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
  ].join("\n");

  return { html, text };
}
