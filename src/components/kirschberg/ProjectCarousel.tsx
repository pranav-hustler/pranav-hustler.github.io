import React, { useRef, useState } from 'react';
import { ProjectItem } from '../../data/portfolioData';

interface ProjectCarouselProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({
  projects,
  onSelectProject,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    const slider = scrollRef.current;
    if (!slider) return;
    setIsDragging(true);
    setStartX(e.pageX - slider.offsetLeft);
    setScrollLeft(slider.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const slider = scrollRef.current;
    if (!slider) return;
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => setIsDragging(false);

  // Height rhythm matching Kirschberg's variable card heights
  const cardHeights = ['410px', '340px', '380px'];

  return (
    <section id="work" className="w-full py-8 md:py-12 select-none">
      <div className="max-w-7xl mx-auto px-6 mb-6 flex items-baseline justify-between">
        <div>
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-medium">
            Selected Work
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight mt-1 text-[var(--black)]">
            Production AI & Engineering Systems
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-400 font-mono">
          <span>Drag or scroll horizontally ↔</span>
        </div>
      </div>

      {/* Horizontal Carousel Track */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`w-full overflow-x-auto no-scrollbar flex items-start gap-6 px-6 sm:px-12 py-4 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {projects.map((project, idx) => {
          const height = cardHeights[idx % cardHeights.length];

          return (
            <button
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="carousel-slide group flex shrink-0 flex-col items-start text-left focus-visible:outline-none"
              style={{ width: '330px' }}
            >
              {/* Media Card Surface */}
              <div
                className="w-full rounded-[24px] overflow-hidden relative transition-all duration-300 ease-out case-study-btn-shadow border border-[var(--border)] bg-[var(--surface)] group-hover:scale-[1.025]"
                style={{ height }}
              >
                {/* Visual Content based on Project */}
                {project.id === 'sandbox-agent' && (
                  <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-emerald-950/20 via-neutral-900 to-black text-white">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        100% Pass@Final
                      </span>
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs group-hover:bg-white group-hover:text-black transition-colors">
                        <span className="group-hover:animate-arrow-float">↗</span>
                      </div>
                    </div>

                    {/* Interactive Code / Graph Preview */}
                    <div className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] space-y-2 text-neutral-300">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>LangGraph 5-Node Agent</span>
                      </div>
                      <div className="text-neutral-400">
                        Docker sandbox · 256MB cap · net=off
                      </div>
                      <div className="text-neutral-500">
                        generator → runner → critic → fix
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-neutral-400">
                      <span>Python · LangGraph · Docker</span>
                      <span className="font-mono">2025</span>
                    </div>
                  </div>
                )}

                {project.id === 'insightai' && (
                  <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-cyan-950/20 via-neutral-900 to-black text-white">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                        Hybrid RAG · Railway
                      </span>
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs group-hover:bg-white group-hover:text-black transition-colors">
                        <span className="group-hover:animate-arrow-float">↗</span>
                      </div>
                    </div>

                    {/* Retrieval diagram */}
                    <div className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] space-y-2 text-neutral-300">
                      <div className="flex items-center justify-between text-cyan-300">
                        <span>pgvector Cosine Search</span>
                        <span>0.892 score</span>
                      </div>
                      <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-cyan-400 h-full w-[89%]" />
                      </div>
                      <div className="text-neutral-400 text-[10px]">
                        Multi-PDF extraction with page-level citations
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-neutral-400">
                      <span>FastAPI · PostgreSQL · React</span>
                      <span className="font-mono">2024</span>
                    </div>
                  </div>
                )}

                {project.id === 'mars-rover' && (
                  <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-amber-950/20 via-neutral-900 to-black text-white">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        0.816 mIoU · NASA AI4Mars
                      </span>
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs group-hover:bg-white group-hover:text-black transition-colors">
                        <span className="group-hover:animate-arrow-float">↗</span>
                      </div>
                    </div>

                    {/* Vision Preview */}
                    <div className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-[11px] space-y-2 text-neutral-300">
                      <div className="flex items-center justify-between text-amber-400">
                        <span>DeepLabV3+ ResNet-50</span>
                        <span>Sand: 0.924</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1 text-[10px] text-center pt-1">
                        <div className="p-1 rounded bg-amber-900/40 text-amber-200">Soil</div>
                        <div className="p-1 rounded bg-amber-700/40 text-amber-300">Bedrock</div>
                        <div className="p-1 rounded bg-amber-500/40 text-amber-100">Sand</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-neutral-400">
                      <span>PyTorch · OpenCV · CUDA</span>
                      <span className="font-mono">2024</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Text Label Below Card (Signature Kirschberg caption) */}
              <div className="mt-3.5 px-2 w-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-medium text-lg text-[var(--black)] group-hover:opacity-75 transition-opacity">
                    {project.title}
                  </span>
                  <span className="text-xs text-[var(--muted)] font-mono">
                    {project.badge.split('·')[0].trim()}
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] line-clamp-2 mt-1 leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
