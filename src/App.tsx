import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CommandPalette } from "./components/CommandPalette";
import { ContactSection } from "./components/ContactSection";
import { EducationTimeline } from "./components/EducationTimeline";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProjectLabs } from "./components/ProjectLabs";
import { ResumeModal } from "./components/ResumeModal";
import { TechMatrix } from "./components/TechMatrix";
import { FocusArea, PROFILE, ProjectItem } from "./data/portfolioData";

export function App() {
  const [dark, setDark] = useState(true);
  const [focus, setFocus] = useState<FocusArea>("all");
  const [highlightedProjectId, setHighlightedProjectId] = useState<ProjectItem["id"] | null>(
    null,
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  const handleCopy = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(`${label} copied to clipboard`);
  };

  const handleJumpToProject = (id: ProjectItem["id"]) => {
    setFocus("all");
    setHighlightedProjectId(id);
    window.setTimeout(() => {
      document.getElementById(`project-${id}`)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
    window.setTimeout(() => setHighlightedProjectId(null), 2400);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100">
      <div className="bg-grid-pattern min-h-screen">
        <Navbar
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
          onOpenCommand={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero
            focus={focus}
            onChangeFocus={setFocus}
            onCopy={handleCopy}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ProjectLabs focus={focus} highlightedProjectId={highlightedProjectId} />
          <TechMatrix onJumpToProject={handleJumpToProject} />
          <EducationTimeline />
          <ContactSection onCopy={handleCopy} />
        </main>

        <footer className="no-print border-t border-slate-200/80 py-8 text-center text-xs text-slate-500 dark:border-zinc-800/80 dark:text-zinc-400">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
            </span>
            <span className="font-mono text-[11px]">
              Press <kbd className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-zinc-700">⌘K</kbd> for Quick Jump
            </span>
          </div>
        </footer>
      </div>

      <CommandPalette
        open={commandOpen}
        dark={dark}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={() => setDark((d) => !d)}
        onOpenResume={() => setResumeOpen(true)}
        onCopy={handleCopy}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toast && (
        <div className="no-print fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
