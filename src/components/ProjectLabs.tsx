import { useEffect, useState } from "react";
import {
  Activity,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  ExternalLink,
  Eye,
  FileBarChart2,
  Github,
  Layers,
  Play,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  StepForward,
  XCircle,
} from "lucide-react";
import { FocusArea, PROJECTS, ProjectItem } from "../data/portfolioData";

interface ProjectLabsProps {
  focus: FocusArea;
  highlightedProjectId: ProjectItem["id"] | null;
}

/* -------------------------------------------------------------------------- */
/* 1. SandboxAgent Interactive Self-Correction Simulator                      */
/* -------------------------------------------------------------------------- */

const SANDBOX_STEPS = [
  {
    node: "planner",
    label: "1. Planner",
    status: "ok",
    summary: "Decomposes task into edge-case contract & pytest specification within budget.",
    log: `[planner] Task: parse_intervals(raw) -> merged sorted tuples\n[planner] Budget allocated: TOKEN_BUDGET | COST_BUDGET_USD`,
  },
  {
    node: "coder",
    label: "2. Coder",
    status: "ok",
    summary: "Emits solution.py + test_solution.py; passes advisory AST pre-check.",
    log: `[coder] Generated solution.py + test_solution.py\n[ast-guard] No banned calls flagged`,
  },
  {
    node: "executor",
    label: "3. Docker Sandbox",
    status: "fail",
    summary: "Executes via docker-py in hardened container; catches boundary overlap bug.",
    log: `$ docker run --network=none --read-only\n  --cap-drop=ALL --pids-limit=64 --memory=256m\nFAILED test_touching_intervals: [(1, 3), (3, 5)] != [(1, 5)]`,
  },
  {
    node: "critic",
    label: "4. Critic + Loop Detector",
    status: "warn",
    summary: "Normalizes error signature to guard against repeated loops and isolates boundary fix.",
    log: `[critic] normalize_error_signature -> count=1, loop_detected=false\n[critic] Fix: use <= instead of < for touching interval bounds`,
  },
  {
    node: "finalizer",
    label: "5. Finalizer",
    status: "ok",
    summary: "Re-runs patched code in fresh container; all tests pass and state finalizes.",
    log: `[executor] All assertions passed (exit_code=0)\n[finalizer] Eval baseline: 100.0% pass@final on 32-task suite`,
  },
];

