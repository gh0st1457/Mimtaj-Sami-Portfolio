export type ProjectStatus =
  | "Completed"
  | "Academic"
  | "Experimental"
  | "Conceptual";

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  status: ProjectStatus;
  description: string;
  problemOrObjective: string;
  approach: string;
  highlights?: string[];
  technologies: string[];
  /**
   * Optional links. Leave undefined until a real repository or live demo exists
   * so the portfolio never displays fabricated or broken destinations.
   */
  repoUrl?: string;
  demoUrl?: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "retinal-oct-classification",
    number: "01",
    name: "Retinal OCT Disease Classification",
    category: "Machine Learning / Medical Imaging",
    status: "Academic",
    description:
      "A deep learning study that sorts retinal optical coherence tomography (OCT) scans into four diagnostic classes — CNV, DME, DRUSEN, and NORMAL — comparing a lightweight MobileNetV2 against EfficientNetB0 on the OCT2017 dataset.",
    problemOrObjective:
      "OCT scans are graded by hand and specialist time is scarce, while the four classes are heavily skewed toward NORMAL. The objective was a reproducible pipeline that learns from that imbalance instead of collapsing onto the majority class, using only free Colab hardware.",
    approach:
      "Built the pipeline in TensorFlow/Keras on Google Colab: 224×224 resizing, augmentation (flip, rotation, shift, zoom, shear), and folder-based train/validation/test generators. Computed balanced class weights with scikit-learn and passed them into fit() so minority classes still drive the loss. Each run trains in two stages — a frozen ImageNet backbone behind a GlobalAveragePooling/Dropout head, then fine-tuning of the last 20 layers at 1e-5 — with EarlyStopping restoring the best weights and ModelCheckpoint saving every epoch, before evaluation on the held-out split.",
    highlights: [
      "Four-class OCT classification",
      "MobileNetV2 and EfficientNetB0 backbones",
      "Balanced class weights for skewed classes",
      "Frozen base → 20-layer fine-tune at 1e-5",
      "EarlyStopping with per-epoch checkpointing",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "EfficientNetB0",
      "MobileNetV2",
      "scikit-learn",
      "NumPy",
      "Google Colab",
    ],
    repoUrl:
      "https://github.com/gh0st1457/Optical-Coherence-Tomography-OCT--Classification",
  },
  {
    id: "dynamic-portfolio-platform",
    number: "02",
    name: "Dynamic Portfolio Platform",
    category: "Full-Stack Web / CMS",
    status: "Completed",
    description:
      "A database-driven portfolio platform built on Laravel, where projects, academic records, achievements, skills, studies, and resume files are managed as structured records instead of hardcoded markup.",
    problemOrObjective:
      "A static portfolio forces a code change and redeploy for every new project or credential. The objective was to move all content into a relational schema so the site could grow without touching templates.",
    approach:
      "Modelled the content domain as six Eloquent-backed tables — projects, academic infos, achievements, skills, resumes, and studies — with migrations for each. Wired resource-style controllers for the home page, project index, slug-based project detail, and academic pages, then rendered everything through Blade layouts and partials. Resume delivery runs through a dedicated download route rather than a public file path.",
    highlights: [
      "Six-table relational content schema",
      "Slug-based project detail routes",
      "Blade layouts and partials",
      "Dedicated resume download endpoint",
      "Migrations and Eloquent models",
    ],
    technologies: [
      "PHP",
      "Laravel",
      "Blade",
      "Eloquent ORM",
      "MySQL",
      "Migrations",
    ],
    repoUrl: "https://github.com/gh0st1457/full-stack-dynamic-portfolio",
  },
  {
    id: "atm-banking-system",
    number: "03",
    name: "ATM Banking System",
    category: "Object-Oriented Programming",
    status: "Academic",
    description:
      "A console-based banking simulation built to apply core object-oriented design — encapsulation, class composition, and clear responsibility boundaries — on top of a persistent data store.",
    problemOrObjective:
      "Coursework required demonstrating OOP fundamentals in a system with real state. The challenge was keeping account, transaction, and terminal logic separate while still persisting state between runs.",
    approach:
      "Implemented Account, Transaction, and ATM classes with narrow responsibilities: Account owns balance and ledger behaviour, Transaction acts as an immutable record of a single movement, and ATM orchestrates deposits, withdrawals, and session flow. State loads from and saves to .xlsx workbooks through openpyxl, with insufficient-funds and unknown-account cases handled explicitly rather than left to crash.",
    highlights: [
      "Account / Transaction / ATM class model",
      "Deposit and withdrawal validation",
      "Timestamped transaction ledger",
      "Excel persistence via openpyxl",
    ],
    technologies: ["Python", "OOP", "openpyxl", "datetime"],
    repoUrl: "https://github.com/gh0st1457/OOP2-Project",
  },
  {
    id: "editorial-portfolio-nextjs",
    number: "04",
    name: "Editorial Portfolio (Next.js)",
    category: "Frontend / Design Systems",
    status: "Completed",
    description:
      "This site — an editorial-style personal portfolio built on the Next.js App Router with a token-driven design system, scroll-spy navigation, and a contact pipeline that works with no server behind it.",
    problemOrObjective:
      "Wanted a portfolio that read like a designed publication rather than a template, while still shipping genuine SEO, accessibility, and a working contact pipeline instead of a decorative form — on a free static host with no Node process to run.",
    approach:
      "Built a restrained design-token system on Tailwind CSS 4, composed section-level components with Framer Motion reveals that degrade cleanly under prefers-reduced-motion, and exported the whole site as static HTML via Next.js output: \"export\" for Cloudflare Pages. The contact form posts to a standalone Cloudflare Worker that repeats the honeypot, timing, and field-validation checks server-side, because a static build cannot trust the browser. SEO is handled with build-time Open Graph imagery, a monogram favicon, sitemap, robots directives, and JSON-LD Person schema.",
    highlights: [
      "App Router architecture",
      "Token-based design system",
      "IntersectionObserver scroll-spy navigation",
      "Accessible motion primitives",
      "Static export with a Worker-backed contact form",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Cloudflare Pages",
      "Cloudflare Workers",
    ],
    repoUrl: "https://github.com/gh0st1457/Mimtaj-Sami-Portfolio",
  },
  {
    id: "film-semantic-segmentation",
    number: "05",
    name: "Multi-Domain Semantic Segmentation with FiLM",
    category: "Computer Vision / Research",
    status: "Experimental",
    description:
      "Ongoing research into conditioning a single segmentation backbone across multiple domains using Feature-wise Linear Modulation, so one network can adapt per domain instead of requiring a separate model for each.",
    problemOrObjective:
      "Training a dedicated segmentation model per domain multiplies compute and maintenance cost. FiLM offers a lighter alternative — a shared backbone with per-domain feature modulation — but the trade-off between shared capacity and domain specialisation still needs measuring.",
    approach:
      "Working through the architecture and experimental design: a shared encoder-decoder backbone with FiLM layers injecting per-domain scale and shift parameters, paired with an evaluation plan that compares joint multi-domain training against per-domain baselines. Implementation and results are not published yet.",
    highlights: [
      "Shared backbone with per-domain conditioning",
      "FiLM scale and shift modulation",
      "Joint training vs. per-domain baselines",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Computer Vision",
      "FiLM",
      "Semantic Segmentation",
    ],
  },
];
