/**
 * Exercises the contact Worker's request handling without deploying it.
 * The outbound Resend call is stubbed, so this verifies our logic, not Resend.
 */
import worker from "../worker/contact-worker.js";

let passed = 0;
let failed = 0;

function check(name, condition, detail = "") {
  if (condition) {
    passed++;
    console.log(`  ok   ${name}`);
  } else {
    failed++;
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

const ENV = {
  ALLOWED_ORIGIN: "https://mimtaj-sami-portfolio.pages.dev",
  CONTACT_TO_EMAIL: "mimtajhossainsami@gmail.com",
  CONTACT_FROM_EMAIL: "Portfolio Contact <onboarding@resend.dev>",
  RESEND_API_KEY: "re_test_key",
};

function post(body, env = ENV, raw = false) {
  return worker.fetch(
    new Request("https://contact.example.workers.dev/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: raw ? body : JSON.stringify(body),
    }),
    env
  );
}

const validPayload = {
  name: "Test Visitor",
  email: "visitor@example.com",
  subject: "Collaboration inquiry",
  message: "This is a sufficiently long message for validation purposes.",
  website: "",
  startedAt: Date.now() - 5000,
};

// --- CORS preflight -------------------------------------------------------
const preflight = await worker.fetch(
  new Request("https://contact.example.workers.dev/", { method: "OPTIONS" }),
  ENV
);
check("OPTIONS returns 204", preflight.status === 204, `got ${preflight.status}`);
check(
  "OPTIONS echoes allowed origin",
  preflight.headers.get("Access-Control-Allow-Origin") === ENV.ALLOWED_ORIGIN
);
check(
  "OPTIONS allows POST",
  preflight.headers.get("Access-Control-Allow-Methods").includes("POST")
);

// --- Method guard --------------------------------------------------------
const getRes = await worker.fetch(
  new Request("https://contact.example.workers.dev/", { method: "GET" }),
  ENV
);
check("GET returns 405", getRes.status === 405, `got ${getRes.status}`);

// --- Missing configuration fails loudly ----------------------------------
const noKey = await post(validPayload, { ...ENV, RESEND_API_KEY: "" });
const noKeyBody = await noKey.json();
check("missing RESEND_API_KEY returns 503", noKey.status === 503, `got ${noKey.status}`);
check("503 names the missing variable", noKeyBody.error.includes("RESEND_API_KEY"));

// --- Malformed input -----------------------------------------------------
const badJson = await post("{not json", ENV, true);
check("invalid JSON returns 400", badJson.status === 400, `got ${badJson.status}`);

// --- Spam heuristics -----------------------------------------------------
const honeypot = await post({ ...validPayload, website: "http://spam.example" });
check("filled honeypot returns 400", honeypot.status === 400, `got ${honeypot.status}`);

const tooFast = await post({ ...validPayload, startedAt: Date.now() });
const tooFastBody = await tooFast.json();
check("sub-second submit returns 400", tooFast.status === 400, `got ${tooFast.status}`);
check("too-fast message is actionable", tooFastBody.error.includes("too quickly"));

// --- Field validation ----------------------------------------------------
const badFields = await post({ ...validPayload, email: "nope", message: "short" });
const badFieldsBody = await badFields.json();
check("invalid fields return 400", badFields.status === 400, `got ${badFields.status}`);
check("field errors are per-field", Boolean(badFieldsBody.fieldErrors?.email));
check("message error reported", Boolean(badFieldsBody.fieldErrors?.message));

// --- Success path with stubbed Resend ------------------------------------
let captured = null;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  captured = { url, body: JSON.parse(init.body), headers: init.headers };
  return new Response(JSON.stringify({ id: "stub" }), { status: 200 });
};

const ok = await post(validPayload);
const okBody = await ok.json();
globalThis.fetch = realFetch;

check("valid submission returns 200", ok.status === 200, `got ${ok.status}`);
check("success body sets ok:true", okBody.ok === true);
check("response carries CORS header", ok.headers.get("Access-Control-Allow-Origin") === ENV.ALLOWED_ORIGIN);
check("Resend endpoint was called", captured?.url === "https://api.resend.com/emails");
check("reply_to is the visitor address", captured?.body.reply_to === "visitor@example.com");
check("delivers to configured inbox", captured?.body.to?.[0] === ENV.CONTACT_TO_EMAIL);
check("subject is prefixed", captured?.body.subject.startsWith("[Portfolio]"));
check("HTML body escapes nothing it shouldn't", captured?.body.html.includes("Test Visitor"));

// --- Resend failure surfaces as 502 -------------------------------------
globalThis.fetch = async () => new Response("bad key", { status: 401 });
const providerFail = await post(validPayload);
globalThis.fetch = realFetch;
check("provider failure returns 502", providerFail.status === 502, `got ${providerFail.status}`);

// --- HTML injection in the email body -----------------------------------
let injectionBody = null;
globalThis.fetch = async (url, init) => {
  injectionBody = JSON.parse(init.body);
  return new Response("{}", { status: 200 });
};
await post({
  ...validPayload,
  name: '<img src=x onerror="alert(1)">',
  message: "Enough characters to pass validation for this injection test.",
});
globalThis.fetch = realFetch;
check(
  "angle brackets are escaped in HTML email",
  !injectionBody.html.includes("<img src=x") && injectionBody.html.includes("&lt;img")
);

console.log("\n" + "=".repeat(60));
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
