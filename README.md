# Mimtaj Hossain Sami — Personal Portfolio

A minimal, editorial-style personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

Deployed as a **fully static site on Cloudflare Pages** via Next.js `output: "export"`. There is no Node server in production — the build produces a plain `out/` directory of HTML, CSS, JS, and assets.

Designed for recruiters, technology companies, digital marketing teams, SEO agencies, and automation-focused organizations.

---

## Features

- **Editorial Design System**: Clean light/dark contrast palette (`#FFFFFF`, `#F7F7F7`, `#111111`, `#666666`, `#E5E5E5`, `#2563EB`), pairing `Geist` / `Geist Mono` with `Newsreader` serif editorial accents.
- **Sticky Section Navigation**: Smooth anchor scrolling with active-section detection (`IntersectionObserver`) and accessible mobile menu.
- **Editable Structured Data**: Separate configuration and content files for profile links, skills, projects, and education.
- **Honest Case-Study Showcase**: Projects are clearly labeled (`Completed`, `Academic`, `Experimental`, `Conceptual`) with Problem/Objective, Approach, Highlights, and Technologies, plus status filtering and a real empty state. Every published project links to its actual source repository.
- **Working Resume Download**: Serves `public/resume/Mimtaj-Hossain-Sami-Resume.pdf` directly via download CTA buttons.
- **Static-Compatible Contact Form**: Client validation, honeypot + timing-based spam checks, and delivery through a small standalone Cloudflare Worker (or any hosted form service). Fails loudly instead of pretending to send.
- **SEO & Accessibility Ready**: Custom metadata, Open Graph & Twitter cards, build-time `opengraph-image`, `icon` monogram favicon, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, semantic landmarks, and `prefers-reduced-motion` support.
- **Real 404 Page**: `src/app/not-found.tsx` exports to `out/404.html`, which Cloudflare Pages serves automatically.

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css               # Design tokens & reduced-motion rules
│   ├── icon.tsx                  # Build-time monogram favicon
│   ├── layout.tsx                # Fonts & SEO metadata
│   ├── not-found.tsx             # 404 page → out/404.html
│   ├── opengraph-image.tsx       # Build-time Open Graph card
│   ├── page.tsx                  # Portfolio composition & JSON-LD schema
│   ├── robots.ts                 # Search crawler directives
│   └── sitemap.ts                # XML sitemap
├── components/
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── ContactForm.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExploringSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   └── ui/
│       └── MotionPrimitives.tsx
├── config/
│   └── site.ts                   # Editable brand, URLs & placeholder flags
├── data/
│   ├── education.ts              # Education & exploration topics
│   ├── projects.ts               # Editable project case studies
│   └── skills.ts                 # 4-category expertise matrix
└── lib/
    ├── contact-submit.ts         # Client-side POST to the form endpoint
    └── contact-validation.ts     # Shared field validation
public/
├── _headers                      # Cloudflare Pages header rules
├── profile.jpg                   # Replace with your real portrait photo
└── resume/
    └── Mimtaj-Hossain-Sami-Resume.pdf
scripts/
├── test-worker.mjs               # Contact Worker logic tests
└── verify-export.js              # Post-build link & asset verification
worker/
├── contact-worker.js             # Standalone contact endpoint
└── wrangler.toml                 # Worker deployment config
```

---

## Getting Started

### Prerequisites

- Node.js 20 LTS or newer (22 recommended — it is what the build is verified on)
- npm

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env.local
```

All `NEXT_PUBLIC_*` values are **inlined at build time**. Changing one requires a rebuild — restarting a server is not enough, because there is no server.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL. Feeds canonical tags, `sitemap.xml`, `robots.txt`, and Open Graph. Defaults to `https://mimtaj-sami-portfolio.pages.dev`; set it only to override (e.g. a custom domain). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email shown in the Contact section and Footer. Defaults to `mimtajhossainsami@gmail.com`. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Full LinkedIn profile URL. Defaults to the configured profile; set an example value to hide the link. |
| `NEXT_PUBLIC_GITHUB_URL` | Full GitHub profile URL. Defaults to `https://github.com/gh0st1457`. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Absolute URL the contact form POSTs to. Leave blank and the form shows setup instructions instead of sending. |
| `NEXT_PUBLIC_CONTACT_ACCESS_KEY` | Only for services that authenticate in the request body (Web3Forms). Leave blank for the bundled Worker. |

