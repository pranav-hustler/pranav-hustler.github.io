import { useEffect, useState } from "react";
import {
  Activity,
  Bot,
  CheckCircle2,
  Database,
  ExternalLink,
  Eye,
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
    summary: "Decomposes coding prompt into edge-case contract & pytest specification.",
    log: `[planner] Task: parse_intervals(raw) -> merged sorted tuples\n[planner] Budget allocated: 8,000 tokens | $0.05 cap`,
  },
  {
    node: "coder",
    label: "2. Coder",
    status: "ok",
    summary: "Emits implementation + pytest suite; passes AST static guardrail check.",
    log: `[coder] Generated solution.py (38 lines) + test_solution.py (6 assertions)\n[ast-guard] No banned syscalls detected`,
  },
  {
    node: "executor",
    label: "3. Docker Sandbox",
    status: "fail",
    summary: "Runs inside ephemeral hardened container; catches boundary overlap bug.",
    log: `$ docker run --network=none --read-only --cap-drop=ALL --pids-limit=64 --memory=256m\nFAILED test_adjacent_touching_intervals: AssertionError: [(1, 3), (3, 5)] != [(1, 5)]`,
  },
  {
    node: "critic",
    label: "4. Critic + Loop Detector",
    status: "warn",
    summary: "Normalizes error signature, verifies no infinite loop, isolates off-by-one condition.",
    log: `[critic] Signature hash: err_boundary_strict_gt (count=1, loop_detected=false)\n[critic] Fix hint: use <= instead of < when comparing next_start and cur_end`,
  },
  {
    node: "finalizer",
    label: "5. Self-Corrected Pass",
    status: "ok",
    summary: "Re-runs patched code in fresh container; all tests pass and metrics finalize.",
    log: `[executor] 6 passed in 0.14s (exit_code=0)\n[finalizer] Suite status: 32/32 tasks passed (100% vs 71.9% single-shot)`,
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
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Bot className="h-4 w-4" />
            <span>Interactive Self-Correction Simulator</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= SANDBOX_STEPS.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950"
            >
              <Play className="h-3 w-3" />
              <span>{playing ? "Pause" : stepIdx >= SANDBOX_STEPS.length - 1 ? "Replay" : "Auto-Run"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((i) => (i + 1) % SANDBOX_STEPS.length);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:border-emerald-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <StepForward className="h-3 w-3" />
              <span>Step</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              aria-label="Reset simulation"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1 text-slate-600 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Clickable 5-node pipeline */}
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {SANDBOX_STEPS.map((s, idx) => {
            const active = idx === stepIdx;
            const visited = idx < stepIdx;
            return (
              <button
                key={s.node}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(idx);
                }}
                className={`rounded-lg border px-2 py-2 text-left transition ${
                  active
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200"
                    : visited
                      ? "border-emerald-500/30 bg-white text-slate-700 dark:border-emerald-500/20 dark:bg-zinc-900 dark:text-zinc-300"
                      : "border-slate-200 bg-white text-slate-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-500"
                }`}
              >
                <div className="font-mono text-[10px] font-bold uppercase truncate">
                  {s.node}
                </div>
                <div className="mt-1 flex items-center gap-1 text-[10px]">
                  {s.status === "fail" ? (
                    <XCircle className="h-3 w-3 text-rose-500" />
                  ) : s.status === "warn" ? (
                    <Activity className="h-3 w-3 text-amber-500" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                  )}
                  <span className="truncate">
                    {s.status === "fail" ? "Caught" : s.status === "warn" ? "Analyzed" : "Pass"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active step detail + terminal output */}
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-zinc-100">
            <span>{current.label}</span>
            <span className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
              Node {stepIdx + 1} / {SANDBOX_STEPS.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-zinc-300">{current.summary}</p>
          <pre className="mt-2.5 overflow-x-auto rounded-lg bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
            {current.log}
          </pre>
        </div>
      </div>

      {/* Container isolation flags */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-1">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-slate-500 dark:text-zinc-400">
          <Shield className="h-3 w-3 text-emerald-500" />
          Sandbox Isolation:
        </span>
        {["no-network", "read-only fs", "CPU/PID limits", "dropped caps"].map((flag) => (
          <span
            key={flag}
            className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
          >
            {flag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. InsightAI Interactive 5-Node RAG + Evaluation Explorer                  */
/* -------------------------------------------------------------------------- */

const INSIGHT_NODES = [
  {
    id: "planner",
    title: "Planner",
    detail: "Classifies query intent (single-doc Q&A vs. multi-paper comparison) and sets retrieval top-K budget.",
  },
  {
    id: "retrieval",
    title: "Hybrid Search",
    detail: "Combines 384-dim pgvector cosine similarity with PostgreSQL keyword ranking across multi-PDF chunks.",
  },
  {
    id: "analysis",
    title: "Analysis",
    detail: "Separates directly stated facts from cross-source inferences while neutralizing prompt-injection payloads.",
  },
  {
    id: "verifier",
    title: "Citation Verifier",
    detail: "Cross-checks every claim against source PDF page numbers; triggers insufficient-evidence gate when unsupported.",
  },
  {
    id: "response",
    title: "Response",
    detail: "Streams grounded answer with verifiable clickable page-level citations and retrieval telemetry.",
  },
];

const RAG_MODES = {
  hybrid: {
    label: "Hybrid (pgvector + Keyword)",
    precision: 91,
    recall: 88,
    mrr: 93,
    note: "Best balance of semantic recall and exact technical term matching.",
  },
  vector: {
    label: "Semantic Vector Only",
    precision: 82,
    recall: 84,
    mrr: 85,
    note: "Strong paraphrased matches, occasionally misses exact acronyms or metric IDs.",
  },
  keyword: {
    label: "Keyword Search Only",
    precision: 74,
    recall: 65,
    mrr: 76,
    note: "Exact token matching, struggles when papers use differing terminology.",
  },
} as const;

function InsightAILab() {
  const [activeNode, setActiveNode] = useState(0);
  const [ragMode, setRagMode] = useState<keyof typeof RAG_MODES>("hybrid");
  const mode = RAG_MODES[ragMode];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            <Database className="h-4 w-4" />
            <span>5-Node LangGraph &amp; RAG Eval Inspector</span>
          </div>
          <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
            18 Tests · CI
          </span>
        </div>

        {/* Clickable nodes */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {INSIGHT_NODES.map((n, idx) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setActiveNode(idx)}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition ${
                activeNode === idx
                  ? "border-cyan-500 bg-cyan-500/15 text-cyan-800 dark:text-cyan-200"
                  : "border-slate-200 bg-white text-slate-600 hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {idx + 1}. {n.title}
            </button>
          ))}
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-zinc-100">
            <span>Node: {INSIGHT_NODES[activeNode].title}</span>
            <span className="font-mono text-[10px] text-cyan-600 dark:text-cyan-400">
              Prompt-Injection Guard Active
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
            {INSIGHT_NODES[activeNode].detail}
          </p>
        </div>

        {/* Interactive RAG Eval Comparison */}
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold text-slate-700 dark:text-zinc-200">
              RAG Evaluation Dashboard Simulator
            </span>
            <div className="flex gap-1">
              {(["hybrid", "vector", "keyword"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRagMode(k)}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold capitalize transition ${
                    ragMode === k
                      ? "bg-cyan-600 text-white dark:bg-cyan-400 dark:text-zinc-950"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 space-y-2">
            {[
              { label: "Precision@K", val: mode.precision },
              { label: "Recall@K", val: mode.recall },
              { label: "MRR", val: mode.mrr },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-slate-600 dark:text-zinc-400">{bar.label}</span>
                  <span className="font-semibold text-slate-900 dark:text-zinc-100">
                    {(bar.val / 100).toFixed(2)}
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-cyan-500 transition-all duration-500"
                    style={{ width: `${bar.val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
            {mode.label}: {mode.note}
          </p>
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
    label: "test_min3 (Unanimous 3+ Experts)",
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
    label: "test_min1 (1+ Expert Labels)",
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
    <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
            <Eye className="h-4 w-4" />
            <span>Interactive NavCam Sand-Hazard Inspector</span>
          </div>
          <div className="flex items-center gap-1">
            {[
              { label: "Raw", val: 0 },
              { label: "50/50", val: 50 },
              { label: "Mask", val: 100 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSplitPos(preset.val)}
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                  Math.abs(splitPos - preset.val) < 6
                    ? "bg-amber-500 text-zinc-950"
                    : "border border-slate-200 bg-white text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Before / After visual split */}
        <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-300 bg-zinc-950 select-none dark:border-zinc-700">
          <img
            src="/assets/mars-raw.jpg"
            alt="NASA Curiosity NavCam raw Mars terrain"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
          >
            <img
              src="/assets/mars-overlay.jpg"
              alt="DeepLabV3+ hazardous soft sand segmentation overlay"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Divider line */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.9)]"
            style={{ left: `${splitPos}%` }}
          >
            <div className="absolute top-1/2 -left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-amber-400 text-zinc-950 shadow">
              <SlidersHorizontal className="h-3 w-3" />
            </div>
          </div>

          <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-amber-300 backdrop-blur-xs">
            DeepLabV3+ Sand Mask
          </span>
          <span className="pointer-events-none absolute right-2 bottom-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-xs">
            Raw NavCam
          </span>
        </div>

        <div className="mt-2 flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={100}
            value={splitPos}
            aria-label="Comparison slider between DeepLabV3+ sand mask and raw Curiosity NavCam"
            onChange={(e) => setSplitPos(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer accent-amber-500"
          />
          <span className="w-10 text-right font-mono text-[11px] text-slate-600 dark:text-zinc-400">
            {splitPos}%
          </span>
        </div>

        {/* Per-class IoU chart */}
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-zinc-200">
              {currentSplit.label}
            </span>
            <div className="flex gap-1">
              {(["test_min3", "test_min1"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSplitKey(k)}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                    splitKey === k
                      ? "bg-amber-500 text-zinc-950"
                      : "bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-center gap-4 font-mono text-[11px] text-slate-600 dark:text-zinc-400">
            <span>
              mIoU: <strong className="text-amber-600 dark:text-amber-400">{currentSplit.miou}</strong>{" "}
              (baseline {currentSplit.baseline})
            </span>
            <span>
              Pixel Acc: <strong className="text-slate-900 dark:text-zinc-100">{currentSplit.acc}</strong>
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2">
            {currentSplit.classes.map((c) => (
              <div key={c.name}>
                <div className="flex justify-between font-mono text-[10px]">
                  <span className="text-slate-600 dark:text-zinc-400">{c.name}</span>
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
  const visibleProjects = PROJECTS.filter(
    (p) => focus === "all" || p.category.includes(focus),
  );

  const badgeColors: Record<ProjectItem["accentColor"], string> = {
    emerald:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    cyan: "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    amber: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  };

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              <Layers className="h-3.5 w-3.5" />
              <span>Interactive Engineering Labs</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Shipped Systems &amp; Benchmarks
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-zinc-400">
            Every project below pairs production architecture with an interactive sandbox so you
            can inspect agent workflows, RAG metrics, and terrain masks directly.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {visibleProjects.map((project) => {
            const isHighlighted = highlightedProjectId === project.id;
            return (
              <article
                id={`project-${project.id}`}
                key={project.id}
                className={`rounded-3xl border bg-white p-6 shadow-sm transition-all sm:p-8 dark:bg-zinc-900/75 ${
                  isHighlighted
                    ? "border-cyan-500 ring-2 ring-cyan-500/30"
                    : "border-slate-200 dark:border-zinc-800"
                }`}
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Details Column */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                          badgeColors[project.accentColor]
                        }`}
                      >
                        {project.badge}
                      </span>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-500 dark:text-zinc-400">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                        {project.summary}
                      </p>

                      {/* Key Metrics Grid */}
                      <div className="mt-5 grid grid-cols-3 gap-3">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                          >
                            <div className="font-display text-lg font-bold text-slate-950 dark:text-white">
                              {m.value}
                            </div>
                            <div className="text-[11px] font-medium text-slate-600 dark:text-zinc-300">
                              {m.label}
                            </div>
                            {m.note && (
                              <div className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                                {m.note}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Technical bullets */}
                      <ul className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-zinc-300">
                        {project.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stack + Links */}
                    <div className="mt-6 border-t border-slate-200 pt-5 dark:border-zinc-800">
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

                      <div className="mt-4 flex flex-wrap gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300"
                          >
                            <span>Open Live Deployment</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-500/50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                          <ExternalLink className="h-3 w-3 opacity-60" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Lab Column */}
                  <div className="lg:col-span-6">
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
