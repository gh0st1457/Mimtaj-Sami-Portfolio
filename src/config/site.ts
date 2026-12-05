export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "expertise", label: "Expertise", href: "#expertise" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "exploring", label: "Exploring", href: "#exploring" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/**
 * Canonical production URL. Defaults to the live Cloudflare Pages deployment so
 * a build without environment variables still produces correct canonical tags,
 * sitemap.xml, robots.txt and Open Graph URLs. Set NEXT_PUBLIC_SITE_URL to
 * override it (e.g. once a custom domain is attached).
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://mimtaj-sami-portfolio.pages.dev";

/**
 * Placeholder sentinels. Any link still equal to its sentinel is treated as
 * unconfigured and is not rendered as a clickable destination, so the site
 * never ships a dead link to a real visitor.
 */
const PLACEHOLDER_EMAIL = "your.email@example.com";
const PLACEHOLDER_LINKEDIN = "https://www.linkedin.com/in/your-linkedin-handle";
const PLACEHOLDER_GITHUB = "https://github.com/your-github-username";

const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "mimtajhossainsami@gmail.com";

const linkedinUrl =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ||
  "https://www.linkedin.com/in/mimtaj-hossain-sami-5b0074452";

const githubUrl =
  process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/gh0st1457";

const emailIsPlaceholder = contactEmail === PLACEHOLDER_EMAIL;
const linkedinIsPlaceholder = linkedinUrl === PLACEHOLDER_LINKEDIN;
const githubIsPlaceholder = githubUrl === PLACEHOLDER_GITHUB;

export const SITE_CONFIG = {
  name: "Mimtaj Hossain Sami",
  shortBrand: "MIMTAJ HOSSAIN SAMI",
  roleLabel: "COMPUTER SCIENCE & ENGINEERING GRADUATE",
  headline: "AI, SEO & Marketing Systems",
  tagline: "Building smarter solutions through technology.",
  supportingStatement:
    "Bridging technology, artificial intelligence, and business systems to create smarter solutions.",
  heroDescription:
    "I'm a CSE graduate passionate about AI, search optimization, automation, and technology-driven business solutions. I enjoy researching complex problems and transforming ideas into practical systems.",
  positioning:
    "I'm a Computer Science & Engineering graduate interested in the intersection of artificial intelligence, search optimization, automation, and digital business. I combine technical problem-solving, AI-assisted research, and analytical thinking to explore practical solutions to business challenges.",
  location: "Bangladesh",
  siteUrl,
  resumePath: "/resume/Mimtaj-Hossain-Sami-Resume.pdf",
  resumeFileName: "Mimtaj-Hossain-Sami-Resume.pdf",
  profileImagePath: "/profile.jpg",
  links: {
    email: contactEmail,
    /** Undefined when unconfigured — callers must skip rendering the link. */
    linkedin: linkedinIsPlaceholder ? undefined : linkedinUrl,
    github: githubIsPlaceholder ? undefined : githubUrl,
  },
  placeholders: {
    emailIsPlaceholder,
    linkedinIsPlaceholder,
    githubIsPlaceholder,
  },
} as const;
