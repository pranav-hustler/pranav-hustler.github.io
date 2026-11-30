import React from 'react';
import { EDUCATION } from '../../data/portfolioData';

export const EducationBentoCard: React.FC = () => {
  return (
    <div id="education" className="bento-card col-span-12 lg:col-span-5 flex flex-col justify-between p-7 sm:p-8 relative overflow-hidden">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎓</span>
            <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500 dark:text-neutral-400">
              Academic Record
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            9.47 GPA
          </span>
        </div>

        {/* Education Timeline Items */}
        <div className="space-y-5">
          {EDUCATION.map((item, idx) => (
            <div
              key={idx}
              className={`relative pl-4 border-l-2 ${
                item.current
                  ? 'border-cyan-500 dark:border-cyan-400'
                  : 'border-neutral-200 dark:border-white/10'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  {item.institution}
                </h4>
                <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 shrink-0">
                  {item.scoreValue}
                </span>
              </div>

              <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {item.degree} · <span className="font-mono">{item.period}</span>
              </div>

              {item.highlights && item.highlights.length > 0 && (
                <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1.5 leading-relaxed">
                  {item.highlights[0]}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="mt-6 pt-4 border-t border-neutral-200/60 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-mono">
        <span>B.Tech in Computer Science</span>
        <span>SRM IST · Chennai</span>
      </div>
    </div>
  );
};
