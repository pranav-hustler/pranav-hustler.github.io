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
    <header className="fixed top-0 inset-x-0 z-50 bg-[#111113]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/50">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6">
        <nav className="w-full flex items-center justify-between gap-3 py-3 text-xs font-mono">
          {/* Brand Wordmark: lowercase 'pranav.' with orange dot */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-0.5 text-base sm:text-lg font-bold tracking-tight text-white hover:opacity-85 transition-opacity cursor-pointer font-sans shrink-0"
          >
            <span>pranav</span>
            <span className="text-[#EC6426] text-xl leading-none">.</span>
          </button>

          {/* Desktop / Tablet Navigation Links */}
          <div className="hidden sm:flex items-center gap-5 md:gap-7 text-neutral-400">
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

          {/* Right Action: Let's Talk & Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenResume}
              className="sm:hidden px-2.5 py-1.5 rounded-full border border-white/20 bg-white/5 text-neutral-300 hover:text-white text-[11px] font-mono cursor-pointer"
            >
              CV ↗
            </button>
            <button
              onClick={() => onOpenModal('contact')}
              className="px-3 sm:px-4 py-1.5 rounded-full border border-[#EC6426]/40 bg-[#EC6426]/10 hover:bg-[#EC6426]/20 text-[#FDE3CF] font-medium transition-colors cursor-pointer text-xs shrink-0"
            >
              Let's Talk ↗
            </button>
          </div>
        </nav>

        {/* Mobile Horizontal Sub-nav (Under 640px) */}
        <div className="sm:hidden flex items-center gap-3 overflow-x-auto pb-2.5 scrollbar-none text-[11px] font-mono text-neutral-400">
          <button
            onClick={() => onOpenModal('work')}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 hover:text-white cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={() => onOpenModal('about')}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 hover:text-white cursor-pointer"
          >
            Academic
          </button>
          <button
            onClick={() => onOpenModal('evals')}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 hover:text-white cursor-pointer"
          >
            Evals
          </button>
          <button
            onClick={() => onOpenModal('stack')}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 hover:text-white cursor-pointer"
          >
            Stack
          </button>
          <a
            href="#projects"
            className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 hover:text-white cursor-pointer"
          >
            Systems ↓
          </a>
        </div>
      </div>
    </header>
  );
};
