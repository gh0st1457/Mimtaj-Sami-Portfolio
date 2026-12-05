export type SkillIconKey = "cpu" | "search" | "workflow" | "code";

export interface SkillItem {
  name: string;
  description: string;
}

export interface SkillCategory {
  number: string;
  title: string;
  summary: string;
  icon: SkillIconKey;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: "01",
    title: "Machine Learning & Vision",
    summary:
      "Training, comparing, and evaluating deep learning models for image classification and segmentation tasks.",
    icon: "cpu",
    items: [
      {
        name: "Python for ML",
        description:
          "Building training pipelines with NumPy, pandas, and scikit-learn for splitting, metrics, and reporting.",
      },
      {
        name: "TensorFlow & Keras",
        description:
          "Assembling augmentation, training, fine-tuning, and checkpointing flows end to end.",
      },
      {
        name: "Transfer Learning",
        description:
          "Working with pre-trained backbones — VGG16, MobileNetV2, InceptionV3, EfficientNetB3 — and frozen-then-tuned training.",
      },
      {
        name: "Model Evaluation",
        description:
          "Reading accuracy and loss curves, classification reports, and confusion matrices to judge real model behaviour.",
      },
      {
        name: "Constrained Training",
        description:
          "Adapting pipelines to limited GPU memory and resumable sessions on free-tier cloud notebooks.",
      },
    ],
  },
  {
    number: "02",
    title: "Full-Stack Web",
    summary:
      "Shipping complete applications across both the PHP/Laravel and TypeScript/React ecosystems.",
    icon: "code",
    items: [
      {
        name: "Laravel & PHP",
        description:
          "Modelling content domains with Eloquent, writing migrations, and wiring resource-style controllers.",
      },
      {
        name: "Next.js & React",
        description:
          "Building App Router applications with server components, metadata routes, and API handlers.",
      },
      {
        name: "TypeScript",
        description:
          "Typing shared client/server contracts so validation logic stays consistent on both sides.",
      },
      {
        name: "Blade & Tailwind CSS",
        description:
          "Composing server-rendered layouts and token-driven design systems that hold up responsively.",
      },
      {
        name: "Relational Databases",
        description:
          "Designing normalised schemas, writing queries, and keeping data models clean and queryable.",
      },
    ],
  },
  {
    number: "03",
    title: "SEO & AI Search",
    summary:
      "Understanding how content earns visibility in both classic search results and AI-generated answers.",
    icon: "search",
    items: [
      {
        name: "Technical SEO",
        description:
          "Auditing crawlability, indexing, canonical signals, sitemaps, and Core Web Vitals.",
      },
      {
        name: "Search Intent Analysis",
        description:
          "Mapping queries to informational, comparative, and transactional content formats.",
      },
      {
        name: "Structured Data",
        description:
          "Implementing JSON-LD schema, semantic HTML, and metadata that crawlers and answer engines can parse.",
      },
      {
        name: "AIO & GEO",
        description:
          "Studying how AI Optimization and Generative Engine Optimization change citation-driven discovery.",
      },
      {
        name: "On-Page Fundamentals",
        description:
          "Structuring headings, internal links, and content hierarchy around topical relevance.",
      },
    ],
  },
  {
    number: "04",
    title: "Automation & Systems",
    summary:
      "Turning repetitive manual routines into documented, repeatable, and measurable workflows.",
    icon: "workflow",
    items: [
      {
        name: "Prompt Systems",
        description:
          "Writing structured instructions, constraints, and examples that produce reliable model output.",
      },
      {
        name: "Workflow Design",
        description:
          "Breaking processes into explicit steps, identifying bottlenecks, and removing handoff friction.",
      },
      {
        name: "Spreadsheet Automation",
        description:
          "Building trackers and dashboards in Google Sheets, plus programmatic Excel handling via openpyxl.",
      },
      {
        name: "API Integration",
        description:
          "Connecting services through REST endpoints, JSON payloads, webhooks, and authentication flows.",
      },
      {
        name: "Technical Troubleshooting",
        description:
          "Isolating root causes systematically across code, configuration, and environment boundaries.",
      },
    ],
  },
];
