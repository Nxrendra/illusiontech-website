'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const CHAPTERS = [
  {
    id: 'brand',
    num: '01',
    tag: 'Brand & Presence',
    title: 'First impressions that feel effortless.',
    desc: 'We craft fast, mobile-first websites tailored to your brand—no sluggish WordPress themes, no generic templates, and direct WhatsApp lead capture built in.',
    highlights: ['Next.js 16 + TypeScript', 'Mobile-First Craft', '5–14 Day Delivery'],
    image: '/images/craft-mobile.jpg',
    alt: 'Mobile-first glass UI composition',
    href: '/services/web-development',
  },
  {
    id: 'commerce',
    num: '02',
    tag: 'Commerce & Scale',
    title: 'Storefronts & systems built for Trinidad & Tobago.',
    desc: 'Accept credit cards, WiPay, or bank transfers with a clean product & order dashboard—backed by transparent TTD pricing and 100% code ownership.',
    highlights: ['WiPay & Stripe Ready', 'Product & Order Admin', 'Transparent TTD Quotes'],
    image: '/images/studio-showcase.jpg',
    alt: 'Custom web dashboard showcase',
    href: '/services',
  },
  {
    id: 'systems',
    num: '03',
    tag: 'Custom Platforms & AI',
    title: 'Bespoke software around how you actually work.',
    desc: 'From booking engines and client portals to AI sales assistants and workflow automation—we engineer tools that save hours every week.',
    highlights: ['Role-Based Portals', 'AI & API Automation', 'Optional $250/mo Care'],
    image: '/images/tech-image2.jpeg',
    alt: 'Custom engineering and automation',
    href: '/services/automation',
  },
] as const;

export default function EditorialChapters() {
  const [activeId, setActiveId] = useState<(typeof CHAPTERS)[number]['id']>('brand');
  const active = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];

  return (
    <section className="py-16 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              What We Craft
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Three disciplines. One cohesive studio.
            </h2>
          </div>

          {/* 01 / 02 / 03 Discipline Selector */}
          <div className="flex flex-wrap gap-2">
            {CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeId;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveId(chapter.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-mono transition-all ${
                    isSelected
                      ? 'border-foreground bg-foreground text-background font-semibold shadow-sm'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30'
                  }`}
                >
                  <span>{chapter.num}</span>
                  <span className="hidden sm:inline">{chapter.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single 1-Screen Interactive Spread */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-mono font-bold text-accent">{active.num}</span>
                <span className="h-px w-8 bg-border" />
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {active.tag}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-4">
                {active.title}
              </h3>

              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                {active.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-7">
                {active.highlights.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono px-3 py-1.5 rounded-full border border-border bg-muted/50 text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href={active.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                Explore {active.tag} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="group relative h-[280px] sm:h-[380px] rounded-3xl overflow-hidden border border-border bg-card shadow-lg">
                <Image
                  src={active.image}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-xs font-mono font-bold px-3 py-1 rounded-full bg-black/55 text-white backdrop-blur-md border border-white/15">
                  {active.num} / {active.tag}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
