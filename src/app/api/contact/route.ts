import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  ContactFormPayload,
  validateContactPayload,
} from "@/lib/contact-validation";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_HUMAN_SUBMIT_MS = 1200;

const ipSubmissionLog = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const recent = (ipSubmissionLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipSubmissionLog.set(ip, recent);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  let body: Partial<ContactFormPayload>;

  try {
    body = (await request.json()) as Partial<ContactFormPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected by spam filter." },
      { status: 400 }
    );
  }

  // Timing-based bot check
  const now = Date.now();
  if (
    typeof body.startedAt === "number" &&
    now - body.startedAt < MIN_HUMAN_SUBMIT_MS
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Submission was sent too quickly. Please review and try again.",
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp, now)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many inquiries sent recently. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const validation = validateContactPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields.",
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  const { fullName, email, subject, message } = validation.sanitized;

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    process.env.SMTP_USER?.trim() ||
    "";
  const resendApiKey = process.env.RESEND_API_KEY?.trim() || "";
  const smtpHost = process.env.SMTP_HOST?.trim() || "";
  const smtpUser = process.env.SMTP_USER?.trim() || "";
  const smtpPass = process.env.SMTP_PASS?.trim() || "";
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;

  const hasResend = Boolean(resendApiKey && toEmail);
  const hasSmtp = Boolean(smtpHost && smtpUser && smtpPass && toEmail);

  if (!hasResend && !hasSmtp) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Server email credentials are not configured yet, so this message was not sent.",
        setupInstructions: [
          "Copy .env.example to .env.local in the project root.",
          "Configure either SMTP (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL) or RESEND_API_KEY + CONTACT_TO_EMAIL.",
          "Restart the Next.js server so the environment variables are loaded.",
        ],
      },
      { status: 503 }
    );
  }

  const plainBody = [
    `Portfolio Inquiry from ${fullName}`,
    `Reply-To: ${email}`,
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  const htmlBody = `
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

  try {
    if (hasResend) {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() ||
        "Portfolio Contact <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: plainBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const detail = await resendRes.text();
        console.error("Resend delivery failed:", detail);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email provider returned an error while sending your message. Please verify your server email configuration.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you. Your message has been sent.",
      });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 587,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const fromAddress = process.env.CONTACT_FROM_EMAIL?.trim() || smtpUser;

    await transporter.sendMail({
      from: `"Portfolio Contact" <${fromAddress}>`,
      to: toEmail,
      replyTo: `"${fullName.replace(/"/g, "")}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: plainBody,
      html: htmlBody,
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you. Your message has been sent.",
    });
  } catch (error) {
    console.error("Contact email send error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Could not deliver your message due to an email server error. Please verify SMTP credentials or use direct email.",
      },
      { status: 502 }
    );
  }
}
