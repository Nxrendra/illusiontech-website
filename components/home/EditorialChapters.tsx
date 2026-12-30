'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CHAPTERS = [
  {
    id: 'brand',
    num: '01',
    tag: 'Brand & Presence',
    title: 'First impressions that feel effortless.',
    desc: 'Fast, mobile-first websites tailored to your brand—no sluggish WordPress themes, no generic templates, and direct WhatsApp lead capture built in.',
    highlights: ['Next.js 16 + TypeScript', 'Mobile-First Craft', '5–14 Day Delivery'],
    image: '/images/craft-mobile.jpg',
    alt: 'Mobile-first glass UI composition',
    href: '/services/web-development',
  },
  {
    id: 'commerce',
    num: '02',
    tag: 'Commerce & Scale',
    title: 'Storefronts built for Trinidad & Tobago.',
    desc: 'Accept cards, WiPay, or bank transfers with a clean product & order dashboard—backed by transparent TTD pricing and 100% code ownership.',
    highlights: ['WiPay & Stripe Ready', 'Product & Order Admin', 'Transparent TTD'],
    image: '/images/studio-showcase.jpg',
    alt: 'Custom web dashboard showcase',
    href: '/services',
  },
  {
    id: 'systems',
    num: '03',
    tag: 'Custom Platforms & AI',
    title: 'Bespoke software around how you work.',
    desc: 'Booking engines, client portals, AI sales assistants, and workflow automation engineered to save you hours every week.',
    highlights: ['Role-Based Portals', 'AI & API Automation', 'Optional $250/mo Care'],
    image: '/images/tech-image2.jpeg',
    alt: 'Custom engineering and automation',
    href: '/services/automation',
  },
] as const;

export default function EditorialChapters() {
  const [activeId, setActiveId] = useState<(typeof CHAPTERS)[number]['id']>('brand');

  return (
    <section className="py-14 md:py-20 min-h-[100lvh] flex flex-col justify-center bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 md:mb-10 will-change-transform"
        >
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1.5">
              What We Craft
            </p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Three disciplines. One cohesive studio.
            </h2>
          </div>
          <p className="hidden md:block text-xs font-mono text-muted-foreground">
            Click or hover a panel to expand
          </p>
        </motion.div>

        {/* Mobile-Native Layout: Compact Segmented Tabs + Single Unclipped Showcase Card */}
        {(() => {
          const activeChapter = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];
          return (
            <div className="md:hidden space-y-3">
              <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-muted/60 p-1 border border-border">
                {CHAPTERS.map((chapter) => {
                  const selected = chapter.id === activeId;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveId(chapter.id)}
                      className={`rounded-xl px-2 py-2 text-[11px] font-mono font-semibold transition-colors truncate ${
                        selected
                          ? 'bg-background text-foreground shadow-sm border border-border/60'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {chapter.num} · {chapter.tag.split(' ')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-border bg-zinc-950 min-h-[300px] flex flex-col justify-between p-4 text-white">
                <Image
                  src={activeChapter.image}
                  alt={activeChapter.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-white/15 border border-white/20">
                    {activeChapter.num} / {activeChapter.tag}
                  </span>
                  <Link
                    href={activeChapter.href}
                    className="inline-flex items-center gap-1 text-[11px] font-mono px-3 py-1 rounded-full bg-white text-zinc-950 font-semibold"
                  >
                    Explore <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="relative z-10 mt-auto pt-8">
                  <h3 className="text-lg font-bold tracking-tight mb-1.5">
                    {activeChapter.title}
                  </h3>
                  <p className="text-xs text-zinc-200 leading-relaxed mb-3">
                    {activeChapter.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeChapter.highlights.map((item) => (
                      <span
                        key={item}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/15 border border-white/20 text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Desktop Expanding Visual Accordion Strips */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex flex-row gap-3.5 h-[450px] lg:h-[480px] [contain:layout_paint] will-change-transform"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeId;
            return (
              <div
                key={chapter.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveId(chapter.id)}
                onMouseEnter={() => setActiveId(chapter.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(chapter.id);
                  }
                }}
                className={`group relative rounded-2xl md:rounded-3xl overflow-hidden border cursor-pointer transition-[flex] duration-500 ease-out focus:outline-none ${
                  isActive
                    ? 'md:flex-[3.4] min-h-[220px] md:min-h-0 border-accent/50 shadow-xl'
                    : 'md:flex-1 min-h-[68px] md:min-h-0 border-border hover:border-foreground/30'
                }`}
              >
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`object-cover transition-transform duration-700 ease-out will-change-transform ${
                    isActive ? 'scale-100' : 'scale-105'
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/90 via-black/45 to-black/15'
                      : 'bg-black/60 group-hover:bg-black/45'
                  }`}
                />

                {/* Top Index Badge */}
                <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-black/45 border border-white/20">
                      {chapter.num} / {chapter.tag}
                    </span>
                    {isActive && (
                      <Link
                        href={chapter.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-mono px-3 py-1 rounded-full bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-colors"
                      >
                        Explore <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>

                  {/* Expanded Content */}
                  {isActive ? (
                    <div className="max-w-lg mt-auto pt-4">
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight mb-2">
                        {chapter.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed mb-4">
                        {chapter.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {chapter.highlights.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-black/40 border border-white/20 text-white/95"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="hidden md:flex items-end justify-start mt-auto">
                      <p className="text-sm font-semibold text-white/90 tracking-tight">
                        {chapter.tag}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
