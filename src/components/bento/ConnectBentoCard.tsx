import React, { useState } from 'react';
import { PROFILE } from '../../data/portfolioData';

interface ConnectBentoCardProps {
  onOpenResume: () => void;
}

export const ConnectBentoCard: React.FC<ConnectBentoCardProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bento-card col-span-12 lg:col-span-5 flex flex-col justify-between p-7 sm:p-8 relative overflow-hidden">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-lg">🤝</span>
            <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500 dark:text-neutral-400">
              Get in Touch
            </span>
          </div>
          <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
            Open for Roles
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white mb-2">
          Let’s build something impactful together.
        </h3>
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
          Seeking SWE, AI/ML, and Full-Stack internships or entry-level positions where I can apply autonomous agent architecture, vector retrieval, and vision pipelines.
        </p>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={handleCopyEmail}
            className="w-full py-2.5 px-4 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <span>{copied ? '✓ Email Copied to Clipboard!' : `✉ ${PROFILE.email}`}</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl border border-neutral-300 dark:border-white/10 bg-neutral-100/70 dark:bg-white/5 text-neutral-800 dark:text-white text-xs font-medium hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors text-center"
            >
              LinkedIn ↗
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl border border-neutral-300 dark:border-white/10 bg-neutral-100/70 dark:bg-white/5 text-neutral-800 dark:text-white text-xs font-medium hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors text-center"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-neutral-200/60 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-mono">
        <span>Phone: {PROFILE.phone}</span>
        <button
          onClick={onOpenResume}
          className="text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer"
        >
          View Résumé PDF ↗
        </button>
      </div>
    </div>
  );
};
