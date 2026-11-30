import React, { useState, useEffect } from 'react';
import { BentoHeader } from './components/bento/BentoHeader';
import { HeroBentoCard } from './components/bento/HeroBentoCard';
import { EducationBentoCard } from './components/bento/EducationBentoCard';
import { TerminalSimulatorBentoCard } from './components/bento/TerminalSimulatorBentoCard';
import { MetricsBentoCard } from './components/bento/MetricsBentoCard';
import { TechMatrixBentoCard } from './components/bento/TechMatrixBentoCard';
import { ConnectBentoCard } from './components/bento/ConnectBentoCard';
import { ProjectsBentoSection } from './components/bento/ProjectsBentoSection';
import { BentoCommandPalette } from './components/bento/BentoCommandPalette';
import { ResumeModal } from './components/clevir/ResumeModal';
import { PROFILE } from './data/portfolioData';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pranav_bento_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'dark';
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [timeString, setTimeString] = useState('');

  // Apply dark/light class to root element
  useEffect(() => {
    localStorage.setItem('pranav_bento_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#090a0f';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#f8fafc';
    }
  }, [theme]);

  // Live IST time ticker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Global keyboard shortcut for Command Palette (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] bg-dot-pattern selection:bg-cyan-500/20 selection:text-cyan-400">
      {/* 1. Floating Sticky Glass Header */}
      <BentoHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      <main className="flex-1 w-full pb-16">
        {/* 2. Bento Grid Section */}
        <section id="bento" className="w-full max-w-6xl mx-auto px-4 pt-2">
          <div className="grid grid-cols-12 gap-5 sm:gap-6">
            {/* Row 1: Hero Card (7 cols) + Academic Track Record (5 cols) */}
            <HeroBentoCard onOpenResume={() => setIsResumeOpen(true)} />
            <EducationBentoCard />

            {/* Row 2: Live Terminal Sandbox Simulator (7 cols) + Verified Metrics (5 cols) */}
            <TerminalSimulatorBentoCard />
            <MetricsBentoCard />

            {/* Row 3: Interactive Tech Stack Matrix (7 cols) + Connect / Collaboration (5 cols) */}
            <TechMatrixBentoCard />
            <ConnectBentoCard onOpenResume={() => setIsResumeOpen(true)} />
          </div>
        </section>

        {/* 3. Deep-Dive Shipped Systems & Projects Section */}
        <ProjectsBentoSection />
      </main>

      {/* 4. Elegant Bento Minimalist Footer */}
      <footer className="w-full border-t border-neutral-200/60 dark:border-white/10 bg-white/40 dark:bg-neutral-950/40 backdrop-blur-md py-8">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Chennai, India (IST): {timeString || '15:26:00 PM'}</span>
            <span>·</span>
            <span className="text-cyan-600 dark:text-cyan-400">SRM IST 9.47 GPA</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-neutral-900 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <button
              onClick={() => setIsResumeOpen(true)}
              className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Résumé
            </button>
            <span>© {new Date().getFullYear()} Pranav Gonuguntla</span>
          </div>
        </div>
      </footer>

      {/* 5. Command Palette Modal (⌘K / Ctrl+K) */}
      <BentoCommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
        onToggleTheme={toggleTheme}
      />

      {/* 6. Curriculum Vitae Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
