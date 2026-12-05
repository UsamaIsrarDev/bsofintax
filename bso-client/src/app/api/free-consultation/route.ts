import nodemailer from "nodemailer";
import {
  type ConsultationMode,
  bookingServices,
  buildIcs,
  consultationModes,
  dayStatus,
  formatLongDate,
  slotsFor,
} from "@/lib/booking";
import { makeReference } from "@/lib/payment";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+0-9\s()-]{7,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Strips line breaks so a visitor can never inject extra email headers. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** Today's date in UK time as "YYYY-MM-DD". */
const londonToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail("Invalid request.", 400);
  }

  // Honeypot: a real visitor never fills this in. Pretend it worked so bots learn nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true, reference: "" });
  }

  const str = (key: string, max: number) =>
    typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

  const firstName = oneLine(str("firstName", 80));
  const lastName = oneLine(str("lastName", 80));
  const email = oneLine(str("email", 160));
  const phone = oneLine(str("phone", 20));
  const mode = str("mode", 20);
  const serviceId = str("serviceId", 40);
  const date = str("date", 10);
  const time = str("time", 5);

  if (!firstName || !lastName) return fail("Please enter your first and last name.", 400);
  if (!EMAIL_RE.test(email)) return fail("Please enter a valid email address.", 400);
  if (!PHONE_RE.test(phone)) return fail("Please enter a valid phone number.", 400);
  if (!(consultationModes as readonly string[]).includes(mode)) {
    return fail("Please choose a consultation mode.", 400);
  }
  const service = bookingServices.find((s) => s.id === serviceId && s.price > 0);
  if (!service) return fail("Please choose a service.", 400);
  if (!DATE_RE.test(date) || !TIME_RE.test(time))
    return fail("Please choose a date and time.", 400);

  const slot = slotsFor(date).find((s) => s.time === time);
  if (dayStatus(date, londonToday()) !== "open" || !slot?.available) {
    return fail("That time is no longer available. Please choose another.", 409);
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.FREE_CONSULTATION_TO;
  const from = process.env.MAIL_FROM ?? user;

  if (!host || !user || !pass || !to || !from) {
    console.error(
      "[free-consultation] Email is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS and FREE_CONSULTATION_TO.",
    );
    return fail("Booking is temporarily unavailable. Please call or email us instead.", 503);
  }

  const reference = makeReference();
  const fullName = `${firstName} ${lastName}`;
  const when = `${formatLongDate(date)} at ${time} (UK time)`;
  const ics = buildIcs(
    {
      serviceId: "free-30",
      date,
      time,
      info: { firstName, lastName, email, phone, mode: mode as ConsultationMode },
    },
    reference,
  );

  const rows: [string, string][] = [
    ["Reference", reference],
    ["Name", fullName],
    ["Email", email],
    ["Phone", phone],
    ["When", when],
    ["Mode", mode],
    ["Service", service.label],
  ];

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
<h2 style="margin:0 0 12px">New free consultation booking</h2>
<table cellpadding="6" style="border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="color:#555;vertical-align:top"><strong>${escapeHtml(k)}</strong></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:#555;margin-top:16px">Reply to this email to contact the client directly.</p>
</div>`;

  const text = ["New free consultation booking", "", ...rows.map(([k, v]) => `${k}: ${v}`)].join(
    "\n",
  );

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from,
      to,
      replyTo: { name: fullName, address: email },
      subject: `Free consultation: ${fullName}, ${formatLongDate(date)} ${time} [${reference}]`,
      text,
      html,
      attachments: [
        { filename: "consultation.ics", content: ics, contentType: "text/calendar; charset=utf-8" },
      ],
    });
  } catch (err) {
    console.error("[free-consultation] Failed to send email", err);
    return fail("We could not send your booking. Please try again in a moment.", 502);
  }

  return Response.json({ ok: true, reference });
}
