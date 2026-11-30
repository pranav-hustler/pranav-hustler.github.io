import React, { useEffect, useState, useRef } from 'react';

interface ConsoleScreenProps {
  activeTitle: string;
  activeDescription: string;
  isCustomActive: boolean;
}

export const ConsoleScreen: React.FC<ConsoleScreenProps> = ({
  activeTitle,
  activeDescription,
  isCustomActive,
}) => {
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [status, setStatus] = useState<'TYPING' | 'READY'>('TYPING');
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Clear any previous typing timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    setStatus('TYPING');
    setDisplayedTitle('');
    let currentIndex = 0;
    const targetText = activeTitle;

    // Small initial delay like specified in prompt (350ms on first run, faster on hover)
    const initialDelay = isCustomActive ? 50 : 350;

    const timeout = setTimeout(() => {
      timerRef.current = setInterval(() => {
        if (currentIndex <= targetText.length) {
          setDisplayedTitle(targetText.slice(0, currentIndex));
          currentIndex++;
        } else {
          if (timerRef.current) clearInterval(timerRef.current);
          setStatus('READY');
        }
      }, 40); // 40ms per char for sharp mechanical feel
    }, initialDelay);

    return () => {
      clearTimeout(timeout);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeTitle, isCustomActive]);

  return (
    <div
      className="absolute flex flex-col justify-between p-2 sm:p-5 select-none overflow-hidden"
      style={{
        left: '21.8%',
        top: '17.9%',
        width: '56.9%',
        height: '15.3%',
        transform: 'rotate(-3deg) skewX(5deg)',
        transformOrigin: 'top left',
        backgroundColor: '#0a0c10',
        borderRadius: '6px',
        boxShadow: 'inset 0 0 25px rgba(0, 0, 0, 0.95), inset 0 0 10px rgba(56, 189, 248, 0.05)',
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      {/* Scanline / CRT texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.6) 50%)',
          backgroundSize: '100% 3px',
        }}
      />

      {/* Top Metadata Row */}
      <div className="relative z-10 flex items-center justify-between text-[8px] sm:text-[11px] font-mono tracking-wider">
        <span className="text-amber-500/90 font-semibold truncate">
          <span className="hidden md:inline">PRANAV / CREATIVE INDEX · </span>
          <span className="md:hidden">PRANAV · </span>SRM 9.47 GPA
        </span>
        <div className="flex items-center gap-1.5 shrink-0 pl-2">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              status === 'TYPING' ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'
            }`}
          />
          <span className={status === 'TYPING' ? 'text-amber-400' : 'text-emerald-400'}>
            {status}
          </span>
        </div>
      </div>

      {/* Middle Typing Headline */}
      <div className="relative z-10 my-auto">
        <h2
          className="text-[clamp(11px,1.8vw,22px)] font-bold tracking-tight text-[#FDE3CF] flex items-center leading-tight truncate"
          style={{ textShadow: '0 0 10px rgba(253, 227, 207, 0.45)' }}
        >
          <span>{displayedTitle}</span>
          <span className="inline-block w-1.5 sm:w-2 h-3 sm:h-5 ml-1 bg-amber-400 animate-pulse" />
        </h2>
      </div>

      {/* Bottom Supporting Description (Desktop / Tablets) */}
      <div className="relative z-10 hidden sm:flex items-center justify-between text-[clamp(7px,1vw,11px)] text-neutral-400 tracking-wide font-mono truncate">
        <span className="truncate">{activeDescription}</span>
        <span className="text-neutral-500 text-[9px] shrink-0 pl-2">
          CLICK KEY TO OPEN
        </span>
      </div>
    </div>
  );
};
