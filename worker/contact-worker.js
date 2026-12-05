/**
 * Contact form endpoint for the static portfolio on Cloudflare Pages.
 *
 * This is a standalone Worker — it is NOT part of the Next.js build. Deploy it
 * once, then point the site at it with NEXT_PUBLIC_CONTACT_ENDPOINT.
 *
 * Deploy:
 *   cd worker
 *   npx wrangler deploy
 *
 * Required secrets/vars (see wrangler.toml):
 *   RESEND_API_KEY   secret — https://resend.com api key
 *   CONTACT_TO_EMAIL var    — where inquiries land
 *   CONTACT_FROM_EMAIL var  — verified sender on your Resend domain
 *   ALLOWED_ORIGIN   var    — the exact origin allowed to post (your Pages URL)
 */

const RATE_LIMIT_WINDOW_SECONDS = 15 * 60;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_HUMAN_SUBMIT_MS = 1200;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    },
  });
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeText(value) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\r\n/g, "\n");
}

/**
 * Mirrors src/lib/contact-validation.ts. Duplicated on purpose: the Worker is
 * deployed separately and must not trust the client, so it re-validates
 * everything the browser already checked.
 */
function validate(payload) {
  const fullName = normalizeText(payload.name ?? payload.fullName);
  const email = normalizeText(payload.email);
  const subject = normalizeText(payload.subject);
  const message = normalizeText(payload.message);

  const errors = {};

  if (fullName.length < 2) errors.fullName = "Please enter your full name.";
  else if (fullName.length > 100) errors.fullName = "Full name must be 100 characters or fewer.";

  if (!email || !EMAIL_REGEX.test(email) || email.length > 160)
    errors.email = "Please enter a valid email address.";

  if (subject.length < 3) errors.subject = "Please enter a brief subject.";
  else if (subject.length > 150) errors.subject = "Subject must be 150 characters or fewer.";

  if (message.length < 15) errors.message = "Please share a bit more detail.";
  else if (message.length > 3000) errors.message = "Message must be 3,000 characters or fewer.";

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { fullName, email, subject, message },
  };
}

/**
 * Best-effort rate limiting. Workers are stateless, so this needs KV to be
 * meaningful; without the binding it silently no-ops rather than failing
 * submissions. Bind a KV namespace as CONTACT_RATE_LIMIT to enable it.
 */
async function isRateLimited(env, ip) {
  if (!env.CONTACT_RATE_LIMIT) return false;

  const key = `rl:${ip}`;
  const now = Math.floor(Date.now() / 1000);
  const raw = await env.CONTACT_RATE_LIMIT.get(key);
  const hits = raw ? JSON.parse(raw).filter((ts) => now - ts < RATE_LIMIT_WINDOW_SECONDS) : [];

  if (hits.length >= RATE_LIMIT_MAX_REQUESTS) {
    await env.CONTACT_RATE_LIMIT.put(key, JSON.stringify(hits), {
      expirationTtl: RATE_LIMIT_WINDOW_SECONDS,
    });
    return true;
  }

  hits.push(now);
  await env.CONTACT_RATE_LIMIT.put(key, JSON.stringify(hits), {
    expirationTtl: RATE_LIMIT_WINDOW_SECONDS,
  });
  return false;
}

const contactWorker = {
  async fetch(request, env) {
    const origin = env.ALLOWED_ORIGIN || "*";

    // Preflight. The browser sends this before a cross-origin JSON POST.
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          Vary: "Origin",
        },
      });
    }

    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed." }, 405, origin);
    }

    if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) {
      // Loud failure instead of a silent no-op — same principle as the old
      // route handler, which returned 503 rather than pretending to send.
      return json(
        {
          ok: false,
          error:
            "This endpoint is missing RESEND_API_KEY or CONTACT_TO_EMAIL. Set them with `npx wrangler secret put`.",
        },
        503,
        origin
      );
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ ok: false, error: "Invalid JSON request payload." }, 400, origin);
    }

    // Honeypot: a real visitor never fills this hidden field.
    if (normalizeText(payload.website).length > 0) {
      return json({ ok: false, error: "Submission rejected by spam filter." }, 400, origin);
    }

    // Timing check: a form completed in under a second is almost certainly a bot.
    if (typeof payload.startedAt === "number" && payload.startedAt > 0) {
      if (Date.now() - payload.startedAt < MIN_HUMAN_SUBMIT_MS) {
        return json(
          {
            ok: false,
            error: "Submission was sent too quickly. Please review and try again.",
          },
          400,
          origin
        );
      }
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (await isRateLimited(env, ip)) {
      return json(
        {
          ok: false,
          error:
            "Too many inquiries sent recently. Please wait a few minutes and try again.",
        },
        429,
        origin
      );
    }

    const validation = validate(payload);
    if (!validation.valid) {
      return json(
        {
          ok: false,
          error: "Please correct the highlighted fields.",
          fieldErrors: validation.errors,
        },
        400,
        origin
      );
    }

    const { fullName, email, subject, message } = validation.sanitized;

    const fromEmail =
      env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const text = [
      `Portfolio Inquiry from ${fullName}`,
      `Reply-To: ${email}`,
      `Subject: ${subject}`,
      "",
      message,
    ].join("\n");

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111111; line-height: 1.6; max-width: 600px;">
        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #2563EB; margin-bottom: 16px;">
          Portfolio Contact Form
        </p>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: none; border-top: 1px solid #E5E5E5; margin: 20px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `;

    let resendRes;
    try {
      resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text,
          html,
        }),
      });
    } catch (error) {
      console.error("Resend request failed:", error);
      return json(
        {
          ok: false,
          error:
            "Could not reach the email provider. Please try again, or email directly.",
        },
        502,
        origin
      );
    }

    if (!resendRes.ok) {
      const detail = await resendRes.text();
      console.error("Resend delivery failed:", resendRes.status, detail);
      return json(
        {
          ok: false,
          error:
            "The email provider rejected the message. Check the Resend API key and sender domain.",
        },
        502,
        origin
      );
    }

    return json(
      { ok: true, message: "Thank you. Your message has been sent." },
      200,
      origin
    );
  },
};

export default contactWorker;
