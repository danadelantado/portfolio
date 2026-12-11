// Vercel Serverless Function: POST /api/contact
// Sends the contact-form message to your inbox through Resend (https://resend.com).
// Required environment variables (set them in Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY    your Resend API key
//   CONTACT_TO_EMAIL  the inbox that receives the messages

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (data._gotcha) return json({ ok: true });

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (!name || name.length > 100) return json({ error: "Invalid name" }, 400);
  if (!EMAIL_RE.test(email) || email.length > 200) return json({ error: "Invalid email" }, 400);
  if (!message || message.length > 5000) return json({ error: "Invalid message" }, 400);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return json({ error: "Server is not configured" }, 500);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email, // pressing "Reply" answers the visitor directly
      subject: `Nuevo contacto desde portafolio: ${name}`,
      text: `¡Alguien quiere ponerse en contacto mediante tu portafolio!:\nContacto: —${name} <${email}>\n\nMensaje: ${message}`,
    }),
  });

  if (!res.ok) return json({ error: "Could not send the email" }, 502);
  return json({ ok: true });
}