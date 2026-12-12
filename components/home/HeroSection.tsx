'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ScanLine } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';
import StudioMarquee from '@/components/home/StudioMarquee';

interface HeroSectionProps {
  content: IPageContentData;
}

export const HeroSection = ({ content }: HeroSectionProps) => {
  const revealRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!revealRef.current) return;
    const rect = revealRef.current.getBoundingClientRect();
    revealRef.current.style.setProperty('--rx', `${e.clientX - rect.left}px`);
    revealRef.current.style.setProperty('--ry', `${e.clientY - rect.top}px`);
  };

  const rawHeading = content.homeHeroHeading ?? 'Modern Web Engineering, Built to Convert.';
  const words = rawHeading.trim().split(/\s+/);
  const splitIndex = words.length > 3 ? words.length - 3 : Math.max(0, words.length - 1);
  const leadHeading = words.slice(0, splitIndex).join(' ');
  const accentHeading = words.slice(splitIndex).join(' ');

  return (
    <section className="relative pt-24 sm:pt-28 md:min-h-screen md:flex md:flex-col md:justify-between overflow-hidden bg-[#09090d] text-white">
      {/* Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />

      {/* Lightweight Ambient Aura */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 55% at 76% 42%, rgba(139,92,246,0.18), rgba(244,63,94,0.1) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 my-auto pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Pure Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-zinc-300">
              <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
              </span>
              <span>IllusionTech Studio · Trinidad &amp; Tobago</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[62px] font-extrabold tracking-tight text-white leading-[1.06]">
              {leadHeading ? `${leadHeading} ` : ''}
              <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                {accentHeading}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed">
              {content.homeHeroSubheading ??
                'Surface beauty powered by precision engineering underneath. Custom Next.js websites & web apps at transparent TTD pricing.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                asChild
                size="large"
                className="rounded-full px-7 bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-lg shadow-violet-500/15"
              >
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="large"
                variant="outline-light"
                className="rounded-full px-7 bg-white/5"
              >
                <Link href="#pricing">Build Your Estimate</Link>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                Founding Client Rates Active
              </span>
              <span>·</span>
              <span>From $1,200 TTD</span>
              <span>·</span>
              <span>5–14 Day Launch</span>
            </div>
          </div>

          {/* Right Column: "The Illusion Reveal" Interactive Blueprint Lens (Zero React re-renders) */}
          <div className="lg:col-span-6">
            <div
              ref={revealRef}
              onPointerMove={handlePointerMove}
              className="group/reveal relative h-[320px] sm:h-[420px] lg:h-[460px] rounded-3xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl select-none cursor-crosshair"
              style={{ ['--rx' as string]: '50%', ['--ry' as string]: '50%' }}
            >
              {/* Layer 1: Surface Art */}
              <Image
                src="/images/craft-architecture.jpg"
                alt="IllusionTech surface craft"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

              {/* Layer 2: Underlying Engineered Blueprint (Revealed by Cursor Lens) */}
              <div
                className="pointer-events-none absolute inset-0 bg-[#070b14]/95 opacity-0 group-hover/reveal:opacity-100 transition-opacity duration-300"
                style={{
                  maskImage: 'radial-gradient(150px circle at var(--rx) var(--ry), black 45%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(150px circle at var(--rx) var(--ry), black 45%, transparent 100%)',
                }}
                aria-hidden="true"
              >
                {/* Blueprint Grid */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                {/* Blueprint Wireframe Boxes & Telemetry */}
                <div className="relative h-full p-6 flex flex-col justify-between font-mono text-[11px] text-cyan-300">
                  <div className="flex items-center justify-between border border-cyan-400/30 bg-cyan-500/5 px-3 py-2 rounded-lg">
                    <span>&lt;IllusionEngine version=&quot;2026&quot; /&gt;</span>
                    <span className="text-emerald-400">TTFB: 38ms</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 my-auto">
                    <div className="border border-dashed border-cyan-400/40 rounded-lg p-3 bg-cyan-500/5">
                      <p className="text-cyan-400">UI Layer</p>
                      <p className="text-[10px] text-cyan-200/70 mt-1">React 19 + Motion</p>
                    </div>
                    <div className="border border-dashed border-violet-400/40 rounded-lg p-3 bg-violet-500/5">
                      <p className="text-violet-300">Edge SSR</p>
                      <p className="text-[10px] text-violet-200/70 mt-1">Next.js 16 App</p>
                    </div>
                    <div className="border border-dashed border-rose-400/40 rounded-lg p-3 bg-rose-500/5">
                      <p className="text-rose-300">Data + AI</p>
                      <p className="text-[10px] text-rose-200/70 mt-1">Mongo + Gemini</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border border-cyan-400/30 bg-cyan-500/5 px-3 py-2 rounded-lg">
                    <span>CWV: 99/100</span>
                    <span>SEO: Schema.org Ready</span>
                  </div>
                </div>
              </div>

              {/* Subtle Bottom Caption */}
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-white/90">
                  <ScanLine className="w-3.5 h-3.5 text-cyan-400" />
                  Hover to reveal blueprint
                </span>
                <span className="hidden sm:inline-block text-[11px] font-mono text-white/70">
                  Surface × Structure
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Marquee at the Bottom of the Hero */}
      <div className="relative z-10 w-full mt-auto border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <StudioMarquee />
      </div>
    </section>
  );
};
