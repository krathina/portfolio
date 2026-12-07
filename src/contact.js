// Handles POST /api/contact from the contact form and emails the message.
//
// Configured in Cloudflare (Worker settings), never in this repo:
//   CONTACT_FROM  sender address on the site's domain (plain variable)
//   CONTACT_TO    inbox to deliver to; must be a verified Email Routing destination (secret)
// The visitor's address goes in Reply-To, so replying answers them directly.

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

// One line, no line breaks: stops header injection through the subject or Reply-To.
const oneLine = value => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();

export async function handleContact(request, env) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'Invalid form data.' }, 400);
  }

  // Spam trap: people never see this field, bots often fill it. Pretend success.
  if (oneLine(form.get('website'))) return json({ ok: true });

  const name = oneLine(form.get('name'));
  const email = oneLine(form.get('email'));
  const message = String(form.get('message') ?? '').trim();

  if (!name || !email || !message) return json({ ok: false, error: 'Please fill in all fields.' }, 400);
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return json({ ok: false, error: 'A field is too long.' }, 400);
  }
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: 'Please enter a valid email.' }, 400);
  if (!env.EMAIL || !env.CONTACT_FROM || !env.CONTACT_TO) {
    return json({ ok: false, error: 'Form is not configured.' }, 501);
  }

  try {
    await env.EMAIL.send({
      from: { email: env.CONTACT_FROM, name: 'Website contact form' },
      to: env.CONTACT_TO,
      replyTo: email,
      subject: `Website message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}\n\n-- Sent from the contact form on kalidassrathinam.com`,
    });
    return json({ ok: true });
  } catch (error) {
    console.error('contact form send failed', error?.code, error?.message);
    return json({ ok: false, error: 'Could not send the message.' }, 502);
  }
}
