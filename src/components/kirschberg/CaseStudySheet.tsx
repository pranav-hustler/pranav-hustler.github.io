import React, { useEffect } from 'react';
import { ProjectItem } from '../../data/portfolioData';

interface CaseStudySheetProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudySheet: React.FC<CaseStudySheetProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end md:items-center justify-center p-0 md:p-6 bg-black/60 backdrop-blur-md transition-opacity duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="casestudy-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1100px] max-h-[92vh] md:max-h-[88vh] overflow-y-auto rounded-t-[28px] md:rounded-[28px] bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)] shadow-2xl p-6 sm:p-10 md:p-12 transition-transform duration-300 ease-out"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-[var(--border)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer text-[var(--black)]"
          aria-label="Close case study"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M1 1l12 12M13 1L1 13" />
          </svg>
        </button>

        {/* Case Study Meta Grid */}
        <div className="border-b border-[var(--border)] pb-8 pt-2">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-3">
            <span>Role · AI Systems Architect</span>
            <span>·</span>
            <span>Status · {project.badge}</span>
            <span>·</span>
            <span>Deployed · Verified</span>
          </div>

          <h2 id="casestudy-title" className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[var(--black)]">
            {project.title}
          </h2>

          <p className="font-display text-lg sm:text-xl text-[var(--muted)] mt-2">
            {project.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[var(--black)] text-[var(--surface)] font-medium text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
              >
                {project.liveLabel || 'Live Demo ↗'}
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--foreground)] font-medium text-xs uppercase tracking-wider hover:bg-[var(--border)] transition-colors"
            >
              GitHub Source ↗
            </a>
            {project.benchmarkUrl && (
              <a
                href={project.benchmarkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--muted)] hover:text-[var(--black)] underline underline-offset-4 ml-2"
              >
                {project.benchmarkLabel || 'View benchmark traceability ↗'}
              </a>
            )}
          </div>
        </div>

        {/* Main Case Study Body */}
        <div className="mt-8 space-y-10">
          {/* Executive Overview */}
          <div className="max-w-3xl">
            <h3 className="text-xs uppercase tracking-widest text-[var(--muted)] font-medium mb-3">
              Overview & Problem Statement
            </h3>
            <p className="font-sans text-base sm:text-lg leading-relaxed text-[var(--foreground)]">
              {project.summary}
            </p>
          </div>

          {/* Two-Up Layout (Signature Kirschberg 2-Up Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Card: System Architecture & Implementation */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-alt)] border border-[var(--border)] space-y-4">
              <h4 className="font-display text-lg font-medium text-[var(--black)]">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-3 text-sm text-[var(--muted)] list-disc list-inside leading-relaxed">
                {project.bullets.map((bullet, idx) => (
                  <li key={idx}>
                    <span className="text-[var(--foreground)]">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Card: Verified Evaluation Benchmarks */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[var(--surface-alt)] border border-[var(--border)] space-y-4">
              <h4 className="font-display text-lg font-medium text-[var(--black)]">
                Empirical Evaluation Results
              </h4>
              <div className="space-y-4">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="border-l-2 border-[var(--black)] pl-4">
                    <div className="font-display text-3xl font-medium text-[var(--black)]">
                      {m.value}
                    </div>
                    <div className="text-xs font-mono uppercase text-[var(--muted)] mt-0.5">
                      {m.label}
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-1">
                      {m.context}
                    </div>
                  </div>
                ))}
              </div>

              {project.benchmarkNote && (
                <div className="text-xs text-[var(--muted)] font-mono pt-3 border-t border-[var(--border)] leading-relaxed">
                  Note: {project.benchmarkNote}
                </div>
              )}
            </div>
          </div>

          {/* Technology Stack Grid */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[var(--muted)] font-medium mb-3">
              Core Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--foreground)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Close Action */}
        <div className="mt-12 pt-6 border-t border-[var(--border)] flex items-center justify-between">
          <span className="text-xs text-[var(--muted)] font-mono">
            {project.title} Case Study · Pranav Gonuguntla
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full border border-[var(--border)] text-xs uppercase tracking-wider font-medium hover:bg-[var(--surface-alt)] transition-colors cursor-pointer text-[var(--black)]"
          >
            Close Sheet
          </button>
        </div>
      </div>
    </div>
  );
};
