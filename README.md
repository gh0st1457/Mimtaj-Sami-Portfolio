# Mimtaj Hossain Sami — Personal Portfolio

A minimal, editorial-style personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

Designed for recruiters, technology companies, digital marketing teams, SEO agencies, and automation-focused organizations.

---

## Features

- **Editorial Design System**: Clean light/dark contrast palette (`#FFFFFF`, `#F7F7F7`, `#111111`, `#666666`, `#E5E5E5`, `#2563EB`), pairing `Geist` / `Geist Mono` with `Newsreader` serif editorial accents.
- **Sticky Section Navigation**: Smooth anchor scrolling with active-section detection (`IntersectionObserver`) and accessible mobile menu.
- **Editable Structured Data**: Separate configuration and content files for profile links, skills, projects, and education.
- **Honest Case-Study Showcase**: Projects are clearly labeled (`Completed`, `Academic`, `Experimental`, `Conceptual`) with Problem/Objective, Approach, Highlights, and Technologies, plus status filtering and a real empty state. Every published project links to its actual source repository.
- **Working Resume Download**: Serves `public/resume/Mimtaj-Hossain-Sami-Resume.pdf` directly via download CTA buttons.
- **Contact Form with Server-Side Email Delivery**: Client and server validation, honeypot + timing-based spam protection, per-IP rate limiting, and explicit setup feedback if SMTP/Resend credentials are not configured.
- **SEO & Accessibility Ready**: Custom metadata, Open Graph & Twitter cards, dynamic `opengraph-image`, `icon` monogram favicon, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, semantic landmarks, and `prefers-reduced-motion` support.

---

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts      # Validated contact endpoint (SMTP / Resend)
│   ├── globals.css               # Design tokens & reduced-motion rules
│   ├── icon.tsx                  # Generated monogram favicon
│   ├── layout.tsx                # Fonts & SEO metadata
│   ├── opengraph-image.tsx       # Generated Open Graph card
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
    └── contact-validation.ts     # Shared client/server validation
public/
├── profile.jpg                   # Replace with your real portrait photo
└── resume/
    └── Mimtaj-Hossain-Sami-Resume.pdf
```

---

## Getting Started

### Prerequisites

- Node.js 20 LTS or newer
- npm

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your real details:

```bash
cp .env.example .env.local
```

Available variables:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (used for SEO metadata, `sitemap.xml`, and `robots.txt`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email address shown in the Contact section & Footer. Defaults to `mimtajhossainsami@gmail.com`. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Full LinkedIn profile URL. Defaults to the configured profile; set it to an empty or example value to hide the link instead of rendering a dead placeholder. |
| `NEXT_PUBLIC_GITHUB_URL` | Full GitHub profile URL. Defaults to `https://github.com/gh0st1457`. |
| `CONTACT_TO_EMAIL` | Destination email address for contact form submissions |
| `CONTACT_FROM_EMAIL` | Verified sender address (optional for SMTP; recommended for Resend) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Option A: SMTP credentials (e.g., Gmail App Password, Zoho, Postmark) |
| `RESEND_API_KEY` | Option B: Resend API key (used automatically if configured with `CONTACT_TO_EMAIL`) |

> **Note:** If neither SMTP nor `RESEND_API_KEY` is configured, the contact form returns a clear setup guide (`503 EMAIL_NOT_CONFIGURED`) instead of pretending an email was sent.

### 3. Replace Placeholder Assets

1. **Portrait Photo**: Replace `public/profile.jpg` with your own high-resolution portrait (recommended 4:5 aspect ratio, e.g., `800x1000` or `1200x1500`).
2. **Resume PDF**: Replace `public/resume/Mimtaj-Hossain-Sami-Resume.pdf` with your finalized CV PDF (or keep the same filename so download links work immediately).
3. **Links & Projects**: Update `src/config/site.ts`, `src/data/projects.ts`, `src/data/skills.ts`, and `src/data/education.ts` as needed.

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Verification & Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

---

## Deployment

### Vercel (Recommended for Next.js)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy. Vercel automatically handles Next.js App Router, image optimization, and serverless API routes (`/api/contact`).

### Self-Hosted / Node Server

```bash
npm ci
npm run build
npm run start
```

Configure a reverse proxy (Nginx, Caddy, or Cloudflare) in front of port `3000` with HTTPS enabled.
