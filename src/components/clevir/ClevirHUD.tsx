import React, { useEffect, useState } from 'react';
import { ThemeMode, ActivePortal } from './types';

interface ClevirHUDProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  scrollProgress: number;
  activePortal: ActivePortal;
  onClosePortal: () => void;
  onOpenResume: () => void;
}

export const ClevirHUD: React.FC<ClevirHUDProps> = ({
  theme,
  onToggleTheme,
  scrollProgress,
  activePortal,
  onClosePortal,
  onOpenResume,
}) => {
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard shortcut: ESC closes active portal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePortal) {
        onClosePortal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePortal, onClosePortal]);

  // Viewport margin is 16px (1rem) on each side
  const padding = 16;
  const frameWidth = Math.max(dimensions.width - padding * 2, 100);
  const frameHeight = Math.max(dimensions.height - padding * 2, 100);
  const perimeter = 2 * (frameWidth + frameHeight);

  // Dashoffset calculation: 0 = full frame, perimeter = empty frame
  const dashOffset = perimeter * (1 - Math.min(Math.max(scrollProgress, 0), 1));

  const isDark = theme === 'dark';
  const showScrollHint = activePortal === 'work' || (activePortal === null && scrollProgress < 0.15);
  const showPanHint = activePortal === 'projects';

  return (
    <div className="fixed inset-0 pointer-events-none z-30 select-none overflow-hidden">
      {/* Perimeter Animated SVG Frame */}
      <svg
        className="absolute inset-4 pointer-events-none transition-all duration-300"
        width={frameWidth}
        height={frameHeight}
        viewBox={`0 0 ${frameWidth} ${frameHeight}`}
        style={{ display: 'block' }}
      >
        {/* Base Track */}
        <rect
          x="1"
          y="1"
          width={frameWidth - 2}
          height={frameHeight - 2}
          fill="none"
          strokeWidth="2"
          stroke={isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.15)'}
        />
        {/* Active Progress Stroke */}
        <rect
          x="1"
          y="1"
          width={frameWidth - 2}
          height={frameHeight - 2}
          fill="none"
          strokeWidth="2"
          stroke={isDark ? '#38bdf8' : '#ffffff'}
          style={{
            strokeDasharray: perimeter,
            strokeDashoffset: dashOffset,
            transition: 'stroke-dashoffset 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </svg>

      {/* Top Left: Minimal Monogram Brand */}
      <div className="fixed top-6 left-7 pointer-events-auto flex items-center gap-3">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (activePortal) {
              onClosePortal();
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group flex items-center gap-2.5 text-white focus-visible:outline-none"
          title="Pranav Gonuguntla"
        >
          <span className="font-soria text-xl tracking-wider text-white group-hover:text-cyan-200 transition-colors">
            PG
          </span>
          <span className="hidden sm:inline font-vercetti text-[11px] tracking-[0.25em] text-white/70 uppercase">
            Pranav Gonuguntla
          </span>
        </a>
      </div>

      {/* Top Right: Theme Switcher & Portal Close Button */}
      <div className="fixed top-6 right-7 pointer-events-auto flex items-center gap-3">
        {activePortal && (
          <button
            onClick={onClosePortal}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/30 bg-black/40 backdrop-blur-md text-white font-vercetti text-xs tracking-widest uppercase hover:bg-white/20 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white"
            title="Press ESC or click to exit portal"
          >
            <span>✕</span>
            <span>Close (ESC)</span>
          </button>
        )}

        {/* Theme Toggle Button */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-full border border-white/20 bg-black/25 backdrop-blur-sm text-white hover:bg-white/15 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-white"
          title={isDark ? 'Switch to Sky Blue theme' : 'Switch to Dark Obsidian theme'}
          aria-label="Toggle visual theme"
        >
          {isDark ? (
            /* Moon / Star icon */
            <svg className="w-4 h-4 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          ) : (
            /* Sun icon */
            <svg className="w-4 h-4 text-amber-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Bottom Center Helper Hints */}
      {showScrollHint && (
        <div
          className="fixed bottom-6 left-0 w-full flex justify-center pointer-events-none transition-opacity duration-700"
          style={{ opacity: 0.8 }}
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-sm border border-white/10 text-white font-vercetti text-[11px] tracking-[0.25em] uppercase animate-pulse">
            <img src="/icons/chevrons-up-down.svg" alt="" width="14" height="14" className="invert" />
            <span>SCROLL</span>
          </div>
        </div>
      )}

      {showPanHint && (
        <div className="fixed bottom-6 left-0 w-full flex justify-center pointer-events-none">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 text-white font-vercetti text-[11px] tracking-[0.25em] uppercase animate-pulse">
            <img src="/icons/chevrons-left-right.svg" alt="" width="14" height="14" className="invert" />
            <span>DRAG / PAN</span>
          </div>
        </div>
      )}

      {/* Floating Minimal Footer Links (Shown on main portals stage) */}
      {!activePortal && scrollProgress > 0.65 && (
        <div className="fixed bottom-7 left-0 w-full flex justify-center pointer-events-auto transition-all duration-700">
          <nav
            aria-label="Portfolio social links"
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 px-6 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/15"
          >
            <a
              href="https://www.linkedin.com/in/pranav-gonuguntla-239129311/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-vercetti text-[11px] tracking-[0.25em] uppercase text-white/80 hover:text-white hover:underline transition-colors"
            >
              LINKEDIN ↗
            </a>
            <a
              href="https://github.com/pranav-hustler"
              target="_blank"
              rel="noopener noreferrer"
              className="font-vercetti text-[11px] tracking-[0.25em] uppercase text-white/80 hover:text-white hover:underline transition-colors"
            >
              GITHUB ↗
            </a>
            <button
              onClick={onOpenResume}
              className="font-vercetti text-[11px] tracking-[0.25em] uppercase text-white/80 hover:text-white hover:underline transition-colors cursor-pointer"
            >
              RESUME ↗
            </button>
            <a
              href="mailto:pranavgonuguntla63@gmail.com"
              className="font-vercetti text-[11px] tracking-[0.25em] uppercase text-white/80 hover:text-white hover:underline transition-colors"
            >
              EMAIL ↗
            </a>
          </nav>
        </div>
      )}
    </div>
  );
};
