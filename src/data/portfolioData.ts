export type FocusArea = "all" | "agents" | "vision" | "fullstack";

export interface Profile {
  name: string;
  roleTitle: string;
  heroSummary: string;
  objective: string;
  availability: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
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

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ProjectItem {
  id: "sandbox-agent" | "insightai" | "mars-rover";
  title: string;
  subtitle: string;
  category: Exclude<FocusArea, "all">[];
  badge: string;
  accentColor: "amber" | "cyan" | "emerald";
  summary: string;
  bullets: string[];
  metrics: ProjectMetric[];
  benchmarkNote: string;
  benchmarkUrl: string;
  benchmarkLabel: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface TechItem {
  name: string;
  category: "Languages" | "AI & Vision" | "Backend & Data" | "Frontend & Infra";
  projects: ProjectItem["id"][];
  note: string;
}

export const PROFILE: Profile = {
  name: "Pranav Gonuguntla",
  roleTitle: "B.Tech CS @ SRM IST (9.47 GPA) · AI/ML & Full-Stack Engineer",
  heroSummary:
    "Targeting Software Engineering, AI/ML, and Full-Stack internships or entry-level roles. Shipped an autonomous Docker-sandboxed coding agent (100% on a 32-task eval), a verified pgvector RAG assistant on Railway, and a 0.816 mIoU Mars terrain vision pipeline.",
  objective:
    "Computer Science and Engineering student at SRM Institute of Science and Technology with a solid foundation in full stack web development, machine learning, artificial intelligence, databases, and algorithm design. Seeking an internship or entry-level role where I can apply my technical skills to build practical, data-driven solutions, learn from experienced teams, and grow into a well-rounded software engineer.",
  availability: "Open to SWE, AI/ML & Full-Stack Internships / Entry-Level Roles",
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
      "Coursework across algorithms, databases, machine learning, artificial intelligence, and full-stack development.",
      "Built and tested three end-to-end projects spanning LangGraph agents, pgvector RAG, and PyTorch segmentation.",
    ],
  },
  {
    institution: "Maharishi International Residential School",
    degree: "Central Board Of Secondary Education (CBSE)",
    scoreLabel: "Percentage",
    scoreValue: "85.2%",
    period: "June 2022 – May 2024",
    highlights: [
      "Senior secondary focus on Mathematics, Physics, and Computer Science.",
    ],
  },
  {
    institution: "Vasishta School",
    degree: "Indian Certificate of Secondary Education (ICSE)",
    scoreLabel: "Percentage",
    scoreValue: "96.8%",
    period: "June 2021 – May 2022",
    highlights: [
      "Graduated with 96.8% distinction across science and analytical subjects.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sandbox-agent",
    title: "SandboxAgent",
    subtitle: "Autonomous Self-Correcting Coding Agent",
    category: ["agents", "fullstack"],
    badge: "AI Agent · 32-Task Eval",
    accentColor: "emerald",
    summary:
      "5-node LangGraph coding agent that generates, runs, and self-corrects Python code inside an ephemeral locked-down Docker sandbox with loop detection and token/cost budgets.",
    bullets: [
      "Runs generated code inside ephemeral containers via docker-py with network disabled, 256MB memory/0.5 CPU/64 PID caps, read-only rootfs, and dropped Linux capabilities.",
      "Normalizes execution tracebacks to detect repeated failure loops and forces an alternative fix strategy before exceeding token or USD cost budgets.",
      "Streams live execution steps over a FastAPI SSE API to a React + TypeScript timeline UI, backed by 35 pytest tests and GitHub Actions CI.",
    ],
    metrics: [
      {
        label: "32-Task pass@final",
        value: "100%",
        context: "Up from 71.9% single-shot (pass@1) with critic loop (max_retries=4)",
      },
      {
        label: "Automated Tests",
        value: "35 Tests",
        context: "pytest unit + live Docker security suite in GitHub Actions CI",
      },
    ],
    benchmarkNote:
      "Evaluated via evals/run_eval.py (FakeLLM + inprocess_fallback) on 22 HumanEval + 10 edge-case tasks; live Railway demo runs with LLM_PROVIDER=fake & SANDBOX_MODE=auto.",
    benchmarkUrl:
      "https://github.com/pranav-hustler/sandbox-agent/blob/main/evals/results/eval_results.md",
    benchmarkLabel: "Inspect 32-task eval results",
    stack: ["Python", "FastAPI", "LangGraph", "Docker", "React", "TypeScript", "pytest"],
    githubUrl: "https://github.com/pranav-hustler/sandbox-agent",
    liveUrl: "https://frontend-production-86e2d78b.up.railway.app",
    liveLabel: "SandboxAgent live demo",
  },
  {
    id: "insightai",
    title: "INSIGHTAI",
    subtitle: "Intelligent Research & Document Assistant",
    category: ["agents", "fullstack"],
    badge: "Hybrid RAG · Deployed on Railway",
    accentColor: "cyan",
    summary:
      "Multi-PDF research assistant combining PostgreSQL + pgvector hybrid search with a 5-node LangGraph verification pipeline for page-level citations and prompt-injection defense.",
    bullets: [
      "Extracts page-preserving text from multi-PDF uploads with SHA-256 deduplication and 384-dim Sentence Transformer embeddings (all-MiniLM-L6-v2) in pgvector.",
      "Executes a 5-node LangGraph workflow (research_planner → retrieval_agent → analysis_agent → verification_agent → response_agent) with automated citation validation and insufficient-evidence gating.",
      "Includes an interactive RAG evaluation runner measuring Precision@K, Recall@K, MRR, Citation Accuracy, and Latency across hybrid vs. semantic strategies.",
    ],
    metrics: [
      {
        label: "RAG Eval Suite",
        value: "P@K · R@K · MRR",
        context: "Compares hybrid vs. semantic retrieval on curated benchmarks",
      },
      {
        label: "Verification",
        value: "18 Tests",
        context: "Backend pytest suite + frontend vitest build in GitHub Actions CI",
      },
    ],
    benchmarkNote:
      "Evaluation metrics are computed dynamically per run inside the app's Evaluation Dashboard (backend/app/services/evaluation.py) and tested in test_research_and_eval.py.",
    benchmarkUrl:
      "https://github.com/pranav-hustler/insightai/blob/main/docs/ARCHITECTURE.md",
    benchmarkLabel: "Inspect architecture & eval design",
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "pgvector", "LangGraph", "Docker"],
    githubUrl: "https://github.com/pranav-hustler/insightai",
    liveUrl: "https://frontend-production-f157fdfc.up.railway.app",
    liveLabel: "InsightAI live demo",
  },
  {
    id: "mars-rover",
    title: "Mars Rover Terrain Segmentation",
    subtitle: "AI4Mars Hazard Detection Pipeline",
    category: ["vision"],
    badge: "Computer Vision · NASA AI4Mars",
    accentColor: "amber",
    summary:
      "DeepLabV3+ (ResNet-50) semantic segmentation pipeline on NASA JPL Curiosity NavCam imagery built to detect hazardous soft sand despite sparse crowdsourced labels and class imbalance.",
    bullets: [
      "Handles unannotated rover-deck and far-horizon pixels (index 255) via ignore-masking, nearest-neighbor mask resizing, and inverse class-share weighted loss.",
      "Trained on a 1,600-image subset (400 validation, 384×384, 5 epochs, seed 42) across Soil, Bedrock, Sand, and rare Big Rock classes.",
      "Includes an interactive Gradio overlay app and pytest suite for inference and metric verification.",
    ],
    metrics: [
      {
        label: "Mean IoU (test_min3)",
        value: "0.816",
        context: "322 unanimous 3+ expert images vs. 0.128 all-soil baseline",
      },
      {
        label: "Sand IoU / Pixel Acc",
        value: "0.924 / 97.2%",
        context: "0.924 Sand IoU vs. 0.000 baseline (0.650 mIoU on test_min1)",
      },
    ],
    benchmarkNote:
      "Evaluated on untouched NASA JPL expert-consensus splits (test_min3: 322 images; test_min1: 322 images) against an all-soil baseline (51.4% acc, 0.128 mIoU).",
    benchmarkUrl:
      "https://github.com/pranav-hustler/mars-rover-terrain-segmentation/blob/main/results/metrics.md",
    benchmarkLabel: "Inspect AI4Mars metrics table",
    stack: ["Python", "PyTorch", "segmentation-models-pytorch", "OpenCV", "Gradio", "pytest"],
    githubUrl: "https://github.com/pranav-hustler/mars-rover-terrain-segmentation",
  },
];

