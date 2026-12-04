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
  { id: "contact", label: "Contact", href: "#contact" },
];

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://mimtajhossainsami.example.com";

const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "your.email@example.com";

const linkedinUrl =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ||
  "https://www.linkedin.com/in/your-linkedin-handle";

const githubUrl =
  process.env.NEXT_PUBLIC_GITHUB_URL ||
  "https://github.com/your-github-username";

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
    linkedin: linkedinUrl,
    github: githubUrl,
  },
  placeholders: {
    emailIsPlaceholder: !process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    linkedinIsPlaceholder: !process.env.NEXT_PUBLIC_LINKEDIN_URL,
    githubIsPlaceholder: !process.env.NEXT_PUBLIC_GITHUB_URL,
  },
} as const;
