'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';
import StudioMarquee from '@/components/home/StudioMarquee';

interface HeroSectionProps {
  content: IPageContentData;
}

export const HeroSection = ({ content }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty('--rx', `${e.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--ry', `${e.clientY - rect.top}px`);
  };

  const rawHeading = content.homeHeroHeading ?? 'Modern Web Engineering, Built to Convert.';
  const words = rawHeading.trim().split(/\s+/);
  const splitIndex = words.length > 3 ? words.length - 3 : Math.max(0, words.length - 1);
  const leadHeading = words.slice(0, splitIndex).join(' ');
  const accentHeading = words.slice(splitIndex).join(' ');

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      style={{ ['--rx' as string]: '65%', ['--ry' as string]: '42%' }}
      className="group/hero relative pt-20 sm:pt-28 md:min-h-screen md:flex md:flex-col md:justify-between overflow-hidden bg-[#09090d] text-white"
    >
      {/* Bespoke Fluted Architectural Glass Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-backdrop-v4.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
        {/* Left-weighted editorial scrim so typography stays crisp while right architecture glows */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090d]/85 via-[#09090d]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-[#09090d]/35" />
      </div>

      {/* Full-Canvas Interactive Optical Lens (Desktop hover only — zero mobile GPU cost) */}
      <div
        className="hidden md:block pointer-events-none absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(280px circle at var(--rx) var(--ry), rgba(56,189,248,0.12), rgba(139,92,246,0.08) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <div
        className="hidden md:block pointer-events-none absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(220px circle at var(--rx) var(--ry), black 15%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(220px circle at var(--rx) var(--ry), black 15%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Main Editorial Content */}
      <div className="container relative z-10 my-auto py-5 sm:py-12">
        <div className="max-w-3xl">
          {/* Studio Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] md:bg-white/[0.06] md:backdrop-blur-md px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-mono text-zinc-200 whitespace-nowrap"
          >
            <span className="relative h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
              <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="sm:hidden">2 Founding Slots · T&amp;T</span>
            <span className="hidden sm:inline">2 Founding Slots Open · Trinidad &amp; Tobago</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-[2rem] sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight text-white leading-[1.06] sm:leading-[1.03]"
          >
            {leadHeading ? `${leadHeading} ` : ''}
            <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
              {accentHeading}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 sm:mt-5 max-w-xl text-sm sm:text-lg text-zinc-300 leading-relaxed"
          >
            {content.homeHeroSubheading ??
              'Surface beauty powered by precision engineering underneath. Custom Next.js websites & web apps at transparent TTD pricing.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3.5"
          >
            <Button
              asChild
              size="default"
              className="rounded-full px-5 sm:px-7 h-10 sm:h-12 text-xs sm:text-sm bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-lg shadow-violet-500/20"
            >
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-1.5 sm:ml-2 h-3.5 w-3.5 sm:h-4 sm:w-4 animate-arrow-nudge" />
              </Link>
            </Button>
            <Button
              asChild
              size="default"
              variant="outline-light"
              className="rounded-full px-5 sm:px-7 h-10 sm:h-12 text-xs sm:text-sm bg-white/[0.08] md:bg-white/[0.06] md:backdrop-blur-md border-white/20 hover:bg-white/10"
            >
              <Link href="#pricing">Explore Packages</Link>
            </Button>
          </motion.div>

          {/* Hairline Studio Proof Strip (No Cluttered Boxes) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-16 pt-4 sm:pt-6 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-8 max-w-2xl"
          >
            <div>
              <p className="text-base sm:text-2xl font-bold tracking-tight text-white">0.4s</p>
              <p className="mt-0.5 text-[10px] sm:text-xs font-mono text-zinc-400">
                First Contentful Paint
              </p>
            </div>
            <div className="border-l border-white/10 pl-3 sm:pl-8">
              <p className="text-base sm:text-2xl font-bold tracking-tight text-white">$1,200 TTD</p>
              <p className="mt-0.5 text-[10px] sm:text-xs font-mono text-zinc-400">
                Transparent Starting Rate
              </p>
            </div>
            <div className="border-l border-white/10 pl-3 sm:pl-8">
              <p className="text-base sm:text-2xl font-bold tracking-tight text-white">5–14 Days</p>
              <p className="mt-0.5 text-[10px] sm:text-xs font-mono text-zinc-400">
                Design to Live Launch
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Pinned Marquee at the Bottom of the Hero */}
      <div className="relative z-10 w-full mt-auto border-t border-white/10 bg-[#09090d]/85 md:bg-black/35 md:backdrop-blur-md">
        <StudioMarquee />
      </div>
    </section>
  );
};
