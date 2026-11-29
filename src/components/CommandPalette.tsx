import { useEffect, useState } from "react";
import {
  Copy,
  ExternalLink,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";

interface CommandPaletteProps {
  open: boolean;
  dark: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onCopy: (text: string, label: string) => void;
}

interface ActionItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  run: () => void;
}

export function CommandPalette({
  open,
  dark,
  onClose,
  onToggleTheme,
  onOpenResume,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const jumpTo = (hash: string) => {
    onClose();
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  };

  const actions: ActionItem[] = [
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Jump to ${p.title}`,
      hint: p.subtitle,
      group: "Projects",
      run: () => jumpTo(`#project-${p.id}`),
    })),
    {
      id: "sec-skills",
      label: "Explore Technical Stack",
      hint: "Languages, AI/ML & Infra",
      group: "Sections",
      run: () => jumpTo("#skills"),
    },
    {
      id: "sec-edu",
      label: "View Education Timeline",
      hint: "SRM IST · 9.47/10.0 GPA",
      group: "Sections",
      run: () => jumpTo("#education"),
    },
    {
      id: "sec-contact",
      label: "Go to Contact Composer",
      hint: PROFILE.email,
      group: "Sections",
      run: () => jumpTo("#contact"),
    },
    {
      id: "act-resume",
      label: "Open Formatted Resume",
      hint: "Print / Save as PDF",
      group: "Actions",
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: "act-copy-email",
      label: "Copy Email Address",
      hint: PROFILE.email,
      group: "Actions",
      run: () => {
        onCopy(PROFILE.email, "Email");
        onClose();
      },
    },
    {
      id: "act-copy-phone",
      label: "Copy Phone Number",
      hint: PROFILE.phone,
      group: "Actions",
      run: () => {
        onCopy(PROFILE.phone, "Phone");
        onClose();
      },
    },
    {
      id: "act-github",
      label: "Open GitHub Profile",
      hint: "github.com/pranav-hustler",
      group: "External",
      run: () => {
        window.open(PROFILE.githubUrl, "_blank", "noreferrer");
        onClose();
      },
    },
    ...(PROFILE.linkedinUrl
      ? [
          {
            id: "act-linkedin",
            label: "Open LinkedIn Profile",
            hint: "linkedin.com/in/pranav-gonuguntla-239129311",
            group: "External",
            run: () => {
              window.open(PROFILE.linkedinUrl!, "_blank", "noreferrer");
              onClose();
            },
          },
        ]
      : []),
    {
      id: "act-theme",
      label: dark ? "Switch to Light Mode" : "Switch to Dark Mode",
      hint: "Toggle palette",
      group: "Preferences",
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, copy email, open resume..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 dark:text-zinc-400">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.run}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-zinc-800/80"
              >
                <div className="flex items-center gap-2.5">
                  {item.group === "Projects" ? (
                    <Layers className="h-4 w-4 text-cyan-500" />
                  ) : item.id === "act-resume" ? (
                    <FileText className="h-4 w-4 text-cyan-500" />
                  ) : item.id === "act-theme" ? (
                    dark ? (
                      <Sun className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Moon className="h-4 w-4 text-cyan-500" />
                    )
                  ) : item.group === "External" ? (
                    <ExternalLink className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-slate-400" />
                  )}
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                      {item.label}
                    </div>
                    <div className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                      {item.hint}
                    </div>
                  </div>
                </div>
                <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-zinc-800 dark:text-zinc-400">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
