import React, { useEffect, useState } from 'react';
import { ConsoleModalType } from './types';
import { PROJECTS, EDUCATION } from '../../data/portfolioData';

interface ConsoleModalsProps {
  activeModal: ConsoleModalType;
  onClose: () => void;
  onOpenResume: () => void;
}

export const ConsoleModals: React.FC<ConsoleModalsProps> = ({
  activeModal,
  onClose,
  onOpenResume,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeModal && activeModal !== 'resume') {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [activeModal, onClose]);

  if (!activeModal || activeModal === 'resume') return null;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#14151a] border border-white/15 rounded-3xl overflow-hidden shadow-2xl text-neutral-100 overscroll-contain"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header (Sticky) */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 border-b border-white/10 bg-[#0e1014] shrink-0 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EC6426]" />
            <h3 className="font-mono text-sm sm:text-base font-bold uppercase tracking-wider text-white">
              {activeModal === 'work' && '01 / Selected Work & Production Systems'}
              {activeModal === 'about' && '02 / Academic Credentials & Track Record'}
              {activeModal === 'evals' && '03 / Autonomous Evals & Agent Architecture'}
              {activeModal === 'stack' && '04 / Technical Stack & Infrastructure'}
              {activeModal === 'contact' && '05 / Direct Contact & Collaboration'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* WORK MODAL */}
          {activeModal === 'work' && (
            <div className="space-y-6">
              <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                Production-grade autonomous AI systems and computer vision pipelines built with rigorous verification.
              </p>

              <div className="space-y-4">
                {PROJECTS.map((p) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-white font-sans">{p.title}</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {p.badge}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">{p.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed">{p.summary}</p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
                      <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                        {p.stack.slice(0, 5).map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-white/5 text-neutral-300">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors"
                          >
                            Live Demo ↗
                          </a>
                        )}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg border border-white/20 bg-white/5 text-white text-xs hover:bg-white/10 transition-colors"
                          >
                            GitHub Repo ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ABOUT & ACADEMIC MODAL */}
          {activeModal === 'about' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-base">SRM Institute of Science and Technology</h4>
                  <p className="text-xs text-emerald-400 font-mono mt-0.5">
                    B.Tech in Computer Science · Aug 2024 – Present
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-mono font-bold text-white">9.47</div>
                  <div className="text-[10px] text-neutral-400 font-mono">GPA / 10.0</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest font-mono text-neutral-400 font-semibold">
                  Schooling & Foundations
                </h4>
                {EDUCATION.slice(1).map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="flex items-baseline justify-between">
                      <h5 className="text-sm font-semibold text-white">{edu.institution}</h5>
                      <span className="text-xs font-mono font-bold text-[#EC6426]">{edu.scoreValue}</span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {edu.degree} · <span className="font-mono">{edu.period}</span>
                    </p>
                    {edu.highlights && (
                      <p className="text-xs text-neutral-300 mt-2">{edu.highlights[0]}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={onOpenResume}
                  className="px-4 py-2 rounded-xl bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
                >
                  View Official Curriculum Vitae (PDF) ↗
                </button>
              </div>
            </div>
          )}

          {/* EVALS MODAL */}
          {activeModal === 'evals' && (
            <div className="space-y-6">
              <p className="text-sm text-neutral-300">
                Evaluation methodology and autonomous verification harness for coding agents:
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-xs font-mono text-neutral-400">pass@1 (Zero-shot)</div>
                  <div className="text-3xl font-mono font-bold text-amber-400 mt-1">71.9%</div>
                  <div className="text-[11px] text-neutral-400 mt-1">23 of 32 HumanEval tasks</div>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-xs font-mono text-neutral-400">pass@final (With LangGraph Loop)</div>
                  <div className="text-3xl font-mono font-bold text-emerald-400 mt-1">100%</div>
                  <div className="text-[11px] text-neutral-400 mt-1">32 of 32 tasks verified in Docker</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-xs space-y-2">
                <div className="text-amber-400 font-bold">$ python3 evals/run_eval.py</div>
                <div className="text-neutral-400">● 5-Node StateGraph: generate -&gt; execute -&gt; inspect -&gt; fix -&gt; finalize</div>
                <div className="text-neutral-400">● Ephemeral Docker container isolation with CPU & memory constraints</div>
                <div className="text-emerald-400 font-semibold">✓ Zero loop escapes across 32 benchmark tasks</div>
              </div>
            </div>
          )}

          {/* STACK MODAL */}
          {activeModal === 'stack' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <h4 className="text-xs uppercase font-mono font-bold text-[#EC6426]">AI & Autonomous Agents</h4>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs text-neutral-300">
                    <span className="px-2 py-1 rounded bg-white/5">LangGraph</span>
                    <span className="px-2 py-1 rounded bg-white/5">LangChain</span>
                    <span className="px-2 py-1 rounded bg-white/5">OpenAI API</span>
                    <span className="px-2 py-1 rounded bg-white/5">Claude API</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <h4 className="text-xs uppercase font-mono font-bold text-amber-400">Vector Retrieval & DBs</h4>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs text-neutral-300">
                    <span className="px-2 py-1 rounded bg-white/5">pgvector</span>
                    <span className="px-2 py-1 rounded bg-white/5">PostgreSQL</span>
                    <span className="px-2 py-1 rounded bg-white/5">SQLAlchemy</span>
                    <span className="px-2 py-1 rounded bg-white/5">FastAPI</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <h4 className="text-xs uppercase font-mono font-bold text-emerald-400">Computer Vision</h4>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs text-neutral-300">
                    <span className="px-2 py-1 rounded bg-white/5">PyTorch</span>
                    <span className="px-2 py-1 rounded bg-white/5">DeepLabV3+</span>
                    <span className="px-2 py-1 rounded bg-white/5">ResNet-50</span>
                    <span className="px-2 py-1 rounded bg-white/5">OpenCV</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                  <h4 className="text-xs uppercase font-mono font-bold text-cyan-400">DevOps & Frontend</h4>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs text-neutral-300">
                    <span className="px-2 py-1 rounded bg-white/5">Docker Sandboxes</span>
                    <span className="px-2 py-1 rounded bg-white/5">Railway Cloud</span>
                    <span className="px-2 py-1 rounded bg-white/5">React / TypeScript</span>
                    <span className="px-2 py-1 rounded bg-white/5">GitHub Actions CI</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CONTACT MODAL */}
          {activeModal === 'contact' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-2xl font-bold text-white tracking-tight">
                  Good design starts with hello.
                </h4>
                <p className="text-sm text-neutral-300 mt-2 leading-relaxed">
                  Have a project in mind, an internship opportunity, or want to discuss autonomous agent architecture?
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => copyToClipboard('pranavgonuguntla63@gmail.com', 'email')}
                  className="w-full p-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-mono text-neutral-400">Direct Email</div>
                    <div className="text-sm sm:text-base font-bold text-white font-mono mt-0.5">
                      pranavgonuguntla63@gmail.com
                    </div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/10 text-neutral-200">
                    {copiedKey === 'email' ? '✓ Copied' : 'Copy ✉'}
                  </span>
                </button>

                <button
                  onClick={() => copyToClipboard('8790595197', 'phone')}
                  className="w-full p-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-mono text-neutral-400">Phone / WhatsApp</div>
                    <div className="text-sm sm:text-base font-bold text-white font-mono mt-0.5">
                      +91 8790595197
                    </div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/10 text-neutral-200">
                    {copiedKey === 'phone' ? '✓ Copied' : 'Copy ☎'}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://github.com/pranav-hustler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl border border-white/20 bg-white/5 text-center text-xs font-mono font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/pranav-gonuguntla-71081a291"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl border border-white/20 bg-white/5 text-center text-xs font-mono font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
