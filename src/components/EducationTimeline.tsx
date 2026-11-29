import { GraduationCap } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";

export function EducationTimeline() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-slate-200/80 py-14 sm:py-18 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          <span>Academic Foundation</span>
        </div>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Education
        </h2>

        <div className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-3">
          {EDUCATION.map((edu) => (
            <div
              key={edu.institution}
              className={`relative flex min-w-0 flex-col justify-between rounded-2xl border p-4 sm:p-6 transition ${
                edu.current
                  ? "border-cyan-500/40 bg-white shadow-sm dark:border-cyan-500/30 dark:bg-zinc-900/90"
                  : "border-slate-200 bg-white/80 dark:border-zinc-800 dark:bg-zinc-900/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                    {edu.period}
                  </span>
                  {edu.current && (
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                      Current
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600 dark:text-zinc-300">
                  {edu.degree}
                </p>

                <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-500" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-slate-200 pt-3.5 dark:border-zinc-800">
                <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                  {edu.scoreLabel}
                </span>
                <span className="font-display text-2xl font-bold text-cyan-700 dark:text-cyan-400">
                  {edu.scoreValue}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
