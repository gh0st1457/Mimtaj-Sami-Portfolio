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
    title: "Artificial Intelligence",
    summary:
      "Designing structured prompts, evaluating outputs, and organizing practical AI-assisted workflows.",
    icon: "cpu",
    items: [
      {
        name: "Prompt Engineering",
        description:
          "Structuring clear instructions, constraints, and examples for reliable LLM outputs.",
      },
      {
        name: "AI-Assisted Research",
        description:
          "Synthesizing technical topics, market context, and documentation efficiently.",
      },
      {
        name: "AI Output Evaluation",
        description:
          "Reviewing model responses for factual accuracy, tone, edge cases, and utility.",
      },
      {
        name: "AI Workflow Concepts",
        description:
          "Mapping repeatable multi-step tasks where AI augments human review.",
      },
      {
        name: "AI Tools & Applications",
        description:
          "Applying modern language and productivity models to practical operational problems.",
      },
    ],
  },
  {
    number: "02",
    title: "SEO & Search",
    summary:
      "Analyzing search intent, technical health, and emerging AI-driven discovery channels.",
    icon: "search",
    items: [
      {
        name: "Keyword Research Concepts",
        description:
          "Grouping topics and queries around user needs and topical relevance.",
      },
      {
        name: "Search Intent Analysis",
        description:
          "Matching content formats to informational, comparative, and transactional intent.",
      },
      {
        name: "On-Page SEO Concepts",
        description:
          "Structuring headings, metadata, semantic HTML, and internal linking cleanly.",
      },
      {
        name: "Technical SEO Issue Identification",
        description:
          "Spotting crawlability, indexing, canonical, and Core Web Vitals bottlenecks.",
      },
      {
        name: "AIO & GEO Concepts",
        description:
          "Exploring how AI Optimization and Generative Engine Optimization shape visibility.",
      },
    ],
  },
  {
    number: "03",
    title: "Marketing Systems",
    summary:
      "Connecting operations, tracking spreadsheets, and automation logic into coherent workflows.",
    icon: "workflow",
    items: [
      {
        name: "Workflow Analysis",
        description:
          "Breaking down manual routines to identify bottlenecks and repetitive handoffs.",
      },
      {
        name: "Process Optimization",
        description:
          "Standardizing steps, templates, and documentation for consistent execution.",
      },
      {
        name: "Marketing Automation Concepts",
        description:
          "Designing trigger-action flows across content, lead capture, and reporting.",
      },
      {
        name: "Google Sheets",
        description:
          "Building structured trackers, formulas, and lightweight operational dashboards.",
      },
      {
        name: "Business Systems",
        description:
          "Aligning digital tools around clear data flow and day-to-day usability.",
      },
    ],
  },
  {
    number: "04",
    title: "Technical Foundation",
    summary:
      "Applying core computer science principles across scripting, APIs, databases, and the web.",
    icon: "code",
    items: [
      {
        name: "Python",
        description:
          "Writing scripts for data handling, machine learning experiments, and automation.",
      },
      {
        name: "APIs & Integrations",
        description:
          "Connecting services via REST endpoints, JSON payloads, and webhooks.",
      },
      {
        name: "Web Technologies",
        description:
          "Building responsive, accessible interfaces with modern HTML, CSS, and TypeScript.",
      },
      {
        name: "Database Fundamentals",
        description:
          "Designing relational schemas, queries, and clean data models.",
      },
      {
        name: "Technical Troubleshooting",
        description:
          "Isolating root causes systematically across code, configuration, and tooling.",
      },
    ],
  },
];
