import React, { useState, useEffect, useRef } from 'react';
import { CONSOLE_KEYS } from './consoleData';
import { KeycapConfig, ConsoleModalType } from './types';
import { ConsoleScreen } from './ConsoleScreen';
import { MechanicalKeycap } from './MechanicalKeycap';

interface PortfolioConsoleDeviceProps {
  onOpenModal: (type: ConsoleModalType) => void;
  isModalOpen: boolean;
}

const DEFAULT_TITLE = "Pranav's portfolio";
const DEFAULT_DESC = "A curious mind. A world of possibilities.";

export const PortfolioConsoleDevice: React.FC<PortfolioConsoleDeviceProps> = ({
  onOpenModal,
  isModalOpen,
}) => {
  const [activeTitle, setActiveTitle] = useState(DEFAULT_TITLE);
  const [activeDescription, setActiveDescription] = useState(DEFAULT_DESC);
  const [isCustomActive, setIsCustomActive] = useState(false);
  const [isIdleWave, setIsIdleWave] = useState(false);
  const [isUserHovering, setIsUserHovering] = useState(false);

  const restoreTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const waveIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Periodic Idle Wave (every 7s if user is not hovering and no modal is open)
  useEffect(() => {
    if (isUserHovering || isModalOpen) {
      setIsIdleWave(false);
      return;
    }

    const triggerWave = () => {
      setIsIdleWave(true);
      setTimeout(() => {
        setIsIdleWave(false);
      }, 1200);
    };

    waveIntervalRef.current = setInterval(triggerWave, 7000);
    return () => {
      if (waveIntervalRef.current) clearInterval(waveIntervalRef.current);
    };
  }, [isUserHovering, isModalOpen]);

  const handleKeyHoverStart = (config: KeycapConfig) => {
    if (restoreTimerRef.current) clearTimeout(restoreTimerRef.current);
    setIsUserHovering(true);
    setIsIdleWave(false);
    setActiveTitle(config.screenTitle);
    setActiveDescription(config.screenDescription);
    setIsCustomActive(true);
  };

  const handleKeyHoverEnd = () => {
    setIsUserHovering(false);
    if (restoreTimerRef.current) clearTimeout(restoreTimerRef.current);

    // 350ms restore delay as specified in master prompt
    restoreTimerRef.current = setTimeout(() => {
      setActiveTitle(DEFAULT_TITLE);
      setActiveDescription(DEFAULT_DESC);
      setIsCustomActive(false);
    }, 350);
  };

  const handleKeyClick = (config: KeycapConfig) => {
    onOpenModal(config.destination);
  };

  return (
    <section className="w-full max-w-[1120px] mx-auto px-2 sm:px-4 my-6 sm:my-10 relative">
      {/* Device Outer Frame with Exact Aspect Ratio 1536 / 1024 */}
      <div className="relative w-full aspect-[1536/1024] select-none rounded-3xl overflow-hidden shadow-2xl shadow-black/80 border border-white/5">
        {/* Photographic Case Artwork */}
        <img
          src="/device-reference.png"
          alt="The Portfolio Console Hardware Device"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="eager"
        />

        {/* 1. Terminal CRT Screen Overlay */}
        <ConsoleScreen
          activeTitle={activeTitle}
          activeDescription={activeDescription}
          isCustomActive={isCustomActive}
        />

        {/* 2. Real Interactive HTML/CSS Mechanical Keycaps */}
        {CONSOLE_KEYS.map((keyConfig, idx) => (
          <MechanicalKeycap
            key={keyConfig.id}
            config={keyConfig}
            index={idx}
            isIdleWave={isIdleWave}
            onHoverStart={handleKeyHoverStart}
            onHoverEnd={handleKeyHoverEnd}
            onClick={handleKeyClick}
          />
        ))}
      </div>

      {/* Hardware Credibility Caption */}
      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 mt-3 px-2">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Interactive Mechanical Keycaps & Terminal Engine</span>
        </span>
        <span className="hidden sm:inline text-neutral-600">
          Click any key or use top navigation to inspect systems
        </span>
      </div>

      {/* Mobile-Optimized Quick Touch Dock (Below 640px) */}
      <div className="sm:hidden mt-4 w-full">
        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-2 px-1">
          <span>Tap to trigger keys:</span>
          <span className="text-[#EC6426] font-semibold">Touch Dock</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none snap-x">
          {CONSOLE_KEYS.map((k) => (
            <button
              key={k.id}
              onClick={() => {
                handleKeyHoverStart(k);
                handleKeyClick(k);
              }}
              style={{
                backgroundColor: k.bgHex,
                color: k.inkHex,
                borderColor: k.baseHex,
              }}
              className="snap-start shrink-0 px-3 py-2 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <span>{k.letter}</span>
              <span className="text-[10px] uppercase opacity-90">{k.sublabel}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
