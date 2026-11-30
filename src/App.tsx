import React, { useState, useEffect } from 'react';
import { PillNavbar } from './components/kirschberg/PillNavbar';
import { ProjectCarousel } from './components/kirschberg/ProjectCarousel';
import { CaseStudySheet } from './components/kirschberg/CaseStudySheet';
import { AboutSection } from './components/kirschberg/AboutSection';
import { ResumeModal } from './components/clevir/ResumeModal';
import { PROJECTS, ProjectItem } from './data/portfolioData';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kirschberg_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      // Auto-detect dark mode based on hour (like Kirschberg)
      const hour = new Date().getHours();
      return hour < 6 || hour >= 18 ? 'dark' : 'light';
    }
    return 'light';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Apply theme to document element
  useEffect(() => {
    localStorage.setItem('kirschberg_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#181818';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#FAF4F4';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavigate = (section: 'work' | 'about' | 'contact') => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-neutral-800 selection:text-white dark:selection:bg-neutral-200 dark:selection:text-black">
      {/* 1. Floating Pill Navbar */}
      <PillNavbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
        onSelectProject={handleSelectProjectById}
      />

      <main className="flex-1 flex flex-col">
        {/* 2. Hero Section (Swiss Editorial Layout) */}
        <section className="flex flex-col items-center justify-center px-6 pt-28 md:pt-36 pb-12 md:pb-16 text-center">
          <div className="w-full max-w-[580px] flex flex-col items-center">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-[var(--muted)] border border-[var(--border)] bg-[var(--surface-alt)] mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for SWE & AI/ML Roles · SRM IST 9.47 GPA</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-[40px] font-medium tracking-tight text-[var(--black)] leading-[1.12]">
              Autonomous AI systems, intelligent research agents, and deep learning pipelines.
            </h1>

            {/* Subtitle / Body Copy */}
            <p className="mt-5 text-sm sm:text-base text-[var(--black)] leading-relaxed max-w-[500px]">
              Computer Science & Engineering student at SRM Institute of Science and Technology (9.47 GPA). Shipped an autonomous Docker-sandboxed coding agent (100% on a 32-task eval), a verified pgvector RAG assistant on Railway, and a 0.816 mIoU Mars terrain vision pipeline.
            </p>

            {/* Quick Hero Actions */}
            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={() => handleNavigate('work')}
                className="px-5 py-2.5 rounded-full bg-[var(--black)] text-[var(--surface)] text-xs font-medium uppercase tracking-wider hover:opacity-85 transition-opacity cursor-pointer shadow-md"
              >
                View Selected Work ↓
              </button>
              <button
                onClick={() => setIsResumeOpen(true)}
                className="px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--black)] text-xs font-medium uppercase tracking-wider hover:bg-[var(--border)] transition-colors cursor-pointer"
              >
                Curriculum Vitae ↗
              </button>
            </div>
          </div>
        </section>

        {/* 3. Horizontal Drag/Scroll Project Carousel */}
        <ProjectCarousel
          projects={PROJECTS}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 4. About & Academic Track Record Section */}
        <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* 5. Case Study Sheet Modal */}
      <CaseStudySheet
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* 6. Résumé Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
