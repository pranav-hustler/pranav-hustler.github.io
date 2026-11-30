import React, { useEffect } from 'react';
import { ProjectCard } from './types';

interface ProjectModalProps {
  project: ProjectCard | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-neutral-900/95 border border-white/20 rounded-2xl p-6 sm:p-8 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <span className="font-vercetti text-xs uppercase tracking-widest text-cyan-400">
              {project.dateBadge}
            </span>
            <h2 id="modal-project-title" className="font-soria text-3xl sm:text-4xl mt-1 text-white">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-white cursor-pointer"
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="mt-6 space-y-6">
          <p className="font-vercetti text-sm sm:text-base text-neutral-300 leading-relaxed">
            {project.summary}
          </p>

          {/* Highlights */}
          <div className="space-y-2">
            <h3 className="font-vercetti text-xs uppercase tracking-widest text-neutral-400">
              System Architecture & Highlights
            </h3>
            <ul className="space-y-2 text-sm text-neutral-300 list-disc list-inside">
              {project.bullets.map((bullet, idx) => (
                <li key={idx} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
              <h3 className="font-vercetti text-xs uppercase tracking-widest text-cyan-300">
                Verified Evaluation Benchmarks
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="border-l-2 border-cyan-400/60 pl-3">
                    <div className="font-soria text-2xl text-white">{m.value}</div>
                    <div className="font-vercetti text-xs text-neutral-400 uppercase mt-0.5">{m.label}</div>
                    <div className="font-vercetti text-[11px] text-neutral-500 mt-1">{m.context}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="space-y-2">
            <h3 className="font-vercetti text-xs uppercase tracking-widest text-neutral-400">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-vercetti bg-white/10 text-neutral-200 border border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white text-black font-vercetti text-xs uppercase tracking-widest font-semibold hover:bg-neutral-200 transition-colors"
              >
                {project.liveLabel || 'Live Demo ↗'}
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white font-vercetti text-xs uppercase tracking-widest hover:bg-white/20 transition-colors"
            >
              GitHub Source ↗
            </a>
          </div>

          {project.benchmarkUrl && (
            <a
              href={project.benchmarkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-vercetti text-xs text-neutral-400 hover:text-white underline underline-offset-4"
            >
              {project.benchmarkLabel || 'View benchmark results ↗'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
