'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  SlidersHorizontal,
  Palette,
  Gauge,
  MoveHorizontal,
  CheckCircle2,
  Zap,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

type TabId = 'slider' | 'mood' | 'speed';

const MOOD_PRESETS = [
  {
    id: 'indigo',
    name: 'Modern SaaS',
    accent: 'bg-blue-600',
    ring: 'ring-blue-500',
    badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    surface: 'from-blue-500/10 via-indigo-500/5 to-transparent',
    headline: 'Scale your bookings on autopilot.',
    cta: 'Book Demo',
  },
  {
    id: 'emerald',
    name: 'Eco & Wellness',
    accent: 'bg-emerald-600',
    ring: 'ring-emerald-500',
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    surface: 'from-emerald-500/10 via-teal-500/5 to-transparent',
    headline: 'Fresh, local products delivered daily.',
    cta: 'Shop Now',
  },
  {
    id: 'amber',
    name: 'Luxury & Hospitality',
    accent: 'bg-amber-600',
    ring: 'ring-amber-500',
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    surface: 'from-amber-500/10 via-orange-500/5 to-transparent',
    headline: 'Curated island experiences, effortlessly.',
    cta: 'Reserve Spot',
  },
  {
    id: 'violet',
    name: 'Creative Studio',
    accent: 'bg-violet-600',
    ring: 'ring-violet-500',
    badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    surface: 'from-violet-500/10 via-fuchsia-500/5 to-transparent',
    headline: 'Bold digital experiences that stand out.',
    cta: 'Start Project',
  },
] as const;

