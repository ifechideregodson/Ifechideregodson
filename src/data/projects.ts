export type Project = {
  title: string;
  category: "Web Development" | "AI & Health" | "Education" | "Media";
  description: string;
  tags: string[];
  status: "In progress" | "Live project" | "Research";
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Aster AI Research",
    category: "Web Development",
    description: "An AI research platform bringing together autonomous web research, multi-perspective report generation, scientific literature discovery, and paper analysis.",
    tags: ["AI Research", "GPT Researcher", "Scientific Literature"],
    status: "In progress",
    url: "https://github.com/ifechideregodson"
  },
  {
    title: "MedAI Clinical Platform",
    category: "AI & Health",
    description: "A clinical AI platform project connecting medical-image analysis, patient records, clinician review, and structured reporting.",
    tags: ["Next.js", "TypeScript", "AI", "Healthcare"],
    status: "In progress",
    url: "https://github.com/ifechideregodson/Medai"
  },
  {
    title: "Medical AI Analyzer",
    category: "AI & Health",
    description: "A project focused on medical image analysis workflows and machine-learning model training and evaluation.",
    tags: ["Python", "Machine Learning", "Medical Imaging"],
    status: "Research",
    url: "https://github.com/ifechideregodson/medical-ai-analyzer"
  },
  {
    title: "EduBridge",
    category: "Education",
    description: "An education platform project for computer-based tests, question banks, student progress, teacher and admin roles, and AI-assisted learning.",
    tags: ["Next.js", "PostgreSQL", "CBT", "Education"],
    status: "In progress",
    url: "https://github.com/ifechideregodson/EduBridge"
  },
  {
    title: "Godsotv",
    category: "Media",
    description: "A web-based television platform project for live broadcasts and recorded video content.",
    tags: ["Next.js", "Streaming", "Cloudflare Stream"],
    status: "In progress",
    url: "https://github.com/ifechideregodson/Godson-tv"
  },
  {
    title: "MySchool CBT",
    category: "Education",
    description: "An offline-first CBT learning app project designed to sync exam content and support practice without a continuous internet connection.",
    tags: ["Next.js", "Dexie.js", "Offline-first"],
    status: "In progress",
    url: "https://github.com/ifechideregodson/cbt"
  }
];