> **Note:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and SMTP credentials are **not** used by this project anymore. They belong to the Worker — see [Contact Form Setup](#contact-form-setup).

### 3. Replace Placeholder Assets

1. **Portrait Photo**: Replace `public/profile.jpg` with your own high-resolution portrait (recommended 4:5 aspect ratio, e.g. `800x1000`).
2. **Resume PDF**: Replace `public/resume/Mimtaj-Hossain-Sami-Resume.pdf`, keeping the same filename so the download buttons keep working.
3. **Links & Content**: Update `src/config/site.ts`, `src/data/projects.ts`, `src/data/skills.ts`, and `src/data/education.ts`.

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To preview the **actual static export** (what Cloudflare will serve), build first and then serve `out/`:

```bash
npm run build
npm run preview        # serves out/ on http://localhost:3000
```

---

## Build & Verify

```bash
npm run lint           # ESLint
npx tsc --noEmit       # Type check
npm run build          # Static export → out/
npm run verify         # Checks every link/asset in out/ resolves
npm run test:worker    # Contact Worker logic tests (23 assertions)
```

`npm run build` must print `✓ Generating static pages` and leave an `out/` directory containing at minimum:

```text
out/
├── 404.html
├── _headers
├── index.html
├── profile.jpg
├── robots.txt
├── sitemap.xml
├── icon                 # PNG, served with Content-Type: image/png via _headers
├── opengraph-image      # PNG, same
├── resume/Mimtaj-Hossain-Sami-Resume.pdf
└── _next/static/...
```

The canonical URL defaults to `https://mimtaj-sami-portfolio.pages.dev`, so a build with no environment variables still produces correct canonical tags, `sitemap.xml`, and `robots.txt`. Override `NEXT_PUBLIC_SITE_URL` only when the site moves to a custom domain. `npm run verify` fails the build check if the canonical URL is ever left as a placeholder.

---

## Deploying to Cloudflare Pages

Cloudflare Pages is free for static sites: unlimited requests and bandwidth, 500 builds per month, and automatic HTTPS + global CDN.

### Option A — Git integration (recommended, auto-deploys on push)

1. Push this repository to GitHub.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and branch (`master`).
4. Name the project `mimtaj-sami-portfolio` so the live URL matches the committed canonical default.
5. Set the build configuration exactly as follows:

   | Setting | Value |
   | --- | --- |
   | Framework preset | `Next.js (Static HTML Export)` — or `None` |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Root directory | *(leave blank)* |

6. Under **Environment variables (advanced)**, add:

   ```
   NODE_VERSION = 22
   ```

   That is the only variable strictly required. The canonical URL already defaults to `https://mimtaj-sami-portfolio.pages.dev`, so the first deploy is correct without it.

   Add these only when you need them:

   ```
   NEXT_PUBLIC_SITE_URL          = https://your-custom-domain.com   # after attaching a custom domain
   NEXT_PUBLIC_CONTACT_ENDPOINT  = https://mimtaj-contact.<subdomain>.workers.dev   # to make the form send
   NEXT_PUBLIC_CONTACT_ACCESS_KEY = <key>                            # Web3Forms only
   ```

   `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, and `NEXT_PUBLIC_GITHUB_URL` already have real defaults in `src/config/site.ts`.

7. Click **Save and Deploy**. The first build takes a couple of minutes.

> The output directory **must** be `out`. Leaving it at `.next` or `public` produces a site with no HTML.
>
> **`NEXT_PUBLIC_*` values are inlined at build time.** After changing any of them in the dashboard you must trigger a new deployment — Cloudflare does not rebuild existing output.

### Option B — Wrangler CLI (direct upload, no Git)

```bash
npm install
npm run build

npx wrangler login                       # one-time browser auth
npx wrangler pages project create mimtaj-sami-portfolio
npx wrangler pages deploy out --project-name mimtaj-sami-portfolio
```

Or simply:

```bash
npm run deploy
```

Every later deploy is just `npm run build && npm run deploy`. Environment variables for direct uploads come from your local `.env.local`, so the values are baked in at build time on your machine.

### Option C — An existing Worker project (Workers Builds)

If the dashboard created a **Worker** instead of a Pages project, it will have auto-selected the `Next.js` framework preset, whose build command is `npx opennextjs-cloudflare build`. That command is an **SSR adapter** and cannot build a static export — it fails with `exitCode: 1` after `Bundling cache assets`.

The fix is to stop treating this as a Next.js app and host `out/` as static assets. `wrangler.jsonc` in the repo root already declares this:

```jsonc
"assets": {
  "directory": "./out",
  "not_found_handling": "404-page"
}
```

In the Worker's **Settings → Build**, change two values:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Remove any `npx opennextjs-cloudflare build` or `opennextjs-cloudflare deploy` override, then redeploy. `wrangler deploy` reads `wrangler.jsonc` and uploads `out/` as static assets, with `404.html` served for unmatched paths.

#### You must also set the canonical URL

A Worker is served from `<worker-name>.<account-subdomain>.workers.dev`, **not** from `*.pages.dev`. The committed default canonical URL is the `pages.dev` one, so a Worker deploy without this variable will emit canonical tags, `sitemap.xml`, and `og:url` pointing at a domain that does not serve your site.

In **Settings → Variables and Secrets**, add:

```
NEXT_PUBLIC_SITE_URL = https://mimtaj-sami-portfolio.<your-subdomain>.workers.dev
```

Find `<your-subdomain>` on the Worker's **Overview** page, under "Your Worker is available at". No trailing slash. Then trigger a **new deployment** — the value is inlined at build time.

The same origin applies to the contact form: set `ALLOWED_ORIGIN` in `worker/wrangler.toml` to this workers.dev URL (not the pages.dev one), or the browser will block the form with a CORS error.

To verify the config locally without deploying:

```bash
npm run build
npx wrangler deploy --dry-run --outdir /tmp/wrangler-dry
```

> **`_headers` caveat on Workers.** `public/_headers` is a **Pages** feature. Workers Static Assets does not document support for it, so the security headers, cache rules, and the explicit `Content-Type` for `/icon` and `/opengraph-image` may not be applied. The site still renders — browsers sniff PNGs — but you lose `X-Frame-Options`, `nosniff`, HSTS, and the immutable caching for `/_next/static`.
>
> If those matter, use **Option A (Pages)** instead. That is why Pages is the recommended target for this project.

#### Pages vs Worker at a glance

| | Pages (Option A) | Worker (Option C) |
| --- | --- | --- |
| Build command | `npm run build` | `npm run build` |
| Output | `out` | `assets.directory` in `wrangler.jsonc` |
| `_headers` security & cache rules | ✅ Applied | ❌ Ignored |
| 404 page | ✅ Automatic | ✅ `not_found_handling: "404-page"` |
| Canonical URL | ✅ Default already correct | ⚠️ Must set `NEXT_PUBLIC_SITE_URL` |
| Extra config | None | `wrangler.jsonc` + env var |

> `worker/wrangler.toml` is a **different** deployment — the optional contact form endpoint. Do not confuse it with the root `wrangler.jsonc`.

### Custom domain

1. Open the Pages project → **Custom domains → Set up a custom domain**.
2. Add your domain and follow the DNS instructions (Cloudflare-hosted domains configure automatically).
3. **Rebuild with `NEXT_PUBLIC_SITE_URL` set to the custom domain**, then redeploy — canonical URLs, `sitemap.xml`, and `robots.txt` are baked in at build time and will otherwise still point at the `*.pages.dev` address.

### What Cloudflare picks up automatically

| File / behaviour | Effect |
| --- | --- |
| `out/404.html` | Served for any path with no matching asset. No configuration needed. |
| `out/_headers` | Applied to responses: security headers, long-lived caching for `/_next/static/*`, correct `Content-Type` for the extensionless `icon` and `opengraph-image` files. Cloudflare never serves `_headers` itself as a file. |
| `trailingSlash: true` | Emits directory-style paths so `/foo/` resolves to `/foo/index.html` without redirect rules. |

> **Why the `Content-Type` rules matter:** Next writes the metadata images as `out/icon` and `out/opengraph-image` with **no file extension**. Cloudflare infers MIME type from the extension, so without those rules both would be served as `application/octet-stream`, and the `X-Content-Type-Options: nosniff` header would then prevent browsers and social scrapers from rendering them at all.

---

## Contact Form Setup

A static site cannot run the original `src/app/api/contact/route.ts`. The form now POSTs JSON to `NEXT_PUBLIC_CONTACT_ENDPOINT`. Two supported options:

### Option 1 — Bundled Cloudflare Worker (free, keeps your email private)

The Worker in `worker/` validates the submission, applies the same honeypot and timing checks, and sends the email through [Resend](https://resend.com) (free tier: 3,000 emails/month).

1. Get a Resend API key at <https://resend.com/api-keys>.

2. Edit `worker/wrangler.toml`:
   - Set `CONTACT_TO_EMAIL` to the inbox that should receive inquiries.
   - Set `CONTACT_FROM_EMAIL` to a verified sender. Until you verify a domain in Resend, keep `onboarding@resend.dev`, which can only send to your own account address.
   - Set `ALLOWED_ORIGIN` to your exact Pages origin, e.g. `https://mimtaj-sami-portfolio.pages.dev` (scheme included, no trailing slash).

3. Deploy the Worker:

   ```bash
   cd worker
   npx wrangler login
   npx wrangler secret put RESEND_API_KEY     # paste the key when prompted
   npx wrangler deploy
   ```

   Wrangler prints the Worker URL, e.g. `https://mimtaj-contact.your-subdomain.workers.dev`.

4. Point the site at it and rebuild:

   ```bash
   # .env.local (and the Cloudflare Pages environment variables)
   NEXT_PUBLIC_CONTACT_ENDPOINT=https://mimtaj-contact.your-subdomain.workers.dev

   npm run build && npm run deploy
   ```

5. Submit the form on the live site to confirm delivery.

**Optional rate limiting:** Workers are stateless, so the limiter needs KV. Create a namespace and uncomment the `[[kv_namespaces]]` block in `wrangler.toml`:

```bash
npx wrangler kv namespace create CONTACT_RATE_LIMIT
```

Without it, the honeypot, timing, and field validation checks still run — only the per-IP limit is skipped.

### Option 2 — Hosted form service (no Worker)

1. Create a form at [Web3Forms](https://web3forms.com) (free, no account needed) or [Formspree](https://formspree.io).
2. Set the environment variables:

   ```bash
   # Web3Forms
   NEXT_PUBLIC_CONTACT_ENDPOINT=https://api.web3forms.com/submit
   NEXT_PUBLIC_CONTACT_ACCESS_KEY=<your access key>

   # Formspree
   NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/<your-form-id>
   ```

3. Rebuild and redeploy. The client accepts both `{ ok: true }` and `{ success: true }` response shapes.

If no endpoint is configured, the form renders an inline panel explaining what to set — it never silently drops a message.

---

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| Deploy succeeds but the site shows a directory listing or 404 | Build output directory is not `out`. Fix it in Pages → Settings → Builds & deployments. |
| `Error: export const dynamic = "force-static" ... not configured` during build | A metadata route (`icon`, `opengraph-image`, `robots`, `sitemap`) lost its `export const dynamic = "force-static"`. Static export requires it. |
| Favicon or social preview image is broken | `out/_headers` is missing or was not copied. Confirm `public/_headers` exists and that `out/_headers` contains the `/icon` and `/opengraph-image` `Content-Type` rules. |
| Contact form shows "No contact endpoint is configured" | `NEXT_PUBLIC_CONTACT_ENDPOINT` is empty **at build time**. Set it and rebuild — it is not a runtime value. |
| Contact form shows a CORS error | The Worker's `ALLOWED_ORIGIN` does not match the site origin exactly. Update `worker/wrangler.toml` and run `npx wrangler deploy` again. |
| Canonical URLs or sitemap point at `*.pages.dev` after attaching a custom domain | `NEXT_PUBLIC_SITE_URL` was not set at build time. Set it to the custom domain and redeploy. |
| `npm run start` fails | `next start` no longer applies to this project. Use `npm run preview`, or deploy the `out/` directory. |
| Build fails with `Running custom build 'npx opennextjs-cloudflare build' failed` / `exitCode: 1` | The project is a **Worker** using the `Next.js` framework preset. That preset runs the OpenNext SSR adapter, which cannot build `output: "export"`. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy` — see [Option C](#option-c--an-existing-worker-project-workers-builds). |
| Worker build succeeds but the site is a 404 or blank | `wrangler.jsonc` is missing, or `assets.directory` does not point at `./out`. Confirm `npm run build` created `out/index.html` before the deploy step runs. |
| Security headers are missing on the live site | `_headers` is only honoured by Cloudflare Pages. On Workers Static Assets the file is uploaded but not applied as header rules. Move the project to Pages if you need those headers. |

---

## License

Personal portfolio — content and portrait are the author's own. Code may be reused with attribution.
