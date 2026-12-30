'use client';

import { useState } from 'react';

const ITEMS = [
  'Custom-Built Websites',
  'Transparent TTD Pricing',
  'Designed for Every Phone',
  'Direct WhatsApp Leads',
  'WiPay & Card Payments',
  'Launch in 5–14 Days',
  '100% Ownership, Zero Templates',
];

export default function StudioMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isPaused}
      aria-label={isPaused ? 'Resume studio highlights banner' : 'Pause studio highlights banner'}
      onClick={() => setIsPaused((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsPaused((prev) => !prev);
        }
      }}
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
      className="py-2.5 sm:py-3.5 overflow-hidden select-none cursor-pointer"
    >
      <div
        className="animate-studio-marquee items-center gap-6 sm:gap-8"
        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
      >
        {[...ITEMS, ...ITEMS].map((label, idx) => (
          <div
            key={idx}
            className="flex items-center gap-6 sm:gap-8 text-xs sm:text-[13px] font-medium tracking-wide text-zinc-300/90 whitespace-nowrap"
          >
            <span>{label}</span>
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                isPaused ? 'bg-amber-400/80' : 'bg-rose-400/80'
              }`}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
