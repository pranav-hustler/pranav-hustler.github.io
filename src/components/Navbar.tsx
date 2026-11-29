import { Command, FileText, Moon, Sun } from "lucide-react";

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

export function Navbar({
  dark,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
}: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight text-slate-900 dark:text-zinc-100"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-700 transition-transform group-hover:scale-105 dark:text-cyan-400">
            PG
          </span>
          <span className="truncate font-display">Pranav Gonuguntla</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-zinc-400"
        >
          <a
            href="#projects"
            className="rounded-md px-1 py-0.5 transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            Projects
          </a>
          <a
            href="#skills"
            className="rounded-md px-1 py-0.5 transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            Stack
          </a>
          <a
            href="#education"
            className="rounded-md px-1 py-0.5 transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            Education
          </a>
          <a
            href="#contact"
            className="rounded-md px-1 py-0.5 transition-colors hover:text-slate-950 dark:hover:text-zinc-100"
          >
            Contact
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick jump command palette (Command+K)"
            aria-haspopup="dialog"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cyan-500/50 hover:text-slate-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-cyan-500/40 dark:hover:text-zinc-100"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Quick Jump</span>
            <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 shadow-xs dark:bg-zinc-800 dark:text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            aria-label="Open formatted résumé preview"
            aria-haspopup="dialog"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-cyan-500/50 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-cyan-500/40 dark:hover:bg-zinc-800"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
            <span>View Résumé</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={dark}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            {dark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
