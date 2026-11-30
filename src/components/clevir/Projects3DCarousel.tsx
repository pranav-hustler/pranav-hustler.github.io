import React, { useEffect, useRef, useState } from 'react';
import { ProjectCard } from './types';

interface Projects3DCarouselProps {
  theme: 'sky' | 'dark';
  projects: ProjectCard[];
  onSelectProject: (project: ProjectCard) => void;
  onClose: () => void;
}

export const Projects3DCarousel: React.FC<Projects3DCarouselProps> = ({
  theme,
  projects,
  onSelectProject,
}) => {
  const [panOffset, setPanOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Wheel handling for horizontal pan
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      setPanOffset((prev) => {
        const next = prev - delta * 0.4;
        const maxOffset = (projects.length - 1) * 360;
        return Math.max(Math.min(next, 100), -maxOffset - 100);
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }
    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [projects.length]);

  // Touch & Mouse Drag Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX - panOffset);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const currentX = e.clientX;
    const newOffset = currentX - startX;
    const maxOffset = (projects.length - 1) * 360;
    setPanOffset(Math.max(Math.min(newOffset, 100), -maxOffset - 100));
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX - panOffset);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const newOffset = currentX - startX;
    const maxOffset = (projects.length - 1) * 360;
    setPanOffset(Math.max(Math.min(newOffset, 100), -maxOffset - 100));
  };

  const handleTouchEnd = () => setIsDragging(false);

  // Update active card based on pan position
  useEffect(() => {
    const cardWidth = 380;
    const index = Math.round(-panOffset / cardWidth);
    const clamped = Math.max(0, Math.min(index, projects.length - 1));
    setActiveCardIndex(clamped);
  }, [panOffset, projects.length]);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`fixed inset-0 z-20 flex items-center justify-center overflow-hidden cursor-grab ${
        isDragging ? 'cursor-grabbing select-none' : ''
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* 3D Cylindrical Arc of Project Cards */}
      <div
        className="relative flex items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `translateX(${panOffset}px) translateZ(-50px)`,
        }}
      >
        {projects.map((project, idx) => {
          const isActive = idx === activeCardIndex;
          const cardAngle = (idx - activeCardIndex) * 22; // radial arc curvature
          const translateZ = isActive ? 80 : -Math.abs(cardAngle) * 3;

          return (
            <div
              key={project.id}
              onClick={(e) => {
                e.stopPropagation();
                setActiveCardIndex(idx);
                // Center pan on clicked card
                setPanOffset(-idx * 380);
              }}
              className={`relative mx-4 sm:mx-6 w-[310px] sm:w-[380px] rounded-2xl p-6 sm:p-7 transition-all duration-500 text-white ${
                isActive
                  ? theme === 'dark'
                    ? 'bg-neutral-900/95 border-2 border-cyan-400 shadow-[0_0_50px_rgba(56,189,248,0.25)] scale-105'
                    : 'bg-black/60 border-2 border-white/80 shadow-[0_0_50px_rgba(255,255,255,0.25)] scale-105'
                  : 'bg-black/40 border border-white/20 hover:border-white/40 hover:bg-black/50 opacity-75'
              }`}
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateY(${cardAngle}deg) translateZ(${translateZ}px)`,
                cursor: isActive ? 'default' : 'pointer',
              }}
            >
              {/* Protruding Outer Date Badge */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <span className="font-vercetti text-[11px] uppercase tracking-widest text-cyan-300">
                  {project.dateBadge}
                </span>
                <span className="font-vercetti text-[10px] text-neutral-400">
                  0{idx + 1} / 0{projects.length}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-soria text-3xl sm:text-4xl text-white tracking-wide">
                {project.title}
              </h3>

              {/* Summary */}
              <p className="font-vercetti text-xs sm:text-sm text-neutral-300 mt-3 line-clamp-3 leading-relaxed">
                {project.summary}
              </p>

              {/* Metric Highlights */}
              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
                {project.metrics.slice(0, 2).map((m, mIdx) => (
                  <div key={mIdx}>
                    <div className="font-soria text-xl text-white">{m.value}</div>
                    <div className="font-vercetti text-[10px] text-neutral-400 uppercase tracking-wider">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded text-[10px] font-vercetti bg-white/10 text-neutral-200 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Interactive Actions (VIEW ↗ / Live Demo / Details) */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
                  }}
                  className="px-4 py-2 rounded-lg bg-white text-black font-vercetti text-xs uppercase tracking-widest font-semibold hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  DEEP DIVE ↗
                </button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1.5 rounded-lg border border-white/30 text-white font-vercetti text-[11px] uppercase tracking-wider hover:bg-white/15 transition-colors"
                      title={project.liveLabel || 'Live Demo'}
                    >
                      LIVE DEMO ↗
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-lg border border-white/20 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                    title="GitHub Repository"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
