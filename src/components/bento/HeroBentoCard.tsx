import React, { useState } from 'react';
import { PROFILE } from '../../data/portfolioData';

interface HeroBentoCardProps {
  onOpenResume: () => void;
}

export const HeroBentoCard: React.FC<HeroBentoCardProps> = ({ onOpenResume }) => {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const copyToClipboard = (text: string, key: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="bento-card col-span-12 lg:col-span-7 flex flex-col justify-between p-7 sm:p-9 relative overflow-hidden group">
      {/* Subtle top ambient glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-cyan-500/10 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Block */}
      <div>
        {/* Availability Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{PROFILE.availability}</span>
        </div>

        {/* Name & Title */}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold font-mono shadow-lg shadow-cyan-500/25 shrink-0 border border-white/20">
            PG
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-tight">
              {PROFILE.name}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-cyan-600 dark:text-cyan-400 mt-1 tracking-wide">
              {PROFILE.roleTitle}
            </p>
          </div>
        </div>

        {/* High-Impact Summary */}
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
          {PROFILE.heroSummary}
        </p>
      </div>

      {/* Action Buttons & Contact Pills */}
      <div className="mt-8 pt-6 border-t border-neutral-200/60 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="#projects"
            className="px-4 py-2 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
          >
            Explore Projects ↓
          </a>
          <button
            onClick={onOpenResume}
            className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-neutral-800 dark:text-white text-xs font-medium hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            Curriculum Vitae ↗
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-xl border border-neutral-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-neutral-800 dark:text-white text-xs font-medium hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-xl border border-neutral-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-neutral-800 dark:text-white text-xs font-medium hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>

        {/* Quick One-Click Contact Copy */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <button
            onClick={() => copyToClipboard(PROFILE.email, 'email')}
            className="px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
            title="Click to copy email address"
          >
            {copiedKey === 'email' ? '✓ Copied Email' : '✉ Copy Email'}
          </button>
          <button
            onClick={() => copyToClipboard(PROFILE.phone, 'phone')}
            className="px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
            title="Click to copy phone number"
          >
            {copiedKey === 'phone' ? '✓ Copied Phone' : '☎ Copy Phone'}
          </button>
        </div>
      </div>
    </div>
  );
};
