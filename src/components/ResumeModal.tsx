import { useEffect, useRef } from "react";
import { Printer, X } from "lucide-react";
import { EDUCATION, PROFILE, PROJECTS } from "../data/portfolioData";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl sm:p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 id="resume-modal-title" className="font-display text-base font-bold text-slate-950 sm:text-lg">
              Résumé Preview
            </h2>
            <p className="text-xs text-slate-500">
              Formatted for standard letter / A4 printing and PDF export.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print or save résumé as PDF"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Print / Save PDF</span>
              <span className="sm:hidden">Print PDF</span>
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close résumé dialog"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Formatted Resume */}
        <div className="space-y-6 text-sm">
          <header className="border-b border-slate-300 pb-4 text-center">
            <h3 className="font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl">
              {PROFILE.name}
            </h3>
            <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs text-slate-600">
              <a href={`mailto:${PROFILE.email}`} className="hover:text-cyan-700 underline">
                {PROFILE.email}
              </a>
              <span aria-hidden="true">·</span>
              <a href={`tel:${PROFILE.phone}`} className="hover:text-cyan-700 underline">
                {PROFILE.phone}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-cyan-700"
              >
                GitHub ({PROFILE.githubHandle})
              </a>
              {PROFILE.linkedinUrl && (
                <>
                  <span aria-hidden="true">·</span>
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
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Career Objective
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">{PROFILE.objective}</p>
          </section>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Education
            </h4>
            <div className="mt-2.5 space-y-2.5">
              {EDUCATION.map((e) => (
                <div key={e.institution} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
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
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Projects
            </h4>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900">
                      {p.title} — <span className="font-medium text-slate-600">{p.subtitle}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-cyan-700 underline"
                        >
                          Live Demo
                        </a>
                      )}
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-600 underline"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-700">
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
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-slate-800">
              Technologies
            </h4>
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
