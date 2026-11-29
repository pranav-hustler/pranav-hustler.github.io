export type FocusArea = "all" | "agents" | "vision" | "fullstack";

export interface Profile {
  name: string;
  roleTitle: string;
  tagline: string;
  objective: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string | null;
}

export interface EducationItem {
  institution: string;
  degree: string;
  scoreLabel: string;
  scoreValue: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface ProjectItem {
  id: "mars-rover" | "insightai" | "sandbox-agent";
  title: string;
  subtitle: string;
  category: Exclude<FocusArea, "all">[];
  badge: string;
  accentColor: "amber" | "cyan" | "emerald";
  summary: string;
  bullets: string[];
  metrics: { label: string; value: string; note?: string }[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface TechItem {
  name: string;
  category: "Languages" | "AI & Vision" | "Backend & Data" | "Frontend & Infra";
  projects: ProjectItem["id"][];
  note: string;
}

export const PROFILE: Profile = {
  name: "Pranav Gonuguntla",
  roleTitle: "Computer Science & Engineering Student · AI & Full-Stack Builder",
  tagline:
    "Engineering production AI agents, verifiable RAG systems, and computer vision pipelines backed by rigorous evaluation and sandboxed execution.",
  objective:
    "Computer Science and Engineering student at SRM Institute of Science and Technology with a solid foundation in full stack web development, machine learning, artificial intelligence, databases, and algorithm design. Seeking an internship or entry-level role to build practical, data-driven solutions, learn from experienced teams, and grow into a well-rounded software engineer.",
  location: "India · Open to Remote & Relocation",
  availability: "Seeking SWE / AI / ML Internships & Entry-Level Roles",
  email: "pranavgonuguntla63@gmail.com",
  phone: "8790595197",
  githubUrl: "https://github.com/pranav-hustler",
  githubHandle: "pranav-hustler",
  linkedinUrl: "https://www.linkedin.com/in/pranav-gonuguntla-239129311/",
};

export const HERO_METRICS = [
  { label: "SRM BTech GPA", value: "9.47 / 10", detail: "Computer Science & Eng." },
  { label: "AI4Mars Mean IoU", value: "0.816", detail: "0.924 Sand IoU · 97.2% Acc" },
  { label: "SandboxAgent Pass", value: "100%", detail: "Up from 71.9% on 32 tasks" },
  { label: "Automated Tests", value: "53+", detail: "Pytest & GitHub Actions CI" },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "SRM Institute of Science and Technology",
    degree: "BTech in Computer Science",
    scoreLabel: "GPA",
    scoreValue: "9.47 / 10.0",
    period: "Aug 2024 – Present",
    current: true,
    highlights: [
      "Core focus across algorithms, databases, machine learning, artificial intelligence, and full-stack engineering.",
      "Built and shipped three end-to-end production systems spanning LangGraph agents, pgvector RAG, and PyTorch vision.",
    ],
  },
  {
    institution: "Maharishi International Residential School",
    degree: "Central Board Of Secondary Education (CBSE)",
    scoreLabel: "Percentage",
    scoreValue: "85.2%",
    period: "June 2022 – May 2024",
    highlights: [
      "Senior secondary education with emphasis on Mathematics, Physics, and Computer Science fundamentals.",
    ],
  },
  {
    institution: "Vasishta School",
    degree: "Indian Certificate of Secondary Education (ICSE)",
    scoreLabel: "Percentage",
    scoreValue: "96.8%",
    period: "June 2021 – May 2022",
    highlights: [
      "Graduated with 96.8% distinction across foundational sciences and analytical coursework.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sandbox-agent",
    title: "SandboxAgent",
    subtitle: "Autonomous Self-Correcting Coding Agent",
    category: ["agents", "fullstack"],
    badge: "Autonomous Agent · 100% Pass Rate",
    accentColor: "emerald",
    summary:
      "A 5-node LangGraph coding agent that writes, executes, and self-corrects Python code inside an ephemeral locked-down Docker sandbox with loop detection and strict token/cost budgets.",
    bullets: [
      "Built a LangGraph 5-node coding agent (planner → coder → executor → critic → finalizer) running generated code in a locked-down Docker sandbox (no network, memory/CPU/PID limits, read-only filesystem, dropped capabilities).",
      "Raised benchmark pass rate from 71.9% (single-shot) to 100% on a 32-task suite using normalized error-signature loop detection and targeted critic feedback.",
      "Shipped a FastAPI SSE streaming API and React + TypeScript live-timeline UI with 35 tests and GitHub Actions CI.",
    ],
    metrics: [
      { label: "32-Task Pass Rate", value: "100%", note: "vs. 71.9% single-shot" },
      { label: "Workflow", value: "5 Nodes", note: "LangGraph state machine" },
      { label: "Test Suite", value: "35 Tests", note: "pytest + GitHub Actions CI" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Docker",
      "React",
      "TypeScript",
      "pytest",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/pranav-hustler/sandbox-agent",
    liveUrl: "https://frontend-production-86e2d78b.up.railway.app",
  },
  {
    id: "insightai",
    title: "INSIGHTAI",
    subtitle: "Intelligent Research & Document Assistant",
    category: ["agents", "fullstack"],
    badge: "Hybrid RAG · Railway Live",
    accentColor: "cyan",
    summary:
      "Multi-PDF research platform combining pgvector hybrid semantic + keyword search with a 5-node LangGraph verification workflow that enforces page-level citations and prompt-injection defense.",
    bullets: [
      "Built a multi-PDF research assistant with hybrid semantic + keyword search (PostgreSQL + pgvector) and answers backed by verifiable page-level citations.",
      "Implemented a 5-node LangGraph workflow with automated citation verification, prompt-injection defense, and an interactive RAG evaluation dashboard (Precision@K, Recall@K, MRR).",
      "Containerized full-stack architecture and deployed on Railway with 18 automated tests and CI.",
    ],
    metrics: [
      { label: "Vector Search", value: "pgvector", note: "Hybrid semantic + keyword" },
      { label: "RAG Metrics", value: "P@K · R@K · MRR", note: "Live eval dashboard" },
      { label: "Verification", value: "18 Tests", note: "Containerized on Railway" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "LangGraph",
      "Docker",
    ],
    githubUrl: "https://github.com/pranav-hustler/insightai",
    liveUrl: "https://frontend-production-f157fdfc.up.railway.app",
  },
  {
    id: "mars-rover",
    title: "Mars Rover Terrain Segmentation",
    subtitle: "AI4Mars Hazard Detection Pipeline",
    category: ["vision"],
    badge: "Computer Vision · 0.816 mIoU",
    accentColor: "amber",
    summary:
      "DeepLabV3+ (ResNet-50) semantic segmentation pipeline on NASA JPL's AI4Mars Curiosity imagery engineered to detect hazardous soft sand under sparse crowdsourced labels and severe class imbalance.",
    bullets: [
      "Built a DeepLabV3+ (ResNet-50) segmentation pipeline on NASA JPL's AI4Mars imagery to detect hazardous soft sand, reaching 0.816 mean IoU, 0.924 sand IoU, and 97.2% pixel accuracy (vs. 0.128 mIoU for an all-soil baseline).",
      "Handled sparse crowdsourced labels with ignore-masking, nearest-neighbor mask resizing, and inverse class-frequency weighted loss for rare hazards.",
      "Shipped an interactive Gradio overlay app for visual sand-hazard inspection with pytest validation.",
    ],
    metrics: [
      { label: "Mean IoU", value: "0.816", note: "vs. 0.128 baseline" },
      { label: "Sand IoU", value: "0.924", note: "Hazard-critical class" },
      { label: "Pixel Accuracy", value: "97.2%", note: "NASA JPL test_min3" },
    ],
    stack: [
      "Python",
      "PyTorch",
      "segmentation-models-pytorch",
      "OpenCV",
      "Gradio",
      "pytest",
    ],
    githubUrl: "https://github.com/pranav-hustler/mars-rover-terrain-segmentation",
  },
];

export const TECHNOLOGIES: TechItem[] = [
  // Languages
  { name: "Python", category: "Languages", projects: ["mars-rover", "insightai", "sandbox-agent"], note: "Primary language for ML, LangGraph agents, and FastAPI backends" },
  { name: "TypeScript", category: "Languages", projects: ["insightai", "sandbox-agent"], note: "Type-safe React SPAs and SSE streaming clients" },
  { name: "JavaScript", category: "Languages", projects: ["insightai", "sandbox-agent"], note: "Web UI logic and browser tooling" },
  { name: "C++", category: "Languages", projects: [], note: "Algorithms, data structures, and competitive problem solving" },
  { name: "C", category: "Languages", projects: [], note: "Systems fundamentals and memory management" },
  { name: "Java", category: "Languages", projects: [], note: "Object-oriented design and core CS coursework" },
  { name: "SQL", category: "Languages", projects: ["insightai", "sandbox-agent"], note: "Relational schemas, pgvector queries, and analytics" },
  { name: "HTML", category: "Languages", projects: ["insightai", "sandbox-agent"], note: "Semantic web structure and accessibility" },
  { name: "CSS", category: "Languages", projects: ["insightai", "sandbox-agent"], note: "Responsive layouts and modern design systems" },

  // AI & Vision
  { name: "LangGraph", category: "AI & Vision", projects: ["insightai", "sandbox-agent"], note: "Stateful multi-node agent graphs with verification & retry loops" },
  { name: "Machine Learning", category: "AI & Vision", projects: ["mars-rover", "insightai"], note: "Deep segmentation, embeddings, and evaluation pipelines" },
  { name: "Digital Image Processing", category: "AI & Vision", projects: ["mars-rover"], note: "Ignore-masking, nearest-neighbor resizing, OpenCV overlays" },
  { name: "PyTorch", category: "AI & Vision", projects: ["mars-rover"], note: "DeepLabV3+ training, class-weighted loss, evaluation" },

  // Backend & Data
  { name: "FastAPI", category: "Backend & Data", projects: ["insightai", "sandbox-agent"], note: "Async REST & SSE streaming APIs with Pydantic validation" },
  { name: "PostgreSQL", category: "Backend & Data", projects: ["insightai"], note: "Multi-tenant persistence and pgvector hybrid indexing" },
  { name: "Microsoft SQL Server", category: "Backend & Data", projects: [], note: "Enterprise relational modeling and T-SQL querying" },
  { name: "Node.js", category: "Backend & Data", projects: ["insightai", "sandbox-agent"], note: "Frontend build tooling and runtime services" },

  // Frontend & Infra
  { name: "React", category: "Frontend & Infra", projects: ["insightai", "sandbox-agent"], note: "Interactive dashboards, live agent timelines, RAG eval UIs" },
  { name: "Docker", category: "Frontend & Infra", projects: ["insightai", "sandbox-agent"], note: "Hardened ephemeral code sandboxes & multi-service containers" },
  { name: "Podman", category: "Frontend & Infra", projects: ["sandbox-agent"], note: "Rootless container workflows and isolation testing" },
  { name: "Git", category: "Frontend & Infra", projects: ["mars-rover", "insightai", "sandbox-agent"], note: "Version control, CI workflows, and clean release history" },
];
