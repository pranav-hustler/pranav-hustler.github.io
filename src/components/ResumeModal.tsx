import { Printer, X } from "lucide-react";
import { EDUCATION, PROFILE, PROJECTS } from "../data/portfolioData";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
            Resume Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Formatted Resume */}
        <div className="space-y-6 text-sm">
          <header className="border-b border-slate-300 pb-4 text-center">
            <h2 className="font-display text-2xl font-bold tracking-wide uppercase">
              {PROFILE.name}
            </h2>
            <p className="mt-1.5 font-mono text-xs text-slate-600">
              {PROFILE.email} &nbsp;·&nbsp; {PROFILE.phone} &nbsp;·&nbsp;{" "}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-cyan-700"
              >
                GitHub
              </a>
              {PROFILE.linkedinUrl && (
                <>
                  {" "}
                  &nbsp;·&nbsp;{" "}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-cyan-700"
                  >
                    LinkedIn
                  </a>
                </>
              )}
            </p>
          </header>

          <section>
            <h3 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Career Objective
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{PROFILE.objective}</p>
          </section>

          <section>
            <h3 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Education
            </h3>
            <div className="mt-2 space-y-2">
              {EDUCATION.map((e) => (
                <div key={e.institution} className="flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{e.institution}</div>
                    <div className="text-xs italic text-slate-700">
                      {e.degree} — [{e.scoreLabel}: {e.scoreValue}]
                    </div>
                  </div>
                  <div className="shrink-0 font-mono text-[11px] text-slate-600">{e.period}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Projects
            </h3>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((p) => (
                <div key={p.id}>
                  <div className="flex items-baseline justify-between">
                    <div className="text-xs font-bold text-slate-900">
                      {p.title} — <span className="font-medium text-slate-600">{p.subtitle}</span>
                    </div>
                    <a
                      href={p.liveUrl ?? p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11px] text-cyan-700 underline"
                    >
                      {p.liveUrl ? "Live + Repo" : "GitHub"}
                    </a>
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-700">
                    {p.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                    <li>
                      <span className="font-semibold">Stack:</span> {p.stack.join(", ")}
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Technologies
            </h3>
            <p className="mt-2 text-xs text-slate-700">
              <strong>Languages:</strong> C++, C, Java, Python, HTML, CSS, SQL, JavaScript,
              TypeScript
            </p>
            <p className="mt-1 text-xs text-slate-700">
              <strong>Technologies:</strong> Digital Image Processing, Microsoft SQL Server, Git,
              React, Node.js, Machine Learning, Podman, LangGraph, PostgreSQL, FastAPI, Docker
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
