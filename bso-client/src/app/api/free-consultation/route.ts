import {
  type ConsultationMode,
  bookingServices,
  buildIcs,
  consultationModes,
  dayStatus,
  formatLongDate,
  slotsFor,
} from "@/lib/booking";
import {
  DATE_RE,
  EMAIL_RE,
  MAIL_NOT_CONFIGURED,
  PHONE_RE,
  fail,
  getMailConfig,
  londonToday,
  oneLine,
  readJsonBody,
  readString,
  renderEmail,
  sendToTeam,
  TIME_RE,
} from "@/lib/mail";
import { makeReference } from "@/lib/payment";

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  if (!body) return fail("Invalid request.", 400);

  // Honeypot: a real visitor never fills this in. Pretend it worked so bots learn nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true, reference: "" });
  }

  const firstName = oneLine(readString(body, "firstName", 80));
  const lastName = oneLine(readString(body, "lastName", 80));
  const email = oneLine(readString(body, "email", 160));
  const phone = oneLine(readString(body, "phone", 20));
  const mode = readString(body, "mode", 20);
  const serviceId = readString(body, "serviceId", 40);
  const date = readString(body, "date", 10);
  const time = readString(body, "time", 5);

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

  const config = getMailConfig();
  if (!config) {
    console.error(`[free-consultation] ${MAIL_NOT_CONFIGURED}`);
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

  const { html, text } = renderEmail({
    title: "New free consultation booking",
    rows: [
      ["Reference", reference],
      ["Name", fullName],
      ["Email", email],
      ["Phone", phone],
      ["When", when],
      ["Mode", mode],
      ["Service", service.label],
    ],
    footer: "Reply to this email to contact the client directly.",
  });

  try {
    await sendToTeam(config, {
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