function SandboxAgentLab() {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= SANDBOX_STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, SANDBOX_STEPS.length - 1));
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx]);

  const current = SANDBOX_STEPS[stepIdx];

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Bot className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Self-Correction Workflow Demo</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= SANDBOX_STEPS.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause workflow simulation" : "Auto-run workflow simulation"}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>
                {playing ? "Pause" : stepIdx >= SANDBOX_STEPS.length - 1 ? "Replay" : "Auto-Run"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((i) => (i + 1) % SANDBOX_STEPS.length);
              }}
              aria-label="Advance to next workflow node"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <StepForward className="h-3 w-3" aria-hidden="true" />
              <span>Step</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              aria-label="Reset workflow simulation"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Responsive node buttons: 2 cols on narrow mobile, 5 cols on sm+ */}
        <div
          className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-5"
          role="group"
          aria-label="SandboxAgent LangGraph nodes"
        >
          {SANDBOX_STEPS.map((s, idx) => {
            const active = idx === stepIdx;
            const visited = idx < stepIdx;
            return (
              <button
                key={s.node}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(idx);
                }}
                className={`min-w-0 rounded-lg border px-2 py-2 text-left transition ${
                  active
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200"
                    : visited
                      ? "border-emerald-500/30 bg-white text-slate-700 dark:border-emerald-500/20 dark:bg-zinc-900 dark:text-zinc-300"
                      : "border-slate-200 bg-white text-slate-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400"
                }`}
              >
                <div className="truncate font-mono text-[10px] font-bold uppercase">
                  {s.node}
                </div>
                <div className="mt-1 flex items-center gap-1 text-[10px]">
                  {s.status === "fail" ? (
                    <XCircle className="h-3 w-3 shrink-0 text-rose-500" aria-hidden="true" />
                  ) : s.status === "warn" ? (
                    <Activity className="h-3 w-3 shrink-0 text-amber-500" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-500" aria-hidden="true" />
                  )}
                  <span className="truncate">
                    {s.status === "fail" ? "Caught" : s.status === "warn" ? "Analyzed" : "Pass"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 min-w-0 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-zinc-100">
            <span>{current.label}</span>
            <span className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
              Node {stepIdx + 1} / {SANDBOX_STEPS.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-zinc-300">{current.summary}</p>
          <pre className="mt-2.5 w-full max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
            {current.log}
          </pre>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-1">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-slate-600 dark:text-zinc-400">
          <Shield className="h-3 w-3 text-emerald-500" aria-hidden="true" />
          Docker flags:
        </span>
        {["network_mode=none", "read_only=True", "cap_drop=ALL", "pids_limit=64"].map((flag) => (
          <span
            key={flag}
            className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {flag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. InsightAI Interactive 5-Node Grounded RAG Explorer                      */
/* -------------------------------------------------------------------------- */

const INSIGHT_NODES = [
  {
    id: "research_planner",
    title: "Planner",
    detail:
      "Classifies single-PDF Q&A vs. multi-paper comparison intent and allocates retrieval top-K context.",
  },
  {
    id: "retrieval_agent",
    title: "Hybrid Retrieval",
    detail:
      "Combines 384-dim Sentence Transformer embeddings (all-MiniLM-L6-v2) in pgvector with keyword ranking.",
  },
  {
    id: "analysis_agent",
    title: "Analysis",
    detail:
      "Separates Directly Stated Facts from Cross-Source Inferences while neutralizing prompt-injection text.",
  },
  {
    id: "verification_agent",
    title: "Citation Verifier",
    detail:
      "Checks claims against PDF page numbers and triggers an insufficient-evidence gate if unsupported.",
  },
  {
    id: "response_agent",
    title: "Response",
    detail:
      "Returns grounded answers with clickable page citations and traces logged for evaluation.",
  },
];

const EVAL_DIMENSIONS = [
  { name: "Precision@K & Recall@K", desc: "Measures relevant chunk retrieval across hybrid vs. semantic runs" },
  { name: "Mean Reciprocal Rank (MRR)", desc: "Tracks ranking position of the first supporting PDF passage" },
  { name: "Citation & Grounding Checks", desc: "Validates page-level citations and flags unsupported claims" },
];

function InsightAILab() {
  const [activeNode, setActiveNode] = useState(0);

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            <Database className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>5-Node LangGraph RAG Pipeline</span>
          </div>
          <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
            pgvector + PyMuPDF
          </span>
        </div>

        <div
          className="mt-3 flex flex-wrap gap-1.5"
          role="group"
          aria-label="InsightAI LangGraph pipeline nodes"
        >
          {INSIGHT_NODES.map((n, idx) => (
            <button
              key={n.id}
              type="button"
              aria-pressed={activeNode === idx}
              onClick={() => setActiveNode(idx)}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition ${
                activeNode === idx
                  ? "border-cyan-500 bg-cyan-500/15 text-cyan-800 dark:text-cyan-200"
                  : "border-slate-200 bg-white text-slate-700 hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }`}
            >
              {idx + 1}. {n.title}
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-zinc-100">
            <span className="font-mono">{INSIGHT_NODES[activeNode].id}</span>
            <span className="font-mono text-[10px] text-cyan-700 dark:text-cyan-400">
              Prompt-Injection Defense
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
            {INSIGHT_NODES[activeNode].detail}
          </p>
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="font-mono text-[11px] font-semibold text-slate-800 dark:text-zinc-200">
            Tracked Evaluation Metrics (In-App Dashboard)
          </div>
          <ul className="mt-2 space-y-2">
            {EVAL_DIMENSIONS.map((d) => (
              <li key={d.name} className="text-xs">
                <span className="font-semibold text-slate-900 dark:text-zinc-100">{d.name}: </span>
                <span className="text-slate-600 dark:text-zinc-400">{d.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Mars Rover Interactive Split Comparison & IoU Benchmark Lab             */
/* -------------------------------------------------------------------------- */

const MARS_SPLITS = {
  test_min3: {
    label: "test_min3 (322 images · 3+ Experts)",
    miou: "0.816",
    baseline: "0.128",
    acc: "97.2%",
    classes: [
      { name: "Soil", iou: 0.963, color: "bg-slate-400" },
      { name: "Bedrock", iou: 0.936, color: "bg-sky-400" },
      { name: "Sand (Hazard)", iou: 0.924, color: "bg-amber-400" },
      { name: "Big Rock (Rare)", iou: 0.441, color: "bg-rose-400" },
    ],
  },
  test_min1: {
    label: "test_min1 (322 images · 1+ Expert)",
    miou: "0.650",
    baseline: "0.115",
    acc: "91.2%",
    classes: [
      { name: "Soil", iou: 0.895, color: "bg-slate-400" },
      { name: "Bedrock", iou: 0.792, color: "bg-sky-400" },
      { name: "Sand (Hazard)", iou: 0.822, color: "bg-amber-400" },
      { name: "Big Rock (Rare)", iou: 0.092, color: "bg-rose-400" },
    ],
  },
} as const;

function MarsRoverLab() {
  const [splitPos, setSplitPos] = useState(55);
  const [splitKey, setSplitKey] = useState<keyof typeof MARS_SPLITS>("test_min3");
  const currentSplit = MARS_SPLITS[splitKey];

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
            <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Curiosity NavCam Sand-Hazard Mask</span>
          </div>
          <div className="flex items-center gap-1" role="group" aria-label="Mask split presets">
            {[
              { label: "Raw", val: 0 },
              { label: "50/50", val: 50 },
              { label: "Mask", val: 100 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                aria-pressed={Math.abs(splitPos - preset.val) < 6}
                onClick={() => setSplitPos(preset.val)}
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                  Math.abs(splitPos - preset.val) < 6
                    ? "bg-amber-500 text-zinc-950"
                    : "border border-slate-200 bg-white text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-300 bg-zinc-950 select-none dark:border-zinc-700">
          <img
            src="/assets/mars-raw.jpg"
            alt="NASA Curiosity NavCam raw grayscale Mars terrain"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
          >
            <img
              src="/assets/mars-overlay.jpg"
              alt="DeepLabV3+ hazardous soft sand segmentation overlay in amber"
              className="h-full w-full object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.9)]"
            style={{ left: `${splitPos}%` }}
          >
            <div className="absolute top-1/2 -left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-amber-400 text-zinc-950 shadow">
              <SlidersHorizontal className="h-3 w-3" />
            </div>
          </div>

          <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-amber-300 backdrop-blur-xs">
            Sand Mask
          </span>
          <span className="pointer-events-none absolute right-2 bottom-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-xs">
            Raw NavCam
          </span>
        </div>

        <div className="mt-2 flex items-center gap-3">
          <label htmlFor="mars-split-slider" className="sr-only">
            Adjust comparison between sand segmentation mask and raw NavCam image
          </label>
          <input
            id="mars-split-slider"
            type="range"
            min={0}
            max={100}
            value={splitPos}
            onChange={(e) => setSplitPos(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-amber-500"
          />
          <span className="w-10 shrink-0 text-right font-mono text-[11px] text-slate-600 dark:text-zinc-400">
            {splitPos}%
          </span>
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-zinc-200">
              {currentSplit.label}
            </span>
            <div className="flex gap-1" role="group" aria-label="Select AI4Mars evaluation split">
              {(["test_min3", "test_min1"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={splitKey === k}
                  onClick={() => setSplitKey(k)}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                    splitKey === k
                      ? "bg-amber-500 text-zinc-950"
                      : "bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-slate-600 dark:text-zinc-400">
            <span>
              mIoU: <strong className="text-amber-700 dark:text-amber-400">{currentSplit.miou}</strong>{" "}
              (baseline {currentSplit.baseline})
            </span>
            <span>
              Pixel Acc: <strong className="text-slate-900 dark:text-zinc-100">{currentSplit.acc}</strong>
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
            {currentSplit.classes.map((c) => (
              <div key={c.name}>
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-slate-700 dark:text-zinc-300">{c.name}</span>
                  <span className="font-semibold text-slate-900 dark:text-zinc-100">
                    {c.iou.toFixed(3)}
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
                  <div
                    className={`h-full rounded-full ${c.color} transition-all duration-500`}
                    style={{ width: `${Math.round(c.iou * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main ProjectLabs Section                                                   */
/* -------------------------------------------------------------------------- */

export function ProjectLabs({ focus, highlightedProjectId }: ProjectLabsProps) {
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});

  const visibleProjects = PROJECTS.filter(
    (p) => focus === "all" || p.category.includes(focus),
  );

  const badgeColors: Record<ProjectItem["accentColor"], string> = {
    emerald:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
    cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300",
    amber: "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  };

  const toggleDetails = (id: string) => {
    setExpandedDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-slate-200/80 py-14 sm:py-18 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Selected Projects</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Shipped Systems &amp; Benchmarks
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-zinc-400">
            Interactive demos alongside verified evaluation baselines. Expand implementation details
            for architecture and testing notes.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {visibleProjects.map((project) => {
            const isHighlighted = highlightedProjectId === project.id;
            const isExpanded = !!expandedDetails[project.id];

            return (
              <article
                id={`project-${project.id}`}
                key={project.id}
                className={`min-w-0 rounded-3xl border bg-white p-4 shadow-sm transition-all sm:p-7 dark:bg-zinc-900/75 ${
                  isHighlighted
                    ? "border-cyan-500 ring-2 ring-cyan-500/30"
                    : "border-slate-200 dark:border-zinc-800"
                }`}
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                  {/* Details Column */}
                  <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                          badgeColors[project.accentColor]
                        }`}
                      >
                        {project.badge}
                      </span>

                      <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-500 dark:text-zinc-400">
                        {project.subtitle}
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                        {project.summary}
                      </p>

                      {/* Contextualized Metrics */}
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                          >
                            <div className="font-display text-xl font-bold text-slate-950 dark:text-white">
                              {m.value}
                            </div>
                            <div className="text-xs font-semibold text-slate-700 dark:text-zinc-200">
                              {m.label}
                            </div>
                            <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-zinc-400">
                              {m.context}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Benchmark methodology & source link */}
                      <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3 text-xs text-slate-600 dark:border-zinc-800/80 dark:bg-zinc-950/40 dark:text-zinc-400">
                        <p className="leading-relaxed">{project.benchmarkNote}</p>
                        <a
                          href={project.benchmarkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-700 hover:underline dark:text-cyan-400"
                        >
                          <FileBarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{project.benchmarkLabel}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>

                      {/* Collapsible Implementation Details */}
                      <div className="mt-4">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={`details-${project.id}`}
                          onClick={() => toggleDetails(project.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {isExpanded ? "Hide implementation details" : "Show implementation details"}
                          </span>
                        </button>

                        {isExpanded && (
                          <ul
                            id={`details-${project.id}`}
                            className="mt-3 space-y-2 text-sm text-slate-600 dark:text-zinc-300"
                          >
                            {project.bullets.map((b, i) => (
                              <li key={i} className="flex gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500"
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Stack + Links */}
                    <div className="mt-5 border-t border-slate-200 pt-4 dark:border-zinc-800">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {project.liveUrl && project.liveLabel && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.liveLabel} in a new tab`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300"
                          >
                            <span>{project.liveLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${project.title} source repository on GitHub in a new tab`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-500/50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub repository</span>
                          <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Lab Column */}
                  <div className="min-w-0 lg:col-span-6">
                    {project.id === "sandbox-agent" && <SandboxAgentLab />}
                    {project.id === "insightai" && <InsightAILab />}
                    {project.id === "mars-rover" && <MarsRoverLab />}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
