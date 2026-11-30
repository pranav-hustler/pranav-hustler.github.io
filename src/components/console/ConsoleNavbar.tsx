import React from 'react';
import { ConsoleModalType } from './types';

interface ConsoleNavbarProps {
  onOpenModal: (type: ConsoleModalType) => void;
  onOpenResume: () => void;
}

export const ConsoleNavbar: React.FC<ConsoleNavbarProps> = ({
  onOpenModal,
  onOpenResume,
}) => {
  return (
    <header className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 pt-6 pb-4">
      <nav className="w-full flex flex-wrap items-center justify-between gap-4 py-3 border-b border-white/10 text-xs font-mono">
        {/* Brand Wordmark: lowercase 'pranav.' with orange dot */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-0.5 text-base sm:text-lg font-bold tracking-tight text-white hover:opacity-85 transition-opacity cursor-pointer font-sans"
        >
          <span>pranav</span>
          <span className="text-[#EC6426] text-xl leading-none">.</span>
        </button>

        {/* Centered Navigation Links */}
        <div className="flex items-center gap-4 sm:gap-7 text-neutral-400">
          <button
            onClick={() => onOpenModal('work')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={() => onOpenModal('about')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            About & Academic
          </button>
          <button
            onClick={() => onOpenModal('evals')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Evals & Process
          </button>
          <button
            onClick={() => onOpenModal('stack')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Stack
          </button>
          <button
            onClick={onOpenResume}
            className="hover:text-white transition-colors cursor-pointer"
          >
            CV ↗
          </button>
        </div>

        {/* Right-aligned 'Let's Talk' Contact Link */}
        <button
          onClick={() => onOpenModal('contact')}
          className="px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium transition-colors cursor-pointer"
        >
          Let's Talk ↗
        </button>
      </nav>
    </header>
  );
};
