import React, { useState, useEffect } from 'react';
import { ConsoleNavbar } from './components/console/ConsoleNavbar';
import { ConsoleIntro } from './components/console/ConsoleIntro';
import { PortfolioConsoleDevice } from './components/console/PortfolioConsoleDevice';
import { ConsoleTicker } from './components/console/ConsoleTicker';
import { ConsoleModals } from './components/console/ConsoleModals';
import { ConsoleFooter } from './components/console/ConsoleFooter';
import { ConsoleModalType } from './components/console/types';
import { ProjectsBentoSection } from './components/bento/ProjectsBentoSection';
import { BentoCommandPalette } from './components/bento/BentoCommandPalette';
import { ResumeModal } from './components/clevir/ResumeModal';

export const App: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ConsoleModalType>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Set dark background #111113 as specified in master prompt
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.style.backgroundColor = '#111113';
    document.body.style.backgroundColor = '#111113';
  }, []);

  // Global keyboard shortcut for Command Palette (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenModal = (type: ConsoleModalType) => {
    if (type === 'resume') {
      setIsResumeOpen(true);
    } else {
      setActiveModal(type);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#111113] text-neutral-100 selection:bg-[#EC6426]/30 selection:text-[#FDE3CF] overflow-x-clip">
      {/* 1. Header with 'pranav.' wordmark and orange dot */}
      <ConsoleNavbar
        onOpenModal={handleOpenModal}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* 2. Main Page Content */}
      <main className="flex-1 flex flex-col items-center pt-24 sm:pt-28">
        {/* Short Centered Introduction */}
        <ConsoleIntro />

        {/* The Portfolio Console Hardware Device */}
        <PortfolioConsoleDevice
          onOpenModal={handleOpenModal}
          isModalOpen={activeModal !== null || isResumeOpen}
        />

        {/* Credibility Strip */}
        <ConsoleTicker />

        {/* Shipped Systems Deep-Dive Grid */}
        <ProjectsBentoSection />
      </main>

      {/* 3. Contact & Footer Section */}
      <ConsoleFooter
        onOpenModal={handleOpenModal}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* 4. Section Modals (Work, About, Evals, Stack, Contact) */}
      <ConsoleModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onOpenResume={() => {
          setActiveModal(null);
          setIsResumeOpen(true);
        }}
      />

      {/* 5. Curriculum Vitae Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* 6. Command Palette (⌘K / Ctrl+K) */}
      <BentoCommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
        onToggleTheme={() => {}}
      />
    </div>
  );
};

export default App;
