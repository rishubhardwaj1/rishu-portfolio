import { getMailer, isMailConfigured, mailRecipient } from "@/lib/mail";

/**
 * POST /api/contact — validates, then hands off to the shared
 * nodemailer transporter (src/lib/mail.ts, configured via
 * EMAIL_USER / EMAIL_PASS / EMAIL_TO in .env.local).
 *
 * Returns structured JSON so ContactForm can show real errors:
 *   400 invalid payload · 422 validation failed ·
 *   503 mail not configured · 500 send failure
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 254, message: 5000 } as const;

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

/** Minimal escaping — the values land in an HTML email body. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON payload." }, 400);
  }

  const body = payload as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return json({ error: "Name, email, and message are required." }, 422);
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return json({ error: "One of the fields is too long." }, 422);
  }
  if (!EMAIL_RE.test(email)) {
    return json({ error: "Please provide a valid email address." }, 422);
  }

  if (!isMailConfigured()) {
    return json(
      { error: "Email is not configured on this server yet." },
      503,
    );
  }

  try {
    await getMailer().sendMail({
      from: process.env.EMAIL_USER,
      to: mailRecipient(),
      replyTo: `"${name.replace(/["\\\r\n]/g, "")}" <${email}>`,
      subject: `Portfolio message from ${name}`,
      html: `
        <h2>New contact message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    return json({ ok: true }, 200);
  } catch (error) {
    console.error("[contact] Failed to send message:", error);
    return json({ error: "Failed to send the message. Please try again." }, 500);
  }
}
