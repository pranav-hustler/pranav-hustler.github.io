import React, { useState, useEffect } from 'react';
import { PROFILE } from '../../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onToggleTheme: () => void;
}

interface CommandItem {
  id: string;
  category: string;
  title: string;
  subtitle?: string;
  action: () => void;
}

export const BentoCommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onToggleTheme,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands: CommandItem[] = [
    {
      id: 'proj-sandbox',
      category: 'Projects',
      title: 'SandboxAgent — Autonomous LangGraph Coding Agent',
      subtitle: 'Open Live Demo on Railway (100% Eval)',
      action: () => {
        window.open('https://frontend-production-86e2d78b.up.railway.app', '_blank');
        onClose();
      },
    },
    {
      id: 'proj-insightai',
      category: 'Projects',
      title: 'InsightAI — pgvector Hybrid RAG Assistant',
      subtitle: 'Open Live Demo on Railway (18 Tests)',
      action: () => {
        window.open('https://frontend-production-f157fdfc.up.railway.app', '_blank');
        onClose();
      },
    },
    {
      id: 'proj-mars',
      category: 'Projects',
      title: 'Mars Rover Terrain Segmentation',
      subtitle: 'Open GitHub Repo (0.816 mIoU on AI4Mars)',
      action: () => {
        window.open('https://github.com/pranav-hustler/ai4mars-segmentation', '_blank');
        onClose();
      },
    },
    {
      id: 'nav-sim',
      category: 'Navigation',
      title: 'Jump to Agent Terminal Simulator',
      subtitle: 'Interactive Docker sandbox CLI',
      action: () => {
        document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-edu',
      category: 'Navigation',
      title: 'Jump to Academic Record & Education',
      subtitle: 'SRM IST (9.47 GPA), CBSE & ICSE',
      action: () => {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'act-resume',
      category: 'Actions',
      title: 'View & Download Résumé (PDF)',
      subtitle: 'Pranav Gonuguntla CV',
      action: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'act-theme',
      category: 'Actions',
      title: 'Toggle Visual Theme',
      subtitle: 'Switch between Light and Dark mode',
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'act-copy-email',
      category: 'Actions',
      title: 'Copy Email Address',
      subtitle: PROFILE.email,
      action: () => {
        navigator.clipboard.writeText(PROFILE.email);
        onClose();
      },
    },
    {
      id: 'act-linkedin',
      category: 'Connect',
      title: 'Open LinkedIn Profile',
      subtitle: 'linkedin.com/in/pranav-gonuguntla-239129311',
      action: () => {
        window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'act-github',
      category: 'Connect',
      title: 'Open GitHub Profile',
      subtitle: 'github.com/pranav-hustler',
      action: () => {
        window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const filtered = commands.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase()) ||
      c.subtitle?.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      } else if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
        } else if (e.key === 'Enter' && filtered[selectedIndex]) {
          e.preventDefault();
          filtered[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/60 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-200 dark:border-white/10">
          <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search systems..."
            autoFocus
            className="flex-1 bg-transparent border-none text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
          />
          <kbd className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-white/10 text-[10px] font-mono text-neutral-500">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-neutral-400 font-mono">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                onClick={item.action}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  selectedIndex === idx
                    ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5 border border-transparent'
                }`}
              >
                <div>
                  <div className="font-medium text-neutral-900 dark:text-white">
                    {item.title}
                  </div>
                  {item.subtitle && (
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {item.subtitle}
                    </div>
                  )}
                </div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 shrink-0">
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
