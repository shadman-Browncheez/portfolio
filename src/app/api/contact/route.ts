import { profile } from "@/content/profile";

/**
 * Contact form endpoint. Sends the message by email through Resend's REST API.
 *
 * Environment variables (server only, never exposed to the browser):
 *   RESEND_API_KEY      required to send mail
 *   CONTACT_TO_EMAIL    inbox that receives messages (defaults to the profile email)
 *   CONTACT_FROM_EMAIL  verified sender, e.g. "Portfolio <hello@sadabshadman.com>"
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 100, email: 200, message: 5000 };

// Best-effort, per-instance rate limit: 5 messages per IP every 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function error(message: string, status: number, field?: string) {
  return Response.json({ ok: false, error: message, field }, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return error("The request couldn't be read. Refresh the page and try again.", 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const trap = typeof body.company === "string" ? body.company : "";

  // Bots fill the hidden field; pretend it worked and drop the message.
  if (trap) return Response.json({ ok: true });

  if (!name) return error("Enter your name.", 422, "name");
  if (name.length > LIMITS.name) return error("Your name is too long.", 422, "name");
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email)
    return error("Enter an email address like name@example.com.", 422, "email");
  if (message.length < 10)
    return error("Write a message of at least 10 characters.", 422, "message");
  if (message.length > LIMITS.message)
    return error("Keep your message under 5,000 characters.", 422, "message");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, Date.now())) {
    return error("Too many messages in a short time. Try again in a few minutes.", 429);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return error(
      `The contact form isn't connected yet. Email me directly at ${profile.email}.`,
      503,
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || profile.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n---\nFrom: ${name} <${email}>\nSent from the contact form on your portfolio.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return error(
        `Your message couldn't be sent. Try again, or email me at ${profile.email}.`,
        502,
      );
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return error(
      `Your message couldn't be sent. Try again, or email me at ${profile.email}.`,
      502,
    );
  }
}
