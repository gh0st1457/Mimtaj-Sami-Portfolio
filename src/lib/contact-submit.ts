import { ContactFormPayload, ContactValidationResult } from "@/lib/contact-validation";

/**
 * Static sites cannot host a route handler, so the contact form posts to an
 * endpoint that lives elsewhere — either the Cloudflare Worker in `worker/`
 * or a hosted form service (Web3Forms, Formspree, Getform, ...).
 *
 * NEXT_PUBLIC_* values are inlined at build time, so changing this requires a
 * rebuild, not just a redeploy.
 */
export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "";

/** Optional. Web3Forms requires it; Formspree and the bundled Worker ignore it. */
export const CONTACT_ACCESS_KEY =
  process.env.NEXT_PUBLIC_CONTACT_ACCESS_KEY?.trim() || "";

export const isContactEndpointConfigured = CONTACT_ENDPOINT.length > 0;

export type ContactSubmitResult =
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string; setupInstructions: string[] }
  | {
      status: "error";
      message: string;
      fieldErrors?: ContactValidationResult["errors"];
    };

const UNCONFIGURED_INSTRUCTIONS = [
  "Set NEXT_PUBLIC_CONTACT_ENDPOINT in .env.local (or in the Cloudflare Pages build settings) to your form endpoint.",
  "Deploy the bundled Cloudflare Worker from worker/, or use a hosted service such as Web3Forms or Formspree.",
  "Rebuild the site — NEXT_PUBLIC_* values are baked in at build time.",
];

/**
 * Posts to the configured endpoint. Never throws: every failure mode is mapped
 * to a result the form can render, because a static site has no server logs to
 * fall back on.
 */
export async function submitContact(
  payload: ContactFormPayload
): Promise<ContactSubmitResult> {
  if (!isContactEndpointConfigured) {
    return {
      status: "unconfigured",
      message:
        "No contact endpoint is configured, so this message was not sent.",
      setupInstructions: UNCONFIGURED_INSTRUCTIONS,
    };
  }

  const body: Record<string, unknown> = {
    name: payload.fullName,
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
    // Carried so the endpoint can repeat the same spam checks the server used
    // to perform. Both are meaningless to a human visitor.
    website: payload.website ?? "",
    startedAt: payload.startedAt ?? 0,
  };

  if (CONTACT_ACCESS_KEY) {
    body.access_key = CONTACT_ACCESS_KEY;
  }

  let response: Response;

  try {
    response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === "TimeoutError";
    return {
      status: "error",
      message: timedOut
        ? "The contact endpoint took too long to respond. Please try again, or email directly."
        : "Could not reach the contact endpoint. This is usually a network problem or a CORS misconfiguration on the endpoint.",
    };
  }

  // A misconfigured endpoint often answers with an HTML error page, which would
  // throw on .json(). Treat unparseable bodies as a server-side failure rather
  // than surfacing a JSON syntax error to the visitor.
  let data: {
    ok?: boolean;
    success?: boolean;
    message?: string;
    error?: string;
    fieldErrors?: ContactValidationResult["errors"];
  } = {};

  try {
    data = await response.json();
  } catch {
    data = {};
  }

  const succeeded = response.ok && (data.ok === true || data.success === true);

  if (succeeded) {
    return {
      status: "success",
      message: data.message || "Thank you. Your inquiry has been received.",
    };
  }

  if (data.fieldErrors) {
    return {
      status: "error",
      message: data.error || "Please review the highlighted fields.",
      fieldErrors: data.fieldErrors,
    };
  }

  if (response.status === 429) {
    return {
      status: "error",
      message:
        data.error ||
        "Too many inquiries sent recently. Please wait a few minutes and try again.",
    };
  }

  return {
    status: "error",
    message:
      data.error ||
      `The contact endpoint rejected the message (HTTP ${response.status}). Please email directly instead.`,
  };
}
