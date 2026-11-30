import React, { useEffect } from 'react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfUrl = '/Pranav_Gonuguntla_Resume.pdf';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[90vh] flex flex-col bg-neutral-900 border border-white/20 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-neutral-950">
          <div>
            <h2 id="resume-modal-title" className="font-soria text-xl sm:text-2xl text-white">
              Pranav Gonuguntla — Curriculum Vitae
            </h2>
            <p className="font-vercetti text-xs text-neutral-400 mt-0.5">
              B.Tech CS @ SRM IST (9.47 GPA) · AI Systems & Full-Stack
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={pdfUrl}
              download="Pranav_Gonuguntla_Resume.pdf"
              className="px-4 py-2 rounded-lg bg-white text-black font-vercetti text-xs uppercase tracking-widest font-semibold hover:bg-neutral-200 transition-colors"
            >
              Download PDF ↓
            </a>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-block px-3 py-2 rounded-lg border border-white/20 text-white font-vercetti text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
            >
              Open New Tab ↗
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-white/20 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close resume viewer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* PDF Frame */}
        <div className="flex-1 w-full bg-neutral-800">
          <iframe
            src={`${pdfUrl}#toolbar=0&navpanes=0`}
            title="Pranav Gonuguntla Resume"
            className="w-full h-full border-none"
          />
        </div>
      </div>
    </div>
  );
};
