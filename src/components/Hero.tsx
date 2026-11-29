import { useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FocusArea, HERO_METRICS, PROFILE } from "../data/portfolioData";

interface HeroProps {
  focus: FocusArea;
  onChangeFocus: (focus: FocusArea) => void;
  onCopy: (text: string, label: string) => void;
  onOpenResume: () => void;
}

const FOCUS_PILLS: { id: FocusArea; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "agents", label: "AI Agents & RAG" },
  { id: "vision", label: "Computer Vision" },
  { id: "fullstack", label: "Full-Stack & Docker" },
];

type ConsoleTab = "deployments" | "profile" | "highlights";

export function Hero({ focus, onChangeFocus, onCopy, onOpenResume }: HeroProps) {
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>("deployments");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (value: string, label: string) => {
    onCopy(value, label);
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20">
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl animate-pulse-slow dark:bg-cyan-400/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-0 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-400/8"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left narrative column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
              Pranav Gonuguntla
            </h1>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-cyan-700 sm:text-sm dark:text-cyan-400">
              {PROFILE.roleTitle}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-300">
              {PROFILE.objective}
            </p>

            {/* Interactive Focus Filter */}
            <div className="mt-6">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                <span>Filter portfolio labs by domain:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {FOCUS_PILLS.map((pill) => {
                  const active = focus === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => onChangeFocus(pill.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-slate-950 text-white shadow-sm dark:bg-cyan-400 dark:text-zinc-950"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-cyan-400/50"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-500 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300"
              >
                <span>Explore Interactive Labs</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
                >
                  <Linkedin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              )}

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <FileText className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Resume View</span>
              </button>
            </div>

            {/* Direct contact copy chips */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "Email")}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-1.5 font-mono text-slate-700 transition hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>{PROFILE.email}</span>
                {copiedField === "Email" ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3 opacity-60" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, "Phone")}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-1.5 font-mono text-slate-700 transition hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
              >
                <Phone className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>{PROFILE.phone}</span>
                {copiedField === "Phone" ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3 opacity-60" />
                )}
              </button>
            </div>
          </div>

          {/* Right interactive engineering telemetry card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/40">
              {/* Terminal top bar */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                    <Terminal className="h-3 w-3" />
                    pranav.manifest.json
                  </span>
                </div>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  LIVE
                </span>
              </div>

              {/* Console tabs */}
              <div className="flex border-b border-slate-200 bg-slate-50/50 px-2 pt-2 dark:border-zinc-800 dark:bg-zinc-950/40">
                {(
                  [
                    { id: "deployments", label: "Live Services" },
                    { id: "profile", label: "Academic" },
                    { id: "highlights", label: "Core Stack" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setConsoleTab(t.id)}
                    className={`rounded-t-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                      consoleTab === t.id
                        ? "border-x border-t border-slate-200 bg-white text-cyan-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-cyan-400"
                        : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Console body */}
              <div className="p-4 font-mono text-xs leading-relaxed">
                {consoleTab === "deployments" && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          SandboxAgent UI
                        </span>
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-600 dark:text-emerald-400">
                          Railway · Active
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">
                        LangGraph 5-node coding agent + SSE live timeline
                      </p>
                      <a
                        href="https://frontend-production-86e2d78b.up.railway.app"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] text-cyan-600 hover:underline dark:text-cyan-400"
                      >
                        <span>frontend-production-86e2d78b.up.railway.app</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          InsightAI RAG Platform
                        </span>
                        <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] text-cyan-700 dark:text-cyan-400">
                          Railway · Active
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">
                        pgvector hybrid search + citation verification + evals
                      </p>
                      <a
                        href="https://frontend-production-f157fdfc.up.railway.app"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] text-cyan-600 hover:underline dark:text-cyan-400"
                      >
                        <span>frontend-production-f157fdfc.up.railway.app</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          AI4Mars Terrain Vision
                        </span>
                        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-700 dark:text-amber-400">
                          0.816 mIoU
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-zinc-400">
                        DeepLabV3+ (ResNet-50) + Gradio hazard overlay
                      </p>
                      <a
                        href="https://github.com/pranav-hustler/mars-rover-terrain-segmentation"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] text-cyan-600 hover:underline dark:text-cyan-400"
                      >
                        <span>github.com/pranav-hustler/mars-rover...</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}

                {consoleTab === "profile" && (
                  <pre className="overflow-x-auto rounded-xl bg-slate-50 p-3 text-[11px] text-slate-700 dark:bg-zinc-950/70 dark:text-zinc-300">
{`{
  "student": "Pranav Gonuguntla",
  "university": "SRM Institute of Science & Tech",
  "degree": "BTech in Computer Science",
  "gpa": "9.47 / 10.0",
  "timeline": "Aug 2024 - Present",
  "school_12th_cbse": "85.2%",
  "school_10th_icse": "96.8%"
}`}
                  </pre>
                )}

                {consoleTab === "highlights" && (
                  <pre className="overflow-x-auto rounded-xl bg-slate-50 p-3 text-[11px] text-slate-700 dark:bg-zinc-950/70 dark:text-zinc-300">
{`{
  "languages": ["Python", "TypeScript", "C++", "Java", "SQL"],
  "ai_and_vision": ["LangGraph", "PyTorch", "OpenCV", "pgvector"],
  "backend": ["FastAPI", "PostgreSQL", "MS SQL Server", "Node.js"],
  "frontend_infra": ["React", "Docker", "Podman", "GitHub Actions"]
}`}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* KPI Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {HERO_METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xs transition hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-700 dark:text-zinc-200">
                {m.label}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                {m.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
