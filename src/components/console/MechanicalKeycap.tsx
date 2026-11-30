import React from 'react';
import { KeycapConfig } from './types';

interface MechanicalKeycapProps {
  config: KeycapConfig;
  index: number;
  isIdleWave: boolean;
  onHoverStart: (config: KeycapConfig) => void;
  onHoverEnd: () => void;
  onClick: (config: KeycapConfig) => void;
}

export const MechanicalKeycap: React.FC<MechanicalKeycapProps> = ({
  config,
  index,
  isIdleWave,
  onHoverStart,
  onHoverEnd,
  onClick,
}) => {
  const { coords, bgHex, baseHex, inkHex, letter, sublabel, size } = config;

  const handleTouch = () => {
    onHoverStart(config);
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(15);
      } catch {
        // Ignore vibration errors if blocked
      }
    }
  };

  return (
    <div
      className="absolute cursor-pointer select-none group touch-manipulation before:absolute before:-inset-2 sm:before:inset-0"
      style={{
        left: `${coords.leftPercent}%`,
        top: `${coords.topPercent}%`,
        width: `${coords.widthPercent}%`,
        height: `${coords.heightPercent}%`,
        transform: 'rotate(-3.2deg) skewX(4.8deg)',
        transformOrigin: 'center center',
      }}
      onMouseEnter={() => onHoverStart(config)}
      onMouseLeave={onHoverEnd}
      onFocus={() => onHoverStart(config)}
      onBlur={onHoverEnd}
      onTouchStart={handleTouch}
      onClick={() => onClick(config)}
      role="button"
      tabIndex={0}
      aria-label={`${letter} - ${sublabel}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(config);
        }
      }}
    >
      {/* Switch Well Depth Shadow */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          backgroundColor: '#050608',
          boxShadow: 'inset 0 4px 10px rgba(0, 0, 0, 0.9), 0 2px 4px rgba(0, 0, 0, 0.5)',
        }}
      />

      {/* Key Base / Sidewall */}
      <div
        className="absolute inset-x-0 bottom-0 h-[85%] rounded-xl"
        style={{
          backgroundColor: baseHex,
          boxShadow: '0 8px 12px -2px rgba(0, 0, 0, 0.7)',
        }}
      />

      {/* Spring-Action Key Face */}
      <div
        className={`keycap-face absolute inset-0 rounded-xl flex flex-col justify-between p-1.5 sm:p-2.5 transition-all duration-300 ${
          isIdleWave ? 'animate-key-wave' : ''
        }`}
        style={{
          backgroundColor: bgHex,
          color: inkHex,
          boxShadow: `
            inset 0 1px 1px rgba(255, 255, 255, 0.4),
            inset 0 -2px 4px rgba(0, 0, 0, 0.25),
            0 4px 8px rgba(0, 0, 0, 0.5)
          `,
          animationDelay: `${index * 85}ms`,
        }}
      >
        {/* Subtle Top Specular Sheen */}
        <div
          className="absolute inset-x-1 top-0.5 h-1/3 rounded-t-lg pointer-events-none opacity-40"
          style={{
            background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.6), transparent)',
          }}
        />

        {/* Key Typography */}
        {size === 'bar' ? (
          <div className="relative z-10 w-full h-full flex items-center justify-between px-1.5 sm:px-3">
            <span className="font-sans text-xs sm:text-base font-extrabold leading-none">{letter}</span>
            <span className="font-mono text-[8px] sm:text-xs font-bold tracking-widest uppercase">
              {sublabel}
            </span>
            <span className="text-xs sm:text-sm font-bold opacity-75">↗</span>
          </div>
        ) : (
          <div className="relative z-10 w-full h-full flex flex-col justify-center sm:justify-between items-center sm:items-stretch">
            {/* Primary Character */}
            <div className="flex items-center justify-center sm:justify-between w-full">
              <span
                className={`font-sans font-extrabold leading-none ${
                  size === 'large'
                    ? 'text-sm sm:text-2xl lg:text-3xl'
                    : 'text-[11px] sm:text-lg lg:text-xl'
                }`}
              >
                {letter}
              </span>
              <span className="hidden sm:inline text-[7px] sm:text-[9px] font-mono opacity-50 font-semibold">
                ●
              </span>
            </div>

            {/* Sublabel / Destination (Visible on tablets and desktop) */}
            <div className="hidden sm:block text-[6px] sm:text-[8px] lg:text-[9px] font-mono font-bold tracking-tight uppercase leading-tight truncate">
              {sublabel}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
