'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const CHAPTERS = [
  {
    num: '01',
    tag: 'Brand & Presence',
    title: 'First impressions that feel effortless.',
    desc: 'We craft fast, mobile-first websites tailored to your brand—no sluggish WordPress themes, no generic templates, and direct WhatsApp lead capture built in.',
    highlights: ['Next.js 16 + TypeScript', 'Mobile-First Craft', '5–14 Day Delivery'],
    image: '/images/craft-mobile.jpg',
    alt: 'Mobile-first glass UI composition',
    href: '/services/web-development',
    reverse: false,
  },
  {
    num: '02',
    tag: 'Commerce & Scale',
    title: 'Storefronts & systems built for Trinidad & Tobago.',
    desc: 'Accept credit cards, WiPay, or bank transfers with a clean product & order dashboard—backed by transparent TTD pricing and 100% code ownership.',
    highlights: ['WiPay & Stripe Ready', 'Product & Order Admin', 'Transparent TTD Quotes'],
    image: '/images/studio-showcase.jpg',
    alt: 'Custom web dashboard showcase',
    href: '/services',
    reverse: true,
  },
  {
    num: '03',
    tag: 'Custom Platforms & AI',
    title: 'Bespoke software around how you actually work.',
    desc: 'From booking engines and client portals to AI sales assistants and workflow automation—we engineer tools that save hours every week.',
    highlights: ['Role-Based Portals', 'AI & API Automation', 'Optional $250/mo Care'],
    image: '/images/tech-image2.jpeg',
    alt: 'Custom engineering and automation',
    href: '/services/automation',
    reverse: false,
  },
];

export default function EditorialChapters() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container space-y-20 md:space-y-28">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            What We Craft
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Three disciplines. One cohesive studio.
          </h2>
        </div>

        {CHAPTERS.map((chapter) => (
          <div
            key={chapter.num}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
          >
            {/* Copy Column */}
            <div className={`lg:col-span-6 ${chapter.reverse ? 'lg:order-2' : ''}`}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-mono font-bold text-accent">{chapter.num}</span>
                <span className="h-px w-8 bg-border" />
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {chapter.tag}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-4">
                {chapter.title}
              </h3>

              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                {chapter.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-7">
                {chapter.highlights.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono px-3 py-1.5 rounded-full border border-border bg-muted/50 text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href={chapter.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                Explore {chapter.tag} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Visual Column */}
            <div className={`lg:col-span-6 ${chapter.reverse ? 'lg:order-1' : ''}`}>
              <div className="group relative h-[280px] sm:h-[360px] rounded-3xl overflow-hidden border border-border bg-card shadow-lg">
                <Image
                  src={chapter.image}
                  alt={chapter.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-xs font-mono font-bold px-3 py-1 rounded-full bg-black/55 text-white backdrop-blur-md border border-white/15">
                  {chapter.num} / {chapter.tag}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
