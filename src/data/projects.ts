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
    id: "ai-business-operator-kit",
    number: "01",
    name: "AI Business Operator Kit",
    category: "AI / Digital Product",
    status: "Conceptual",
    description:
      "A digital product concept designed to help small businesses, agencies, freelancers, and entrepreneurs integrate AI into everyday business operations.",
    problemOrObjective:
      "Many small teams experiment with AI ad hoc without standardized prompts, tracking sheets, or repeatable operational workflows.",
    approach:
      "Structured a modular operating kit combining reusable prompt frameworks, task trackers in Google Sheets, Notion workspace templates, and practical automation blueprints.",
    highlights: [
      "AI prompt systems",
      "Workflow templates",
      "Google Sheets trackers",
      "Notion systems",
      "Automation blueprints",
    ],
    technologies: [
      "Prompt Systems",
      "Google Sheets",
      "Notion",
      "Workflow Design",
      "Automation Blueprints",
    ],
  },
  {
    id: "ai-video-automation-platform",
    number: "02",
    name: "AI Video Automation Platform",
    category: "SaaS / AI Development",
    status: "Conceptual",
    description:
      "A software concept focused on AI-assisted video script generation, scene management, caption generation, and automated social media publishing.",
    problemOrObjective:
      "Short-form video production requires coordinating scripting, scene breakdown, caption formatting, and multi-channel scheduling across separate tools.",
    approach:
      "Designed an end-to-end SaaS architecture separating script generation, structured scene states, external API orchestration, and database-backed publishing queues.",
    highlights: [
      "AI-powered script generation",
      "Structured scene management",
      "API integrations",
      "Social media automation",
      "Database architecture",
    ],
    technologies: [
      "SaaS Architecture",
      "APIs & Integrations",
      "Database Design",
      "LLM Workflows",
      "Publishing Automation",
    ],
  },
  {
    id: "ml-computer-vision",
    number: "03",
    name: "Machine Learning & Computer Vision",
    category: "Academic / Machine Learning",
    status: "Academic",
    description:
      "Academic machine learning work exploring image classification using established deep learning architectures.",
    problemOrObjective:
      "Evaluate how different convolutional neural network architectures behave on structured image classification tasks during undergraduate study.",
    approach:
      "Implemented and compared transfer-learning pipelines in Python across multiple standard CNN backbones, analyzing model trade-offs in representation and complexity.",
    technologies: [
      "Python",
      "VGG16",
      "MobileNetV2",
      "EfficientNetB3",
      "InceptionV3",
    ],
  },
  {
    id: "seo-ai-search-research",
    number: "04",
    name: "SEO & AI Search Research",
    category: "SEO / Research",
    status: "Experimental",
    description:
      "Exploring search intent, technical SEO concepts, AI-assisted research, search visibility, AIO, and Generative Engine Optimization.",
    problemOrObjective:
      "Understand how traditional technical SEO fundamentals intersect with AI-generated search summaries and citation-driven discovery.",
    approach:
      "Conducting structured research notes on search intent taxonomy, semantic site architecture, crawl diagnostics, and content clarity patterns for AIO and GEO.",
    highlights: [
      "Search intent mapping",
      "Technical SEO diagnostics",
      "AI-assisted topic research",
      "AIO & GEO visibility patterns",
    ],
    technologies: [
      "Technical SEO",
      "Search Intent",
      "AIO",
      "GEO",
      "Structured Data",
    ],
  },
];
