"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  ContactValidationResult,
  validateContactPayload,
} from "@/lib/contact-validation";

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | {
      status: "unconfigured";
      message: string;
      setupInstructions: string[];
    }
  | { status: "error"; message: string };

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    ContactValidationResult["errors"]
  >({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactPayload({
      fullName,
      email,
      subject,
      message,
      website,
    });

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmission({
        status: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setFieldErrors({});
    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...validation.sanitized,
          website,
          startedAt: startedAtRef.current || Date.now() - 3000,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        error?: string;
        fieldErrors?: ContactValidationResult["errors"];
        setupInstructions?: string[];
      };

      if (response.ok && data.ok) {
        setSubmission({
          status: "success",
          message:
            data.message || "Thank you. Your inquiry has been received.",
        });
        setFullName("");
        setEmail("");
        setSubject("");
        setMessage("");
        startedAtRef.current = Date.now();
        return;
      }

      if (data.code === "EMAIL_NOT_CONFIGURED") {
        setSubmission({
          status: "unconfigured",
          message:
            data.error ||
            "Email delivery is not configured on this server yet.",
          setupInstructions: data.setupInstructions ?? [
            "Copy .env.example to .env.local.",
            "Set SMTP or RESEND_API_KEY credentials along with CONTACT_TO_EMAIL.",
            "Restart the Next.js server.",
          ],
        });
        return;
      }

      if (data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }

      setSubmission({
        status: "error",
        message:
          data.error || "Unable to send your message right now. Please try again.",
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "Network error while reaching the contact endpoint. Please try again.",
      });
    }
  }

  const mailtoHref = `mailto:${encodeURIComponent(
    SITE_CONFIG.links.email
  )}?subject=${encodeURIComponent(
    subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nEmail: ${email}\n\n${message}`
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E5E5E5] bg-white p-7 sm:p-9"
    >
      {/* Honeypot field hidden from human users */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block font-mono text-xs uppercase tracking-[0.12em] text-[#111111]"
          >
            Full Name <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (fieldErrors.fullName) {
                setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "fullName-error" : undefined
            }
            className="mt-2 w-full rounded-sm border border-[#E5E5E5] bg-[#F7F7F7]/50 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-600">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-mono text-xs uppercase tracking-[0.12em] text-[#111111]"
          >
            Email Address <span className="text-[#2563EB]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className="mt-2 w-full rounded-sm border border-[#E5E5E5] bg-[#F7F7F7]/50 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="subject"
          className="block font-mono text-xs uppercase tracking-[0.12em] text-[#111111]"
        >
          Subject <span className="text-[#2563EB]">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="Role opportunity, collaboration, or project inquiry"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (fieldErrors.subject) {
              setFieldErrors((prev) => ({ ...prev, subject: undefined }));
            }
          }}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
          className="mt-2 w-full rounded-sm border border-[#E5E5E5] bg-[#F7F7F7]/50 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
        />
        {fieldErrors.subject && (
          <p id="subject-error" className="mt-1.5 text-xs text-red-600">
            {fieldErrors.subject}
          </p>
        )}
      </div>

      <div className="mt-6">
        <label
          htmlFor="message"
          className="block font-mono text-xs uppercase tracking-[0.12em] text-[#111111]"
        >
          Message <span className="text-[#2563EB]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Share details about the role, team, or problem you'd like to discuss..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) {
              setFieldErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
          className="mt-2 w-full resize-y rounded-sm border border-[#E5E5E5] bg-[#F7F7F7]/50 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/70 focus:border-[#2563EB] focus:bg-white focus:outline-none"
        />
        {fieldErrors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-600">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Feedback banners */}
      {submission.status === "success" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <p>{submission.message}</p>
        </div>
      )}

      {submission.status === "error" && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-red-200 bg-red-50/70 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          <p>{submission.message}</p>
        </div>
      )}

      {submission.status === "unconfigured" && (
        <div
          role="status"
          className="mt-6 border border-[#2563EB]/30 bg-[#F7F7F7] p-5 text-sm text-[#111111]"
        >
          <div className="flex items-start gap-2.5">
            <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
            <div>
              <p className="font-medium">{submission.message}</p>
              <p className="mt-1 text-xs text-[#666666]">
                To enable server-side email delivery:
              </p>
              <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-[#333333]">
                {submission.setupInstructions.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {!SITE_CONFIG.placeholders.emailIsPlaceholder && (
                <a
                  href={mailtoHref}
                  className="mt-4 inline-flex items-center gap-2 border border-[#111111] bg-white px-3.5 py-2 text-xs font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open draft in email app</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E5] pt-6">
        <p className="text-xs text-[#666666]">
          Validated on client &amp; server. No third-party tracking.
        </p>

        <button
          type="submit"
          disabled={submission.status === "submitting"}
          aria-busy={submission.status === "submitting"}
          className="inline-flex items-center gap-2 rounded-sm bg-[#111111] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submission.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
