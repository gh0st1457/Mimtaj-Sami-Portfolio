/**
 * Post-build verification for the static export.
 * Fails loudly on any reference that would 404 on Cloudflare Pages.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
const problems = [];
const notes = [];

function existsForUrl(url) {
  const clean = url.split("#")[0].split("?")[0];
  if (!clean || clean === "/") return fs.existsSync(path.join(OUT, "index.html"));

  const rel = clean.replace(/^\//, "");
  const direct = path.join(OUT, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return true;
  // trailingSlash: true means /foo/ is served from /foo/index.html
  if (fs.existsSync(path.join(direct, "index.html"))) return true;
  if (fs.existsSync(direct + ".html")) return true;
  return false;
}

for (const page of ["index.html", "404.html"]) {
  const file = path.join(OUT, page);
  if (!fs.existsSync(file)) {
    problems.push(`${page} is missing from out/`);
    continue;
  }

  const html = fs.readFileSync(file, "utf8");

  // 1. Anchor links must have a matching id on the same page.
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const anchor of new Set(anchors)) {
    if (!ids.has(anchor)) problems.push(`${page}: href="#${anchor}" has no matching id`);
  }
  notes.push(`${page}: ${new Set(anchors).size} unique in-page anchors, all resolved`);

  // 2. Every internal href/src must map to a real file in out/.
  const refs = [
    ...html.matchAll(/(?:href|src)="(\/[^"]*)"/g),
    ...html.matchAll(/(?:href|src)="((?:\.\/)?[a-z0-9_-]+\.(?:jpg|png|pdf|txt|xml))"/gi),
  ].map((m) => m[1]);

  const checked = new Set();
  for (const ref of new Set(refs)) {
    if (ref.startsWith("//")) continue;
    checked.add(ref);
    if (!existsForUrl(ref)) problems.push(`${page}: reference ${ref} does not resolve in out/`);
  }
  notes.push(`${page}: ${checked.size} internal references checked`);

  // 3. Nothing that requires a server runtime may survive the export.
  if (html.includes("/_next/image")) problems.push(`${page}: still references the next/image optimizer`);
  if (html.includes("/api/")) problems.push(`${page}: still references /api/`);

  // 4. External links must be absolute, never dead placeholders.
  for (const bad of ["your-linkedin-handle", "your-github-username"]) {
    if (html.includes(bad)) problems.push(`${page}: contains placeholder ${bad}`);
  }
}

// 5. The canonical URL is baked in at build time. A placeholder or relative
// value here means the deploy will be indexed against the wrong domain.
const indexHtml = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
const canonical = indexHtml.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!canonical) {
  problems.push("index.html: no canonical link tag");
} else if (canonical.includes("example.com")) {
  problems.push(`index.html: canonical still points at a placeholder (${canonical})`);
} else if (!canonical.startsWith("https://")) {
  problems.push(`index.html: canonical is not an absolute https URL (${canonical})`);
} else {
  notes.push(`canonical: ${canonical}`);
}

// 5. Assets that must be present for the site to be functional.
const required = [
  "profile.jpg",
  "resume/Mimtaj-Hossain-Sami-Resume.pdf",
  "robots.txt",
  "sitemap.xml",
  "icon",
  "opengraph-image",
  "404.html",
  "index.html",
  "_headers",
];
for (const rel of required) {
  const p = path.join(OUT, rel);
  if (!fs.existsSync(p)) problems.push(`required output missing: ${rel}`);
  else notes.push(`present: ${rel} (${fs.statSync(p).size} bytes)`);
}

// 6. The résumé must be a real PDF, not an HTML error page.
const pdf = path.join(OUT, "resume/Mimtaj-Hossain-Sami-Resume.pdf");
if (fs.existsSync(pdf)) {
  const head = fs.readFileSync(pdf).subarray(0, 5).toString("latin1");
  if (head !== "%PDF-") problems.push(`resume file is not a PDF (starts with ${JSON.stringify(head)})`);
}

console.log(notes.join("\n"));
console.log("\n" + "=".repeat(60));
if (problems.length) {
  console.log(`FAILED — ${problems.length} problem(s):`);
  for (const p of problems) console.log("  ✗ " + p);
  process.exit(1);
}
console.log("PASSED — every internal reference resolves in the static export.");
