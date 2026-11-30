import React from 'react';
import { ConsoleModalType } from './types';

interface ConsoleFooterProps {
  onOpenModal: (type: ConsoleModalType) => void;
  onOpenResume: () => void;
}

export const ConsoleFooter: React.FC<ConsoleFooterProps> = ({
  onOpenModal,
  onOpenResume,
}) => {
  return (
    <footer className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 pt-12 pb-16">
      {/* Contact Section Highlight */}
      <div className="w-full rounded-3xl bg-white/[0.02] border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Good design starts with hello.
          </h2>
          <p className="text-neutral-400 mt-2 text-sm sm:text-base max-w-lg">
            Have a project in mind, a half-formed idea, an internship opportunity, or just want to say hi?
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onOpenModal('contact')}
            className="px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
          >
            Say Hello ↗
          </button>
          <button
            onClick={onOpenResume}
            className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-white font-medium text-xs uppercase tracking-wider hover:bg-white/10 transition-colors cursor-pointer"
          >
            Curriculum Vitae ↗
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>The Portfolio Console v2.0</span>
          <span>·</span>
          <span>SRM IST 9.47 GPA</span>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
          <a
            href="https://github.com/pranav-hustler"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/pranav-gonuguntla-71081a291"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:pranavgonuguntla63@gmail.com"
            className="hover:text-white transition-colors truncate max-w-[220px] sm:max-w-none"
          >
            pranavgonuguntla63@gmail.com
          </a>
          <span>© {new Date().getFullYear()} Pranav Gonuguntla</span>
        </div>
      </div>
    </footer>
  );
};
