import {
  EMAIL_RE,
  MAIL_NOT_CONFIGURED,
  PHONE_RE,
  fail,
  getMailConfig,
  oneLine,
  readJsonBody,
  readString,
  renderEmail,
  sendToTeam,
} from "@/lib/mail";

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  if (!body) return fail("Invalid request.", 400);

  // Honeypot: a real visitor never fills this in. Pretend it worked so bots learn nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const name = oneLine(readString(body, "name", 120));
  const company = oneLine(readString(body, "company", 160));
  const email = oneLine(readString(body, "email", 160));
  const phone = oneLine(readString(body, "phone", 20));
  const service = oneLine(readString(body, "service", 120));
  const timing = oneLine(readString(body, "timing", 120));
  const message = readString(body, "message", 3000);

  if (!name) return fail("Please enter your name.", 400);
  if (!EMAIL_RE.test(email)) return fail("Please enter a valid email address.", 400);
  if (phone && !PHONE_RE.test(phone)) return fail("Please enter a valid phone number.", 400);
  if (body.consent !== true) return fail("Please tick the box to agree to be contacted.", 400);

  const config = getMailConfig();
  if (!config) {
    console.error(`[contact] ${MAIL_NOT_CONFIGURED}`);
    return fail(
      "Our contact form is temporarily unavailable. Please email or call us instead.",
      503,
    );
  }

  const { html, text } = renderEmail({
    title: "New website enquiry",
    rows: [
      ["Name", name],
      ["Company", company || "-"],
      ["Email", email],
      ["Phone", phone || "-"],
      ["Service", service || "-"],
      ["Start", timing || "-"],
      ["Message", message || "-"],
    ],
    footer: "Reply to this email to answer the enquiry directly.",
  });

  try {
    await sendToTeam(config, {
      replyTo: { name, address: email },
      subject: `Website enquiry: ${name}${service ? ` (${service})` : ""}`,
      text,
      html,
    });
  } catch (err) {
    console.error("[contact] Failed to send email", err);
    return fail("We could not send your message. Please try again in a moment.", 502);
  }

  return Response.json({ ok: true });
}
