import { useState } from "react";
import { ArrowUpRight, Cpu } from "lucide-react";
import { PROJECTS, ProjectItem, TECHNOLOGIES, TechItem } from "../data/portfolioData";

interface TechMatrixProps {
  onJumpToProject: (id: ProjectItem["id"]) => void;
}

const CATEGORIES: ("All" | TechItem["category"])[] = [
  "All",
  "Languages",
  "AI & Vision",
  "Backend & Data",
  "Frontend & Infra",
];

export function TechMatrix({ onJumpToProject }: TechMatrixProps) {
  const [category, setCategory] = useState<"All" | TechItem["category"]>("All");
  const [selectedTech, setSelectedTech] = useState<TechItem>(
    TECHNOLOGIES.find((t) => t.name === "LangGraph") ?? TECHNOLOGIES[0],
  );

  const filtered = TECHNOLOGIES.filter(
    (t) => category === "All" || t.category === category,
  );

  return (
    <section
      id="skills"
      className="border-t border-slate-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>Technical Matrix</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Languages, Frameworks &amp; Infrastructure
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-slate-950 text-white dark:bg-cyan-400 dark:text-zinc-950"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Interactive skill grid */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-2.5">
              {filtered.map((tech) => {
                const active = selectedTech.name === tech.name;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setSelectedTech(tech)}
                    className={`group flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-cyan-500 bg-cyan-500/12 text-cyan-800 shadow-xs dark:text-cyan-200"
                        : "border-slate-200 bg-white text-slate-700 hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    }`}
                  >
                    <span>{tech.name}</span>
                    {tech.projects.length > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                          active
                            ? "bg-cyan-500 text-zinc-950"
                            : "bg-slate-100 text-slate-500 dark:bg-zinc-800 dark:text-zinc-400"
                        }`}
                      >
                        {tech.projects.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected technology inspector */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                  {selectedTech.category}
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                  Click any skill to inspect
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
                {selectedTech.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                {selectedTech.note}
              </p>

              <div className="mt-4 border-t border-slate-200 pt-4 dark:border-zinc-800">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Applied In
                </div>
                {selectedTech.projects.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500 dark:text-zinc-400">
                    Core academic &amp; systems engineering foundation.
                  </p>
                ) : (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedTech.projects.map((pid) => {
                      const proj = PROJECTS.find((p) => p.id === pid);
                      if (!proj) return null;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onJumpToProject(pid)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-cyan-500/50 hover:text-cyan-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:text-cyan-300"
                        >
                          <span>{proj.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
