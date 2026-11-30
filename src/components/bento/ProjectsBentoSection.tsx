import React, { useState } from 'react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';

export const ProjectsBentoSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="w-full max-w-6xl mx-auto px-4 mt-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🚀</span>
            <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500 dark:text-neutral-400">
              Shipped Systems
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white mt-1">
            Production AI & Deep Learning Projects
          </h2>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
          Interactive demos alongside verified evaluation baselines
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((project: ProjectItem) => {
          const isExpanded = expandedId === project.id;

          return (
            <div
              key={project.id}
              className="bento-card flex flex-col justify-between p-6 sm:p-7 relative overflow-hidden group"
            >
              {/* Card Top Block */}
              <div>
                {/* Badge & Category */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${
                      project.accentColor === 'emerald'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                        : project.accentColor === 'cyan'
                        ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                    }`}
                  >
                    {project.badge}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    {project.id === 'sandbox-agent' ? '2025' : '2024'}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400 mt-1">
                  {project.subtitle}
                </p>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-3 leading-relaxed">
                  {project.summary}
                </p>

                {/* Key Metrics Pill Grid */}
                <div className="mt-4 pt-3 border-t border-neutral-200/60 dark:border-white/10 grid grid-cols-2 gap-2">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-neutral-100/70 dark:bg-white/5">
                      <div className="font-mono text-base font-bold text-neutral-900 dark:text-white">
                        {m.value}
                      </div>
                      <div className="text-[10px] text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Expandable Architecture Highlights */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-neutral-200/60 dark:border-white/10 space-y-3 animate-fade-in">
                    <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                      Technical Architecture:
                    </div>
                    <ul className="text-xs text-neutral-600 dark:text-neutral-300 space-y-2 list-disc list-inside leading-relaxed">
                      {project.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                    {project.benchmarkNote && (
                      <div className="p-3 rounded-lg bg-neutral-100/90 dark:bg-white/5 border border-neutral-200/70 dark:border-white/10 text-[11px] text-neutral-500 dark:text-neutral-400 font-mono leading-relaxed">
                        {project.benchmarkNote}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Card Footer Block: Action Buttons & Expand Toggle */}
              <div className="mt-6 pt-4 border-t border-neutral-200/60 dark:border-white/10">
                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.slice(0, 4).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300 border border-neutral-200/60 dark:border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-neutral-400">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        {project.liveLabel || 'Live Demo ↗'}
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-white/10 bg-neutral-100/70 dark:bg-white/5 text-neutral-800 dark:text-white text-xs font-medium hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors"
                    >
                      GitHub ↗
                    </a>
                  </div>

                  <button
                    onClick={() => toggleExpand(project.id)}
                    className="text-[11px] text-cyan-600 dark:text-cyan-400 hover:underline font-mono cursor-pointer"
                  >
                    {isExpanded ? 'Less ↑' : 'Specs ↓'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
