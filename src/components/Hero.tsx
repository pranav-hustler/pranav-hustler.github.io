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
    <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-16 sm:pb-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-96 w-full max-w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl animate-pulse-slow dark:bg-cyan-400/10"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left narrative column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">{PROFILE.availability}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
              {PROFILE.name}
            </h1>
            <p className="mt-3 font-mono text-xs uppercase tracking-wider text-cyan-700 sm:text-sm dark:text-cyan-400">
              {PROFILE.roleTitle}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-zinc-300">
              {PROFILE.heroSummary}
            </p>

            {/* Interactive Focus Filter */}
            <div className="mt-6">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                <span>Filter project labs:</span>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
                {FOCUS_PILLS.map((pill) => {
                  const active = focus === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      aria-pressed={active}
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
            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-500 sm:px-5 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                aria-haspopup="dialog"
                aria-label="Open formatted résumé preview and PDF print dialog"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <FileText className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span>View Résumé</span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open GitHub profile (pranav-hustler) in a new tab"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open LinkedIn profile in a new tab"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <Linkedin className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>

            {/* Direct contact copy chips */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "Email")}
                aria-label={`Copy email address ${PROFILE.email}`}
                className="inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-1.5 font-mono text-slate-700 transition hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
                {copiedField === "Email" ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, "Phone")}
                aria-label={`Copy phone number ${PROFILE.phone}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-1.5 font-mono text-slate-700 transition hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
                {copiedField === "Phone" ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Right interactive engineering telemetry card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/40">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500/80" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500/80" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500/80" aria-hidden="true" />
                  <span className="ml-1.5 flex items-center gap-1.5 truncate font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                    <Terminal className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate font-medium">
                      {consoleTab === "deployments" && "live_demos.service"}
                      {consoleTab === "profile" && "academic_record.edu"}
                      {consoleTab === "highlights" && "core_stack.env"}
                    </span>
                  </span>
                </div>
                <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                  VERIFIED
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Portfolio manifest views"
                className="flex border-b border-slate-200 bg-slate-50/50 px-2 pt-2 dark:border-zinc-800 dark:bg-zinc-950/40"
              >
                {(
                  [
                    { id: "deployments", label: "Live Demos" },
                    { id: "profile", label: "Academic" },
                    { id: "highlights", label: "Core Stack" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={consoleTab === t.id}
                    onClick={() => setConsoleTab(t.id)}
                    className={`rounded-t-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                      consoleTab === t.id
                        ? "border-x border-t border-slate-200 bg-white text-cyan-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-cyan-400"
                        : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="p-4 font-mono text-xs leading-relaxed">
                {consoleTab === "deployments" && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          SandboxAgent
                        </span>
                        <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-700 dark:text-emerald-400">
                          100% (32 tasks)
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">
                        LangGraph 5-node coding agent + SSE timeline
                      </p>
                      <a
                        href="https://frontend-production-86e2d78b.up.railway.app"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open SandboxAgent live demo on Railway in a new tab"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-700 hover:underline dark:text-cyan-400"
                      >
                        <span>SandboxAgent live demo</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          InsightAI
                        </span>
                        <span className="shrink-0 rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] text-cyan-700 dark:text-cyan-400">
                          pgvector RAG
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">
                        Hybrid PDF search + verified page citations
                      </p>
                      <a
                        href="https://frontend-production-f157fdfc.up.railway.app"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open InsightAI live demo on Railway in a new tab"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-700 hover:underline dark:text-cyan-400"
                      >
                        <span>InsightAI live demo</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          AI4Mars Terrain Vision
                        </span>
                        <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-700 dark:text-amber-400">
                          0.816 mIoU
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">
                        DeepLabV3+ (ResNet-50) sand-hazard mask
                      </p>
                      <a
                        href="https://github.com/pranav-hustler/mars-rover-terrain-segmentation"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open Mars Rover Terrain Segmentation repository and metrics on GitHub in a new tab"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-700 hover:underline dark:text-cyan-400"
                      >
                        <span>AI4Mars repository &amp; metrics</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {consoleTab === "profile" && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          SRM Institute of Science &amp; Tech
                        </span>
                        <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                          GPA: 9.47 / 10
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">
                        B.Tech in Computer Science &amp; Engineering
                      </p>
                      <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                        <span>Aug 2024 – Present</span>
                        <span className="font-medium text-cyan-700 dark:text-cyan-400">Current</span>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          Maharishi Int. Residential School
                        </span>
                        <span className="shrink-0 rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                          85.2%
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">
                        Central Board of Secondary Education (CBSE XII)
                      </p>
                      <div className="mt-1.5 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                        June 2022 – May 2024
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          Vasishta School
                        </span>
                        <span className="shrink-0 rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-400">
                          96.8%
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-zinc-400">
                        Indian Certificate of Secondary Education (ICSE X)
                      </p>
                      <div className="mt-1.5 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                        June 2021 – May 2022 · High Distinction
                      </div>
                    </div>
                  </div>
                )}

                {consoleTab === "highlights" && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                        <span>Languages</span>
                        <span className="text-cyan-700 dark:text-cyan-400">Core</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {["Python", "TypeScript", "C++", "Java", "SQL", "JavaScript"].map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                        <span>AI &amp; Computer Vision</span>
                        <span className="text-emerald-700 dark:text-emerald-400">Specialization</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {["LangGraph", "PyTorch", "pgvector", "OpenCV", "DeepLabV3+", "RAG Evals"].map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-800 dark:text-emerald-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                        <span>Backend &amp; Infra</span>
                        <span className="text-cyan-700 dark:text-cyan-400">Production</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {["FastAPI", "Docker", "PostgreSQL", "React", "Podman", "GitHub Actions CI"].map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Headline Evidence Metrics */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {HERO_METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-3.5 shadow-xs transition hover:border-cyan-500/40 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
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
