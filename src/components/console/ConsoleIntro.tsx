import React, { useState, useEffect } from 'react';

export const ConsoleIntro: React.FC = () => {
  const [displayName, setDisplayName] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('pranav_console_name') || 'Pranav';
    }
    return 'Pranav';
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem('pranav_console_name', displayName);
  }, [displayName]);

  return (
    <div className="w-full max-w-[850px] mx-auto text-center px-4 pt-4 sm:pt-8 pb-4">
      {/* Availability Status Pill */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 mb-5 max-w-full">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        <span className="sm:hidden truncate">Available for Roles · SRM IST 9.47 GPA</span>
        <span className="hidden sm:inline">Available for SWE, AI/ML & Full-Stack Roles · SRM IST 9.47 GPA</span>
      </div>

      {/* Main Headline with Editable Name */}
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
        Hi, I'm{' '}
        {isEditing ? (
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            onBlur={() => setIsEditing(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setIsEditing(false);
            }}
            autoFocus
            className="bg-transparent border-b-2 border-[#E4A5CA] text-[#E4A5CA] outline-none text-center max-w-[180px] sm:max-w-[280px]"
          />
        ) : (
          <span
            onClick={() => setIsEditing(true)}
            className="text-[#E4A5CA] cursor-pointer hover:underline decoration-dashed underline-offset-8"
            title="Click to personalize name"
          >
            {displayName}
          </span>
        )}
      </h1>

      {/* Intro Subtitle */}
      <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
        Computer Science student at SRM Institute of Science & Tech (9.47 GPA).
        Building autonomous Docker-sandboxed agents, hybrid vector retrieval engines, and computer vision models.
      </p>
    </div>
  );
};