export default function InteractivePlayground() {
  const [activeTab, setActiveTab] = useState<TabId>('slider');
  const [sliderPos, setSliderPos] = useState(52);
  const [activeMood, setActiveMood] = useState<(typeof MOOD_PRESETS)[number]>(MOOD_PRESETS[0]);
  const [speedFlags, setSpeedFlags] = useState({
    nextjs: true,
    images: true,
    cleanCode: true,
  });

  const performanceScore =
    52 +
    (speedFlags.nextjs ? 20 : 0) +
    (speedFlags.images ? 15 : 0) +
    (speedFlags.cleanCode ? 13 : 0);

  const loadSeconds = (
    4.6 -
    (speedFlags.nextjs ? 1.8 : 0) -
    (speedFlags.images ? 1.3 : 0) -
    (speedFlags.cleanCode ? 1.0 : 0)
  ).toFixed(1);

  return (
    <section className="py-20 md:py-24 bg-muted/30 border-y border-border/60">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Studio Lab
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Play with what we build.
            </h2>
            <p className="mt-2 text-muted-foreground text-sm sm:text-base">
              Test our before/after craft, switch live brand moods, or simulate page speed—right here.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="inline-flex rounded-full border border-border bg-card p-1 shadow-sm self-start">
            <button
              type="button"
              onClick={() => setActiveTab('slider')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'slider'
                  ? 'bg-foreground text-background shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Before / After
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mood')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'mood'
                  ? 'bg-foreground text-background shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              Brand Moods
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('speed')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === 'speed'
                  ? 'bg-foreground text-background shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Gauge className="w-3.5 h-3.5" />
              Speed Lab
            </button>
          </div>
        </div>

        {/* Interactive Stage */}
        <div className="rounded-3xl border border-border bg-card p-5 sm:p-8 shadow-lg overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'slider' && (
              <motion.div
                key="slider"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-4">
                  <span>← Drag slider to compare</span>
                  <span>2015 Template vs. IllusionTech 2026</span>
                </div>

                <div className="relative h-[340px] sm:h-[380px] rounded-2xl border border-border overflow-hidden select-none bg-background">
                  {/* Right / Underlay: Modern IllusionTech 2026 Build */}
                  <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-background via-background to-accent/10">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold">
                        IllusionTech 2026 • 0.4s Load
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">99/100 Lighthouse</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center my-auto">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                          Clean hierarchy. Instant conversion.
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Custom React UI, crisp typography, and direct WhatsApp + quote flows built for mobile.
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-4 py-2 text-xs font-semibold">
                          Get Started <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className="hidden md:block relative rounded-xl overflow-hidden border border-border shadow-md h-44 bg-muted">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/studio-showcase.jpg"
                          alt="Modern IllusionTech UI showcase"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Left / Clipped Overlay: Old Template */}
                  <div
                    className="absolute inset-0 bg-zinc-200 dark:bg-zinc-900 p-6 sm:p-10 flex flex-col justify-between border-r-2 border-accent"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono px-2.5 py-1 rounded bg-red-500/15 text-red-600 dark:text-red-400 font-semibold">
                        Old Template • 4.8s Load
                      </span>
                      <span className="text-xs font-mono text-zinc-500">54/100 Lighthouse</span>
                    </div>

                    <div className="my-auto max-w-md space-y-3 opacity-80">
                      <div className="h-6 w-48 bg-zinc-400/50 rounded" />
                      <h3 className="text-xl sm:text-2xl font-serif text-zinc-700 dark:text-zinc-300">
                        Welcome to Our Company Website!
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                        Cluttered sidebars, heavy WordPress plugins, tiny unclickable buttons on phones, and no clear pricing.
                      </p>
                      <div className="flex gap-2">
                        <span className="px-3 py-1.5 bg-zinc-400/60 text-zinc-800 dark:text-zinc-200 text-xs rounded">
                          Submit Form
                        </span>
                        <span className="px-3 py-1.5 bg-zinc-400/40 text-zinc-700 dark:text-zinc-300 text-xs rounded">
                          Read More...
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Handle */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-accent pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-accent text-accent-foreground shadow-lg flex items-center justify-center border-2 border-background">
                      <MoveHorizontal className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Range Input Overlay */}
                  <input
                    type="range"
                    min={10}
                    max={90}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Compare old template versus modern IllusionTech design"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  />
                </div>
              </motion.div>
            )}

            {activeTab === 'mood' && (
              <motion.div
                key="mood"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Pick a Brand Personality
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {MOOD_PRESETS.map((mood) => {
                      const active = mood.id === activeMood.id;
                      return (
                        <button
                          key={mood.id}
                          type="button"
                          onClick={() => setActiveMood(mood)}
                          className={`rounded-xl border p-3 text-left transition-all ${
                            active
                              ? `border-transparent ring-2 ${mood.ring} bg-muted/60 font-semibold`
                              : 'border-border hover:border-foreground/30'
                          }`}
                        >
                          <span className={`inline-block w-3 h-3 rounded-full ${mood.accent} mr-2`} />
                          <span className="text-xs sm:text-sm text-foreground">{mood.name}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground pt-2">
                    Every IllusionTech build is custom-styled around your industry—never a cookie-cutter theme.
                  </p>
                </div>

                {/* Live Mini Preview */}
                <div className="lg:col-span-7">
                  <div
                    className={`rounded-2xl border border-border bg-gradient-to-br ${activeMood.surface} p-6 sm:p-8 transition-all duration-300`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono font-bold text-foreground">YOURBRAND.TT</span>
                      <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full ${activeMood.badge}`}>
                        {activeMood.name}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight max-w-md">
                      {activeMood.headline}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-md">
                      Tailored layout, crisp contrast, and instant mobile responsiveness included.
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <span className={`inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-white ${activeMood.accent}`}>
                        {activeMood.cta}
                      </span>
                      <Link href="/contact" className="text-xs font-mono text-muted-foreground hover:text-foreground underline">
                        Build this for me →
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'speed' && (
              <motion.div
                key="speed"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                <div className="md:col-span-7 space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Toggle Optimizations We Include
                  </p>
                  {[
                    {
                      key: 'nextjs' as const,
                      label: 'Next.js App Router + Edge Caching',
                      desc: 'Instant page transitions & server-rendered SEO.',
                    },
                    {
                      key: 'images' as const,
                      label: 'Modern Image & Font Optimization',
                      desc: 'Zero layout shift and compressed WebP/AVIF assets.',
                    },
                    {
                      key: 'cleanCode' as const,
                      label: 'Zero Heavy Plugin Bloat',
                      desc: 'Only clean TypeScript & Tailwind—no sluggish page builders.',
                    },
                  ].map((item) => {
                    const enabled = speedFlags[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() =>
                          setSpeedFlags((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                        }
                        className={`w-full flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                          enabled
                            ? 'border-emerald-500/40 bg-emerald-500/5'
                            : 'border-border bg-background/50 opacity-70'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                            enabled ? 'text-emerald-500' : 'text-muted-foreground'
                          }`}
                        />
                        <div>
                          <p className="text-sm font-semibold text-foreground">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="md:col-span-5 rounded-2xl border border-border bg-muted/50 p-6 text-center">
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Simulated Performance
                  </p>
                  <div className="my-4 inline-flex h-28 w-28 items-center justify-center rounded-full border-4 border-emerald-500/60 bg-background shadow-inner">
                    <span className="text-4xl font-extrabold font-mono text-foreground">
                      {performanceScore}
                    </span>
                  </div>
                  <p className="text-sm font-mono text-muted-foreground flex items-center justify-center gap-1.5">
                    <Zap className="w-4 h-4 text-emerald-500" />
                    Est. Load Time: <strong className="text-foreground">{loadSeconds}s</strong>
                  </p>
                  <Button asChild size="sm" className="mt-5 rounded-full px-5">
                    <Link href="/contact">Get a Fast Site</Link>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

