import React from 'react';
import { HERO_METRICS } from '../../data/portfolioData';

export const MetricsBentoCard: React.FC = () => {
  return (
    <div className="bento-card col-span-12 lg:col-span-5 flex flex-col justify-between p-7 sm:p-8 relative overflow-hidden">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-lg">📊</span>
            <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500 dark:text-neutral-400">
              Verified Metrics
            </span>
          </div>
          <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
            ● CI Verified
          </span>
        </div>

        {/* 2x2 Metric Grid */}
        <div className="grid grid-cols-2 gap-4">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-neutral-100/70 dark:bg-white/5 border border-neutral-200/50 dark:border-white/5 hover:border-neutral-300 dark:hover:border-white/10 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-bold font-mono text-neutral-900 dark:text-white tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs font-medium text-neutral-800 dark:text-neutral-200 mt-1">
                {metric.label}
              </div>
              <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-snug">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Traceability Note */}
      <div className="mt-6 pt-4 border-t border-neutral-200/60 dark:border-white/10 text-[11px] text-neutral-500 dark:text-neutral-400 font-mono flex items-center justify-between">
        <span>Traceable to repository source code</span>
        <span>Pytest + Vitest</span>
      </div>
    </div>
  );
};
