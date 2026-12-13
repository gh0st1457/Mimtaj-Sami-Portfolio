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
    "Deep learning study classifying retinal OCT scans across four diagnostic classes, comparing MobileNetV2 and EfficientNetB0 in TensorFlow/Keras with balanced class weights and two-stage fine-tuning.",
    "Object-oriented ATM banking simulation in Python, applying encapsulation and class composition with persistent Excel-backed state.",
    "Full-stack web coursework building a Laravel application with a normalised relational schema, migrations, and Blade-rendered views.",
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
    title: "Multi-Domain Segmentation",
    note: "Conditioning a shared vision backbone with FiLM layers so one model adapts across domains.",
  },
];
