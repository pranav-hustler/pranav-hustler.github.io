import React from 'react';
import { EDUCATION, HERO_METRICS } from '../../data/portfolioData';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="w-full pt-28 md:pt-36 pb-20">
      <div className="mx-auto w-full max-w-[360px] md:max-w-[450px] px-4 md:px-0">
        {/* Main Bio Statement */}
        <div className="mb-14 text-left">
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[var(--black)] leading-[1.15]">
            Engineering intelligent systems for today, and autonomous agents for tomorrow.
          </h2>

          <div className="mt-8 space-y-5 text-sm sm:text-base text-[var(--black)] leading-relaxed">
            <p>
              I am a Computer Science & Engineering student at{' '}
              <span className="font-semibold text-[var(--black)]">
                SRM Institute of Science and Technology
              </span>{' '}
              with a <span className="font-semibold">9.47 / 10.0 GPA</span>.
            </p>
            <p className="text-[var(--muted)]">
              My engineering focus centers on building reliable autonomous agents, production-grade hybrid retrieval-augmented generation (RAG) systems, and deep learning computer vision pipelines.
            </p>
            <p className="text-[var(--muted)]">
              I prioritize empirical verification: shipped an autonomous 5-node LangGraph agent with a verified 100% pass rate across 32 tasks inside isolated Docker containers, a pgvector RAG assistant deployed on Railway with 18 automated tests, and a DeepLabV3+ vision pipeline on NASA AI4Mars data.
            </p>
          </div>
        </div>

        <hr className="border-[var(--border)] mb-12" />

        {/* Academic Record & Education */}
        <div className="mb-14 text-left">
          <h3 className="font-display text-xl font-medium text-[var(--black)] mb-6">
            Academic Track Record
          </h3>

          <div className="space-y-6">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="group">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display font-medium text-base text-[var(--black)]">
                    {edu.institution}
                  </span>
                  <span className="font-mono text-xs text-[var(--black)] font-semibold shrink-0">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
                <div className="text-xs text-[var(--muted)] mt-0.5">
                  {edu.degree} · {edu.period}
                </div>
                {edu.highlights && edu.highlights.length > 0 && (
                  <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed">
                    {edu.highlights[0]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <hr className="border-[var(--border)] mb-12" />

        {/* Shipped Systems & Verified Benchmarks */}
        <div className="mb-14 text-left">
          <h3 className="font-display text-xl font-medium text-[var(--black)] mb-6">
            Verified Benchmarks
          </h3>

          <div className="space-y-4">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-2 border-b border-[var(--border)]"
              >
                <div>
                  <div className="font-medium text-sm text-[var(--black)]">
                    {metric.label}
                  </div>
                  <div className="text-xs text-[var(--muted)]">
                    {metric.detail}
                  </div>
                </div>
                <span className="font-mono text-sm font-semibold text-[var(--black)]">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-[var(--border)] mb-12" />

        {/* Core Stack Matrix */}
        <div className="mb-14 text-left">
          <h3 className="font-display text-xl font-medium text-[var(--black)] mb-6">
            Core Engineering Stack
          </h3>

          <div className="space-y-4 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]">
              <span className="text-[var(--muted)] uppercase block mb-1">Languages</span>
              <span className="text-[var(--black)] font-sans text-sm">Python, TypeScript, JavaScript, SQL, C++, HTML/CSS</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]">
              <span className="text-[var(--muted)] uppercase block mb-1">AI, Agents & Vision</span>
              <span className="text-[var(--black)] font-sans text-sm">LangGraph, LangChain, PyTorch, DeepLabV3+, OpenCV, Hugging Face</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]">
              <span className="text-[var(--muted)] uppercase block mb-1">Backend & Vector DBs</span>
              <span className="text-[var(--black)] font-sans text-sm">FastAPI, PostgreSQL, pgvector, SQLAlchemy, Docker, Redis</span>
            </div>

            <div className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]">
              <span className="text-[var(--muted)] uppercase block mb-1">Frontend & DevOps</span>
              <span className="text-[var(--black)] font-sans text-sm">React, Next.js, Vite, Tailwind CSS, Railway, GitHub Actions CI</span>
            </div>
          </div>
        </div>

        <hr className="border-[var(--border)] mb-12" />

        {/* Contact & External Links (Matching Kirschberg 3-Button Footer) */}
        <footer id="contact" className="w-full space-y-3">
          <div className="flex w-full items-center gap-3">
            <a
              href="https://www.linkedin.com/in/pranav-gonuguntla-239129311/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 flex items-center justify-center rounded-2xl bg-neutral-800 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-700 transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:pranavgonuguntla63@gmail.com"
              className="flex-1 h-12 flex items-center justify-center rounded-2xl bg-neutral-800 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-700 transition-colors"
            >
              Email ↗
            </a>
            <a
              href="https://github.com/pranav-hustler"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 flex items-center justify-center rounded-2xl bg-neutral-800 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-700 transition-colors"
            >
              GitHub ↗
            </a>
          </div>

          <button
            onClick={onOpenResume}
            className="w-full h-12 flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--foreground)] text-xs font-medium uppercase tracking-wider hover:bg-[var(--border)] transition-colors cursor-pointer"
          >
            View Résumé (PDF) ↗
          </button>

          <div className="pt-6 text-center text-xs text-[var(--muted)] font-mono">
            © {new Date().getFullYear()} Pranav Gonuguntla · Based in Chennai, India
          </div>
        </footer>
      </div>
    </section>
  );
};
