import React, { useEffect, useRef, useState } from 'react';
import { ClevirHUD } from './components/clevir/ClevirHUD';
import { ClevirCanvas } from './components/clevir/ClevirCanvas';
import { WorkSplineScene } from './components/clevir/WorkSplineScene';
import { Projects3DCarousel } from './components/clevir/Projects3DCarousel';
import { ProjectModal } from './components/clevir/ProjectModal';
import { ResumeModal } from './components/clevir/ResumeModal';
import { ThemeMode, ActivePortal, ProjectCard } from './components/clevir/types';
import { PROJECTS as rawProjects } from './data/portfolioData';

// Format projects into ProjectCard format
const PROJECTS_DATA: ProjectCard[] = rawProjects.map((p) => ({
  id: p.id,
  title: p.title === 'INSIGHTAI' ? 'InsightAI' : p.title,
  category: p.badge,
  dateBadge: p.id === 'sandbox-agent' ? '2025 · AGENTS' : p.id === 'insightai' ? '2024 · HYBRID RAG' : '2024 · VISION',
  summary: p.summary,
  bullets: p.bullets,
  metrics: p.metrics,
  stack: p.stack,
  liveUrl: p.liveUrl,
  liveLabel: p.liveLabel,
  githubUrl: p.githubUrl,
  benchmarkUrl: p.benchmarkUrl,
  benchmarkLabel: p.benchmarkLabel,
  benchmarkNote: p.benchmarkNote,
}));

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('clevir_theme') as ThemeMode;
      return saved === 'dark' || saved === 'sky' ? saved : 'sky';
    }
    return 'sky';
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePortal, setActivePortal] = useState<ActivePortal>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Sync theme changes with body / meta theme-color
  useEffect(() => {
    localStorage.setItem('clevir_theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0a0b0e' : '#0690d4');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'sky' ? 'dark' : 'sky'));
  };

  // Scroll listener on the 400% scroll spacer
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (activePortal !== null) return;
    const el = e.currentTarget;
    const progress = Math.min(
      Math.max(el.scrollTop / (el.scrollHeight - el.clientHeight), 0),
      1
    );
    setScrollProgress(progress);
  };

  // Close portal resets scroll if needed
  const handleClosePortal = () => {
    setActivePortal(null);
  };

  // Open a specific portal
  const handleOpenPortal = (portal: 'work' | 'projects') => {
    setActivePortal(portal);
  };

  // Stage visibility calculations
  // Stage 1: Hero (0.0 -> 0.22)
  const heroOpacity = Math.max(1 - scrollProgress / 0.18, 0);
  // Stage 2: Tunnel perspective text (0.30 -> 0.62)
  const tunnelOpacity =
    scrollProgress > 0.28 && scrollProgress < 0.65
      ? Math.sin(((scrollProgress - 0.28) / (0.65 - 0.28)) * Math.PI)
      : 0;
  // Stage 3: Experience & Portals (0.65 -> 1.0)
  const experienceOpacity = Math.min(Math.max((scrollProgress - 0.62) / 0.15, 0), 1);

  return (
    <div
      className={`relative w-screen h-screen overflow-hidden select-none ${
        theme === 'dark' ? 'clevir-dark' : 'clevir-sky'
      }`}
    >
      {/* 1. Viewport HUD Frame & Controls */}
      <ClevirHUD
        theme={theme}
        onToggleTheme={toggleTheme}
        scrollProgress={scrollProgress}
        activePortal={activePortal}
        onClosePortal={handleClosePortal}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* 2. Main 3D WebGL Canvas */}
      <ClevirCanvas
        theme={theme}
        scrollProgress={scrollProgress}
        activePortal={activePortal}
        onOpenPortal={handleOpenPortal}
      />

      {/* 3. HTML Overlays Layered Over Canvas */}
      {!activePortal && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-8 sm:p-14">
          {/* STAGE 1: HERO OVERLAY (0% - 25% Scroll) */}
          <div
            className="flex-1 flex flex-col items-center justify-center text-center transition-opacity duration-300"
            style={{
              opacity: heroOpacity,
              transform: `translateY(${-scrollProgress * 250}px)`,
              pointerEvents: heroOpacity > 0.2 ? 'auto' : 'none',
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/25 backdrop-blur-md border border-white/20 text-[11px] font-vercetti tracking-widest uppercase text-cyan-200 mb-5">
              <span>●</span>
              <span>Available for SWE & AI/ML Roles</span>
            </div>

            <h1 className="font-soria text-5xl sm:text-7xl md:text-8xl text-white tracking-wide leading-none max-w-4xl drop-shadow-md">
              Hi, I am Pranav Gonuguntla.
            </h1>

            <p className="font-vercetti text-xs sm:text-sm md:text-base tracking-[0.25em] uppercase text-white/80 mt-6 max-w-2xl">
              AI Systems, Computer Vision & Full-Stack Engineer
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => handleOpenPortal('projects')}
                className="px-5 py-2.5 rounded-full bg-white text-black font-vercetti text-xs uppercase tracking-widest font-semibold hover:bg-neutral-200 transition-all cursor-pointer shadow-lg"
              >
                Explore Projects ↗
              </button>
              <button
                onClick={() => handleOpenPortal('work')}
                className="px-5 py-2.5 rounded-full bg-black/30 border border-white/30 text-white font-vercetti text-xs uppercase tracking-widest hover:bg-white/15 transition-all cursor-pointer backdrop-blur-sm"
              >
                Journey & Education ↗
              </button>
              <button
                onClick={() => setIsResumeOpen(true)}
                className="px-5 py-2.5 rounded-full bg-black/30 border border-white/30 text-white font-vercetti text-xs uppercase tracking-widest hover:bg-white/15 transition-all cursor-pointer backdrop-blur-sm"
              >
                View Résumé ↗
              </button>
            </div>
          </div>

          {/* STAGE 2: 3D TYPOGRAPHIC TUNNEL OVERLAY (30% - 65% Scroll) */}
          <div
            className="absolute inset-0 flex flex-col justify-between items-center p-12 transition-opacity duration-300 pointer-events-none"
            style={{
              opacity: tunnelOpacity,
            }}
          >
            <div className="font-soria text-xl sm:text-3xl text-white/90 tracking-[0.2em] uppercase text-center">
              AUTONOMOUS AGENTS · 5-NODE LANGGRAPH · DOCKER SANDBOX
            </div>

            <div className="w-full flex justify-between items-center text-xs sm:text-base font-vercetti tracking-[0.3em] uppercase text-white/75 px-4">
              <span className="rotate-90 origin-left">
                MARS VISION · DEEPLABV3+ · 0.816 mIoU
              </span>
              <span className="-rotate-90 origin-right">
                B.TECH CS · SRM IST · 9.47 GPA
              </span>
            </div>

            <div className="font-soria text-xl sm:text-3xl text-white/90 tracking-[0.2em] uppercase text-center">
              HYBRID RAG RETRIEVAL · PGVECTOR · FASTAPI · EMBEDDINGS
            </div>
          </div>

          {/* STAGE 3: EXPERIENCE & 3D PORTALS OVERLAY (65% - 100% Scroll) */}
          <div
            className="absolute inset-0 flex flex-col justify-between items-center p-8 sm:p-12 transition-opacity duration-300"
            style={{
              opacity: experienceOpacity,
              pointerEvents: experienceOpacity > 0.3 ? 'auto' : 'none',
            }}
          >
            {/* Top Wavy/Straight EXPERIENCE Headline */}
            <div className="mt-8 text-center">
              <h2 className="font-soria text-5xl sm:text-7xl md:text-8xl tracking-[0.2em] text-white drop-shadow-md uppercase">
                EXPERIENCE
              </h2>
              <p className="font-vercetti text-xs sm:text-sm tracking-[0.3em] text-white/70 uppercase mt-2">
                Click a portal card below to explore in 3D
              </p>
            </div>

            {/* Portal Action Trigger Cards */}
            <div className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 my-auto">
              {/* Left Portal Card: WORK & JOURNEY */}
              <div
                onClick={() => handleOpenPortal('work')}
                className="group relative w-full sm:w-1/2 max-w-sm rounded-2xl p-6 sm:p-8 bg-black/40 backdrop-blur-md border border-white/20 hover:border-white/70 hover:bg-black/60 transition-all duration-300 cursor-pointer shadow-xl"
              >
                <div className="font-vercetti text-[11px] tracking-widest text-cyan-300 uppercase">
                  TIMELINE & ACADEMICS
                </div>
                <h3 className="font-soria text-3xl sm:text-4xl text-white mt-2 group-hover:text-cyan-200 transition-colors">
                  Work & Education
                </h3>
                <p className="font-vercetti text-xs sm:text-sm text-neutral-300 mt-3 leading-relaxed">
                  3D spline timeline through SRM IST (9.47 GPA), CBSE (85.2%), ICSE (96.8%), and production AI architectures.
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-vercetti text-xs text-white uppercase tracking-widest group-hover:underline">
                    ENTER PORTAL ↗
                  </span>
                  <span className="p-2 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    →
                  </span>
                </div>
              </div>

              {/* Right Portal Card: FEATURED PROJECTS */}
              <div
                onClick={() => handleOpenPortal('projects')}
                className="group relative w-full sm:w-1/2 max-w-sm rounded-2xl p-6 sm:p-8 bg-black/40 backdrop-blur-md border border-white/20 hover:border-white/70 hover:bg-black/60 transition-all duration-300 cursor-pointer shadow-xl"
              >
                <div className="font-vercetti text-[11px] tracking-widest text-cyan-300 uppercase">
                  CYLINDRICAL GALLERY
                </div>
                <h3 className="font-soria text-3xl sm:text-4xl text-white mt-2 group-hover:text-cyan-200 transition-colors">
                  Featured Projects
                </h3>
                <p className="font-vercetti text-xs sm:text-sm text-neutral-300 mt-3 leading-relaxed">
                  SandboxAgent (100% eval), InsightAI (pgvector RAG), and Mars Rover segmentation with live deployments.
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-vercetti text-xs text-white uppercase tracking-widest group-hover:underline">
                    ENTER PORTAL ↗
                  </span>
                  <span className="p-2 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black transition-all">
                    →
                  </span>
                </div>
              </div>
            </div>

            {/* Spacer for bottom footer */}
            <div className="h-10" />
          </div>
        </div>
      )}

      {/* 4. Active Sub-Portals (Fullscreen 3D Experiences) */}
      {activePortal === 'work' && (
        <WorkSplineScene theme={theme} onClose={handleClosePortal} />
      )}

      {activePortal === 'projects' && (
        <Projects3DCarousel
          theme={theme}
          projects={PROJECTS_DATA}
          onSelectProject={(p) => setSelectedProject(p)}
          onClose={handleClosePortal}
        />
      )}

      {/* 5. Project Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* 6. Résumé Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* 7. Native 400% Scroll Controller Container */}
      {!activePortal && (
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="absolute inset-0 overflow-y-auto cursor-ns-resize z-20"
          style={{ scrollbarWidth: 'none' }}
        >
          <div className="h-[450vh] w-full pointer-events-none" />
        </div>
      )}
    </div>
  );
};

export default App;
