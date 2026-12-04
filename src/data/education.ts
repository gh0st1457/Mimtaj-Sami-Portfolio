export const EDUCATION_DATA = {
  degree: "Bachelor of Science in Computer Science & Engineering",
  institution: "Daffodil International University",
  location: "Bangladesh",
  technicalBackground: [
    "Core computer science fundamentals including programming, algorithms, data structures, and database systems.",
    "Applied exposure to Python scripting, web technologies, software engineering principles, and API-driven architectures.",
    "Analytical training in breaking down complex technical problems into structured, testable components.",
  ],
  academicProjects: [
    "Deep learning image classification studies evaluating VGG16, MobileNetV2, EfficientNetB3, and InceptionV3 in Python.",
    "Web and database coursework focused on clean system design, structured schemas, and practical user workflows.",
  ],
} as const;

export interface ExplorationTopic {
  number: string;
  title: string;
  note: string;
}

export const EXPLORING_TOPICS: ExplorationTopic[] = [
  {
    number: "01",
    title: "AI Agents and Intelligent Systems",
    note: "Tool-using workflows, structured reasoning steps, and human-in-the-loop reliability.",
  },
  {
    number: "02",
    title: "Generative Engine Optimization",
    note: "How structured content, clarity, and entity signals influence visibility in AI answer engines.",
  },
  {
    number: "03",
    title: "AI-powered SaaS",
    note: "Designing practical software products where models solve concrete workflow bottlenecks.",
  },
  {
    number: "04",
    title: "Marketing Automation",
    note: "Connecting analytics, content pipelines, and campaign operations with minimal friction.",
  },
  {
    number: "05",
    title: "Technical SEO",
    note: "Semantic HTML, crawl efficiency, structured metadata, and Core Web Vitals performance.",
  },
  {
    number: "06",
    title: "Business Process Optimization",
    note: "Turning fragmented manual tasks into clear, measurable, maintainable systems.",
  },
];
