import React, { useState, useEffect } from 'react';

interface PillNavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (section: 'work' | 'about' | 'contact') => void;
  onOpenResume: () => void;
  onSelectProject: (projectId: string) => void;
}

export const PillNavbar: React.FC<PillNavbarProps> = ({
  theme,
  onToggleTheme,
  onNavigate,
  onOpenResume,
  onSelectProject,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      setCurrentTime(`${timeStr} IST`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Floating Pill Container */}
      <div className="fixed top-4 md:top-6 left-6 right-6 md:left-1/2 md:right-auto md:-translate-x-1/2 z-[102] pointer-events-auto flex items-center justify-center">
        <header
          className={`w-full md:w-[450px] h-[56px] rounded-full px-6 flex items-center justify-between transition-all duration-300 shadow-lg ${
            theme === 'dark'
              ? 'bg-[#262626]/90 border border-white/10 text-white backdrop-blur-md'
              : 'bg-[#181818]/92 text-white backdrop-blur-md'
          }`}
        >
          {/* Brand Logo / Link */}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display font-medium text-base tracking-tight text-white hover:opacity-80 transition-opacity cursor-pointer"
          >
            Pranav
          </button>

          {/* Center Links (Desktop) */}
          <nav className="hidden sm:flex items-center gap-6">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onNavigate('work');
              }}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              Work
            </button>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onNavigate('about');
              }}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onOpenResume();
              }}
              className="text-sm font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              Resume
            </button>
          </nav>

          {/* Right Hamburger Menu Trigger */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="p-2 -mr-2 text-white hover:opacity-75 transition-opacity cursor-pointer focus-visible:outline-none"
          >
            <div className="relative w-[18px] h-[14px]">
              <span
                className={`absolute left-0 w-full h-[2px] bg-white rounded-full transition-all duration-300 ${
                  isMenuOpen ? 'top-[6px] rotate-45' : 'top-0 rotate-0'
                }`}
              />
              <span
                className={`absolute left-0 w-full h-[2px] bg-white rounded-full transition-all duration-300 ${
                  isMenuOpen ? 'top-[6px] -rotate-45' : 'bottom-0 rotate-0'
                }`}
              />
            </div>
          </button>
        </header>
      </div>

      {/* Full Overlay Menu (Kirschberg Menu) */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[101] flex flex-col justify-between p-6 sm:p-12 md:p-16 bg-[#181818]/98 text-white backdrop-blur-xl animate-fade-in overflow-y-auto">
          {/* Top spacer to offset the floating pill */}
          <div className="h-16" />

          {/* Main Overlay Content */}
          <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 my-auto py-8">
            {/* Left Column: Featured Project Shortcuts */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                Selected Shipped Systems
              </span>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onSelectProject('sandbox-agent');
                  }}
                  className="w-full text-left p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group flex items-start justify-between cursor-pointer"
                >
                  <div>
                    <div className="font-display text-xl text-white group-hover:text-cyan-300 transition-colors">
                      SandboxAgent ↗
                    </div>
                    <div className="text-xs text-neutral-400 mt-1">
                      Autonomous 5-Node LangGraph Coding Agent in Docker (100% Eval)
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neutral-500">2025</span>
                </button>

                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onSelectProject('insightai');
                  }}
                  className="w-full text-left p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group flex items-start justify-between cursor-pointer"
                >
                  <div>
                    <div className="font-display text-xl text-white group-hover:text-cyan-300 transition-colors">
                      InsightAI ↗
                    </div>
                    <div className="text-xs text-neutral-400 mt-1">
                      pgvector Hybrid RAG Research Assistant on Railway
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neutral-500">2024</span>
                </button>

                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onSelectProject('mars-rover');
                  }}
                  className="w-full text-left p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group flex items-start justify-between cursor-pointer"
                >
                  <div>
                    <div className="font-display text-xl text-white group-hover:text-cyan-300 transition-colors">
                      Mars Rover Vision ↗
                    </div>
                    <div className="text-xs text-neutral-400 mt-1">
                      DeepLabV3+ Terrain Hazard Segmentation (0.816 mIoU)
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neutral-500">2024</span>
                </button>
              </div>
            </div>

            {/* Right Column: Navigation & Credentials */}
            <div className="space-y-6 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                  About & Background
                </span>
                <p className="font-display text-xl sm:text-2xl text-white mt-3 leading-snug">
                  Computer Science student at SRM Institute of Science and Technology with a 9.47 GPA.
                </p>
                <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
                  Building autonomous agentic workflows, production-grade hybrid retrieval systems, and computer vision models.
                </p>
              </div>

              {/* Direct Actions in Menu */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenResume();
                    }}
                    className="flex-1 py-3 px-5 rounded-xl bg-white text-black font-medium text-sm hover:bg-neutral-200 transition-colors text-center cursor-pointer"
                  >
                    View Résumé (PDF) ↗
                  </button>
                  <a
                    href="mailto:pranavgonuguntla63@gmail.com"
                    className="flex-1 py-3 px-5 rounded-xl bg-white/10 border border-white/15 text-white font-medium text-sm hover:bg-white/20 transition-colors text-center"
                  >
                    Send Email ↗
                  </a>
                </div>

                <div className="flex items-center justify-between pt-4 text-xs text-neutral-400 font-mono">
                  <span>Chennai, India · {currentTime}</span>
                  <a
                    href="https://github.com/pranav-hustler"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pranav-gonuguntla-239129311/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>

              {/* Theme Toggle in Menu */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-neutral-400 uppercase tracking-wider">Appearance</span>
                <button
                  onClick={onToggleTheme}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 text-xs text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <span>{theme === 'dark' ? '☀️ Switch to Light' : '🌙 Switch to Dark'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar in Menu */}
          <div className="max-w-4xl mx-auto w-full flex items-center justify-between text-xs text-neutral-500 pt-6 border-t border-white/10">
            <span>© {new Date().getFullYear()} Pranav Gonuguntla</span>
            <span>Inspired by Kirschberg</span>
          </div>
        </div>
      )}
    </>
  );
};
