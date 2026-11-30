import React, { useState } from 'react';

interface TechSkill {
  name: string;
  category: 'AI & Agents' | 'Backend & DBs' | 'Vision' | 'Frontend & DevOps';
  project: string;
}

const SKILLS: TechSkill[] = [
  { name: 'LangGraph', category: 'AI & Agents', project: 'SandboxAgent · InsightAI' },
  { name: 'Python', category: 'AI & Agents', project: 'SandboxAgent · Mars Rover' },
  { name: 'Docker Sandboxes', category: 'Backend & DBs', project: 'SandboxAgent' },
  { name: 'pgvector / Postgres', category: 'Backend & DBs', project: 'InsightAI' },
  { name: 'FastAPI', category: 'Backend & DBs', project: 'SandboxAgent · InsightAI' },
  { name: 'PyTorch', category: 'Vision', project: 'Mars Rover AI4Mars' },
  { name: 'DeepLabV3+', category: 'Vision', project: 'Mars Rover AI4Mars' },
  { name: 'ResNet-50', category: 'Vision', project: 'Mars Rover AI4Mars' },
  { name: 'OpenCV', category: 'Vision', project: 'Mars Rover AI4Mars' },
  { name: 'TypeScript', category: 'Frontend & DevOps', project: 'All Systems' },
  { name: 'React / Next.js', category: 'Frontend & DevOps', project: 'SandboxAgent · InsightAI' },
  { name: 'Tailwind CSS', category: 'Frontend & DevOps', project: 'Portfolio · InsightAI' },
  { name: 'Railway Cloud', category: 'Frontend & DevOps', project: 'Production Deployments' },
  { name: 'GitHub Actions CI', category: 'Frontend & DevOps', project: '53 Automated Tests' },
];

export const TechMatrixBentoCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'AI & Agents', 'Backend & DBs', 'Vision', 'Frontend & DevOps'];

  const filteredSkills =
    activeTab === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeTab);

  return (
    <div className="bento-card col-span-12 lg:col-span-7 flex flex-col justify-between p-7 sm:p-8 relative overflow-hidden">
      <div>
        {/* Header & Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-lg">⚡</span>
            <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500 dark:text-neutral-400">
              Core Stack Matrix
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                  activeTab === cat
                    ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30'
                    : 'bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Skill Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-neutral-100/70 dark:bg-white/5 border border-neutral-200/50 dark:border-white/5 hover:border-cyan-400/50 transition-all group"
            >
              <div className="text-xs font-semibold text-neutral-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {skill.name}
              </div>
              <div className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono mt-0.5 truncate">
                {skill.project}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-6 pt-4 border-t border-neutral-200/60 dark:border-white/10 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-mono">
        <span>Production Proven</span>
        <span>14 Core Technologies</span>
      </div>
    </div>
  );
};
