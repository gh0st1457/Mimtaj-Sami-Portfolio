export interface ContactFormPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot field — must remain empty for legitimate submissions */
  website?: string;
  /** Client render timestamp in ms for simple bot-speed detection */
  startedAt?: number;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<"fullName" | "email" | "subject" | "message", string>>;
  sanitized: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\r\n/g, "\n");
}

export function validateContactPayload(
  payload: Partial<ContactFormPayload>
): ContactValidationResult {
  const fullName = normalizeText(payload.fullName);
  const email = normalizeText(payload.email);
  const subject = normalizeText(payload.subject);
  const message = normalizeText(payload.message);

  const errors: ContactValidationResult["errors"] = {};

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (fullName.length > 100) {
    errors.fullName = "Full name must be 100 characters or fewer.";
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }

  if (subject.length < 3) {
    errors.subject = "Please enter a brief subject (at least 3 characters).";
  } else if (subject.length > 150) {
    errors.subject = "Subject must be 150 characters or fewer.";
  }

  if (message.length < 15) {
    errors.message =
      "Please share a bit more detail (at least 15 characters).";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3,000 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { fullName, email, subject, message },
  };
}
