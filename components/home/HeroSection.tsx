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
      {/* Bespoke Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-backdrop-v3.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090d]/25 via-[#09090d]/35 to-[#09090d]" />
      </div>

      {/* Centered Radial Brand Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 45% at 50% 30%, rgba(139,92,246,0.2), rgba(244,63,94,0.1) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 my-auto pb-8 sm:pb-10">
        {/* Centered Editorial Statement */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-zinc-300">
            <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
              <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
            </span>
            <span>IllusionTech Studio · Trinidad &amp; Tobago</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06]">
            {leadHeading ? `${leadHeading} ` : ''}
            <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              {accentHeading}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed">
            {content.homeHeroSubheading ??
              'Surface beauty powered by precision engineering underneath. Custom Next.js websites & web apps at transparent TTD pricing.'}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="default"
              className="rounded-full px-7 sm:h-11 bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-lg shadow-violet-500/15"
            >
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="default"
              variant="outline-light"
              className="rounded-full px-7 sm:h-11 bg-white/5"
            >
              <Link href="#pricing">Build Your Estimate</Link>
            </Button>
          </div>
        </div>

        {/* Wide Horizontal "Illusion Reveal" Stage Below */}
        <div
          ref={revealRef}
          onPointerMove={handlePointerMove}
          className="group/reveal relative mt-8 sm:mt-10 max-w-5xl mx-auto h-[220px] sm:h-[255px] lg:h-[280px] rounded-3xl overflow-hidden border border-white/20 bg-[#0a0d16]/65 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.55)] select-none cursor-crosshair"
          style={{ ['--rx' as string]: '50%', ['--ry' as string]: '50%' }}
        >
          {/* Layer 1: Live Translucent Studio UI Showcase */}
          <div className="relative h-full p-4 sm:p-5 pb-12 flex flex-col justify-between bg-gradient-to-br from-white/[0.06] via-transparent to-violet-500/[0.06]">
            {/* Browser Chrome */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-mono text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>illusiontech.dev · Live Production Build</span>
              </div>
              <span className="hidden sm:inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                CWV 99/100
              </span>
            </div>

            {/* Bento UI Preview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto pt-3">
              {/* Primary Client Showcase Card */}
              <div className="sm:col-span-2 rounded-2xl border border-white/15 bg-white/[0.05] p-3.5 sm:p-4 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-rose-500/25 via-violet-500/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-300">
                    Bespoke Web Experience
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">0.4s FCP</span>
                </div>
                <div className="mt-2">
                  <p className="text-sm sm:text-base font-bold text-white tracking-tight">
                    Crafted interfaces that turn visitors into WhatsApp &amp; web leads.
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-rose-500 to-violet-500 px-3 py-1 text-[10px] font-semibold text-white shadow-sm">
                      Launch in 5–14 Days
                    </span>
                    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-mono text-zinc-300">
                      TTD Transparent Pricing
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Telemetry Stack */}
              <div className="hidden sm:flex flex-col gap-3">
                <div className="flex-1 rounded-2xl border border-white/15 bg-white/[0.04] p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>STACK</span>
                    <span className="text-violet-300">v16</span>
                  </div>
                  <p className="text-xs font-semibold text-white">Next.js + Edge SSR</p>
                </div>
                <div className="flex-1 rounded-2xl border border-white/15 bg-white/[0.04] p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>CONVERSION</span>
                    <span className="text-emerald-400">Active</span>
                  </div>
                  <p className="text-xs font-semibold text-white">WhatsApp + AI Intake</p>
                </div>
              </div>
            </div>
          </div>

          {/* Layer 2: Underlying Engineered Blueprint (Revealed by Cursor Lens) */}
          <div
            className="pointer-events-none absolute inset-0 bg-[#070b14]/95 opacity-0 group-hover/reveal:opacity-100 transition-opacity duration-300"
            style={{
              maskImage: 'radial-gradient(170px circle at var(--rx) var(--ry), black 45%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(170px circle at var(--rx) var(--ry), black 45%, transparent 100%)',
            }}
            aria-hidden="true"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative h-full p-5 sm:p-6 flex flex-col justify-between font-mono text-[11px] text-cyan-300">
              <div className="flex items-center justify-between border border-cyan-400/30 bg-cyan-500/5 px-3 py-1.5 rounded-lg">
                <span>&lt;IllusionEngine version=&quot;2026&quot; /&gt;</span>
                <span className="text-emerald-400">TTFB: 38ms · CWV: 99/100</span>
              </div>
              <div className="grid grid-cols-3 gap-3 my-auto max-w-2xl mx-auto w-full">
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
              <div className="flex items-center justify-between border border-cyan-400/30 bg-cyan-500/5 px-3 py-1.5 rounded-lg">
                <span>From $1,200 TTD · 5–14 Day Launch</span>
                <span>SEO: Schema.org Ready</span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-white/90">
              <ScanLine className="w-3.5 h-3.5 text-cyan-400" />
              Hover across canvas to reveal blueprint
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono text-white/75">
              From $1,200 TTD · Founding Client Rates
            </span>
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
