import React from 'react';

export const ConsoleTicker: React.FC = () => {
  const items = [
    'Trusted by 30 brands',
    '50 apps built',
    'SRM IST 9.47 GPA',
    '100% Pass@Final Coding Agent',
    '0.816 NASA AI4Mars mIoU',
    '53+ Pytest & Vitest Suites',
    'Live on Railway Cloud',
  ];

  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-white/[0.02] py-3.5 my-8 sm:my-12">
      <div className="flex items-center gap-8 whitespace-nowrap animate-ticker font-mono text-xs sm:text-sm text-neutral-400">
        {[...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span className="hover:text-white transition-colors">{text}</span>
            <span className="text-[#EC6426] text-xs">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
