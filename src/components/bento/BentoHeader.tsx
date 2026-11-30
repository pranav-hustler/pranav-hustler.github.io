import React from 'react';

interface BentoHeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
}

export const BentoHeader: React.FC<BentoHeaderProps> = ({
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenCommandPalette,
}) => {
  return (
    <header className="sticky top-4 z-40 w-full max-w-6xl mx-auto px-4 mb-6">
      <div className="w-full h-14 rounded-2xl bg-white/70 dark:bg-neutral-900/70 backdrop-blur-xl border border-neutral-200/60 dark:border-white/10 px-4 sm:px-6 flex items-center justify-between shadow-lg shadow-black/5 dark:shadow-black/40 transition-all">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-semibold tracking-tight hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-mono text-sm font-bold shadow-md shadow-cyan-500/20">
            PG
          </div>
          <span className="hidden sm:inline text-sm font-medium">Pranav Gonuguntla</span>
        </a>

        {/* Center Section Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-600 dark:text-neutral-400">
          <a href="#bento" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
            Overview
          </a>
          <a href="#projects" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
            Projects
          </a>
          <a href="#terminal" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
            Simulator
          </a>
          <a href="#education" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
            Education
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Quick Command Palette Button */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-white/5 text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
            title="Press ⌘K or Ctrl+K to open Command Palette"
          >
            <span className="text-[10px] uppercase font-mono tracking-wider">Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-neutral-200 dark:bg-white/10 text-[10px] font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Resume Button */}
          <button
            onClick={onOpenResume}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
          >
            <span>CV</span>
            <span>↗</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-100/80 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <svg className="w-4 h-4 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
