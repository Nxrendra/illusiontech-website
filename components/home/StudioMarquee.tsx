'use client';

const ITEMS = [
  'Custom Next.js Engineering',
  'Trinidad & Tobago TTD Pricing',
  'Mobile-First Interfaces',
  'WhatsApp & Lead Automation',
  'WiPay & Stripe Ready',
  '5–14 Day Launch Turnaround',
  'Zero Bloated Templates',
];

export default function StudioMarquee() {
  return (
    <div className="border-b border-border/60 bg-muted/30 py-3.5 overflow-hidden select-none">
      <div className="animate-studio-marquee items-center gap-8">
        {[...ITEMS, ...ITEMS].map((label, idx) => (
          <div key={idx} className="flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-muted-foreground whitespace-nowrap">
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