export const TECHNOLOGIES: TechItem[] = [
  { name: "Python", category: "Languages", projects: ["sandbox-agent", "insightai", "mars-rover"], note: "ML pipelines, LangGraph agents, and FastAPI services" },
  { name: "TypeScript", category: "Languages", projects: ["sandbox-agent", "insightai"], note: "Type-safe React interfaces and SSE streaming clients" },
  { name: "JavaScript", category: "Languages", projects: ["sandbox-agent", "insightai"], note: "Frontend interactivity and browser tooling" },
  { name: "C++", category: "Languages", projects: [], note: "Algorithms, data structures, and problem solving" },
  { name: "C", category: "Languages", projects: [], note: "Systems programming and memory fundamentals" },
  { name: "Java", category: "Languages", projects: [], note: "Object-oriented design and core CS coursework" },
  { name: "SQL", category: "Languages", projects: ["insightai", "sandbox-agent"], note: "Relational queries, indexing, and pgvector retrieval" },
  { name: "HTML", category: "Languages", projects: ["sandbox-agent", "insightai"], note: "Semantic markup and accessibility" },
  { name: "CSS", category: "Languages", projects: ["sandbox-agent", "insightai"], note: "Responsive layouts and design systems" },

  { name: "LangGraph", category: "AI & Vision", projects: ["sandbox-agent", "insightai"], note: "Stateful 5-node agent workflows with verification & retry loops" },
  { name: "Machine Learning", category: "AI & Vision", projects: ["mars-rover", "insightai"], note: "Semantic segmentation, dense embeddings, and RAG evaluation" },
  { name: "Digital Image Processing", category: "AI & Vision", projects: ["mars-rover"], note: "Ignore-masking, nearest-neighbor resizing, OpenCV overlays" },

  { name: "FastAPI", category: "Backend & Data", projects: ["sandbox-agent", "insightai"], note: "Async REST & SSE APIs with Pydantic validation" },
  { name: "PostgreSQL", category: "Backend & Data", projects: ["insightai"], note: "Multi-user persistence and pgvector hybrid search" },
  { name: "Microsoft SQL Server", category: "Backend & Data", projects: [], note: "Relational modeling and T-SQL querying" },
  { name: "Node.js", category: "Backend & Data", projects: ["sandbox-agent", "insightai"], note: "Frontend build tooling and runtime environments" },

  { name: "React", category: "Frontend & Infra", projects: ["sandbox-agent", "insightai"], note: "Live agent timelines and RAG evaluation dashboards" },
  { name: "Docker", category: "Frontend & Infra", projects: ["sandbox-agent", "insightai"], note: "Hardened ephemeral sandboxes and multi-container deployments" },
  { name: "Podman", category: "Frontend & Infra", projects: ["sandbox-agent"], note: "Rootless container testing and isolation workflows" },
  { name: "Git", category: "Frontend & Infra", projects: ["sandbox-agent", "insightai", "mars-rover"], note: "Version control and GitHub Actions CI workflows" },
];
