// /Users/macbookair/Documents/IllusionTech-Development/app/about/client-page.tsx
'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import {
  ArrowRight,
  Code2,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
  Globe2,
} from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';
import { getIcon } from '@/lib/get-icon';

const defaultCoreBeliefs = [
  {
    icon: <Layers className="w-5 h-5 text-rose-400" />,
    title: 'Craft Over Templates',
    description:
      'Every site is custom-engineered from scratch—no bloated page builders, no recycled themes, and zero clutter.',
  },
  {
    icon: <Zap className="w-5 h-5 text-violet-400" />,
    title: 'Built for Speed & Mobile',
    description:
      'Designed phone-first so your pages load in under a second and convert effortlessly on any screen size.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-sky-400" />,
    title: '100% Ownership & Clarity',
    description:
      'Transparent TTD pricing, 50/50 milestone splits, and complete ownership of your domain and finished code.',
  },
];

const defaultFutureGoals = [
  {
    icon: <Sparkles className="w-5 h-5 text-rose-400" />,
    title: 'Smart Lead & Booking Flows',
    description:
      'Streamlined WhatsApp handoffs, instant quote calculators, and automated intake built right into your website.',
  },
  {
    icon: <Globe2 className="w-5 h-5 text-violet-400" />,
    title: 'Caribbean Commerce & Portals',
    description:
      'Seamless WiPay, card, and bank-transfer checkouts alongside custom client dashboards tailored to how you operate.',
  },
];

interface AboutClientPageProps {
  content: IPageContentData;
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function AboutClientPage({ content }: AboutClientPageProps) {
  const heroRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--rx', `${e.clientX - rect.left}px`);
    heroRef.current.style.setProperty('--ry', `${e.clientY - rect.top}px`);
  };

  const coreBeliefs = content.coreBeliefs?.length
    ? content.coreBeliefs.map((b, i) => {
        const icon = getIcon(b.icon as string);
        return {
          ...b,
          icon: icon ? React.cloneElement(icon, { className: 'w-5 h-5 text-accent' }) : defaultCoreBeliefs[i % 3].icon,
        };
      })
    : defaultCoreBeliefs;

  const futureGoals = content.futureGoals?.length
    ? content.futureGoals.map((g, i) => {
        const icon = getIcon(g.icon as string);
        return {
          ...g,
          icon: icon ? React.cloneElement(icon, { className: 'w-5 h-5 text-accent' }) : defaultFutureGoals[i % 2].icon,
        };
      })
    : defaultFutureGoals;

  return (
    <>
      {/* 1. Full-Bleed Architectural Studio Hero */}
      <section
        ref={heroRef}
        onPointerMove={handlePointerMove}
        style={{ ['--rx' as string]: '65%', ['--ry' as string]: '42%' }}
        className="group/hero relative pt-24 pb-12 sm:pt-32 sm:pb-16 min-h-[82svh] md:min-h-[88vh] flex flex-col justify-center overflow-hidden bg-[#09090d] text-white"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/hero-backdrop-v4.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090d]/90 via-[#09090d]/55 to-[#09090d]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-[#09090d]/40" />
        </div>

        {/* Desktop-only optical lens */}
        <div
          className="hidden md:block pointer-events-none absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(280px circle at var(--rx) var(--ry), rgba(56,189,248,0.12), rgba(139,92,246,0.08) 45%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.04, ease: smoothEase }}
              className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] md:backdrop-blur-sm px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium text-zinc-200 whitespace-nowrap"
            >
              <span className="relative h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
              </span>
              <span>Independent Web Studio · Trinidad &amp; Tobago</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: smoothEase }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06]"
            >
              {content.aboutHeroHeading ?? (
                <>
                  Built to stand out.{' '}
                  <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
                    Engineered to last.
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: smoothEase }}
              className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-lg text-zinc-300 leading-relaxed"
            >
              {content.aboutHeroSubheading ??
                'We are IllusionTech—a focused digital studio crafting fast, custom-coded websites and web apps without traditional agency bloat.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: smoothEase }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3"
            >
              <Button
                asChild
                size="default"
                className="rounded-full px-6 h-10 sm:h-11 text-xs sm:text-sm bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-lg shadow-violet-500/20"
              >
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                variant="outline-light"
                className="rounded-full px-6 h-10 sm:h-11 text-xs sm:text-sm bg-white/[0.08] md:backdrop-blur-sm border-white/20 hover:bg-white/10"
              >
                <Link href="#our-story">Our Story</Link>
              </Button>
            </motion.div>

            {/* Hairline Proof Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38, ease: smoothEase }}
              className="mt-10 sm:mt-14 pt-5 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-8 max-w-2xl"
            >
              <div>
                <p className="text-base sm:text-2xl font-bold text-white">100%</p>
                <p className="mt-0.5 text-[10px] sm:text-xs text-zinc-400">Custom-Built Code</p>
              </div>
              <div className="border-l border-white/10 pl-3 sm:pl-8">
                <p className="text-base sm:text-2xl font-bold text-white">$1,200 TTD</p>
                <p className="mt-0.5 text-[10px] sm:text-xs text-zinc-400">Transparent Starting Rate</p>
              </div>
              <div className="border-l border-white/10 pl-3 sm:pl-8">
                <p className="text-base sm:text-2xl font-bold text-white">5–14 Days</p>
                <p className="mt-0.5 text-[10px] sm:text-xs text-zinc-400">Typical Launch Window</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Our Story & Core Principles */}
      <section id="our-story" className="py-16 sm:py-24 bg-background border-t border-border/60">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
                Our Story &amp; Why
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-[1.08] mb-4">
                {content.aboutStoryHeading ?? 'Technology should empower your business, not hold it back.'}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {content.aboutStorySubheading ??
                  'We started IllusionTech with a simple goal: give local businesses and creators fast, modern websites that used to cost big-agency fees—delivered directly, honestly, and on time.'}
              </p>
            </motion.div>

            <div className="lg:col-span-7 space-y-4">
              {coreBeliefs.map((belief, idx) => (
                <motion.div
                  key={belief.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: smoothEase }}
                  className="group rounded-2xl border border-border bg-card p-5 sm:p-6 transition-colors duration-300 hover:border-accent/40"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-muted border border-border">
                      {belief.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 mb-1">
                        <span className="text-[11px] font-mono text-muted-foreground">0{idx + 1}</span>
                        <h3 className="text-base sm:text-lg font-bold text-card-foreground">{belief.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {belief.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Studio Bento: Websites vs. Web Apps + Pricing Philosophy */}
      <section className="py-16 sm:py-24 bg-zinc-50 dark:bg-zinc-950/60 border-y border-border/60">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="max-w-2xl mb-10"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              How We Work
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              {content.aboutWebAppHeading ?? 'More than a pretty page—systems built to convert.'}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Feature Bento Card with Studio Visual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="lg:col-span-7 rounded-3xl border border-border bg-card overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-accent mb-3">
                  <Code2 className="w-4 h-4" />
                  <span>{content.aboutTechActionHeading ?? 'Modern Web Engineering'}</span>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3">
                  {content.aboutWebAppParagraph1 ??
                    'A static brochure isn’t enough anymore. Your site should actively capture WhatsApp inquiries, showcase your work cleanly on every phone, and scale into bookings or e-commerce whenever you’re ready.'}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {content.aboutTechActionParagraph ??
                    'This very website runs on the same fast architecture we build for clients—giving you instant page transitions, clean SEO foundations, and room to grow.'}
                </p>
              </div>
              <div className="relative h-48 sm:h-56 w-full border-t border-border/60">
                <Image
                  src="/images/studio-showcase.jpg"
                  alt="IllusionTech custom web dashboard showcase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Right Stack: Lean Pricing + What's Next */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.1, ease: smoothEase }}
                className="flex-1 rounded-3xl bg-[#09090d] text-white p-6 sm:p-8 border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-rose-400 mb-2">
                    Pricing Philosophy
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3">
                    {content.aboutPremiumHeading ?? 'High craft, honest TTD rates.'}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {content.aboutPricingSubheading ??
                      'We keep our studio lean—no unnecessary office overhead or middlemen. Those savings go straight into lower TTD rates for growing brands, with a simple 50/50 split to get started.'}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>Starting at $1,200 TTD</span>
                  <Link href="/services" className="text-white hover:text-rose-300 inline-flex items-center gap-1">
                    View Packages <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.16, ease: smoothEase }}
                className="rounded-3xl border border-border bg-card p-6 sm:p-7"
              >
                <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
                  Where We’re Headed
                </p>
                <div className="space-y-4 mt-3">
                  {futureGoals.map((goal) => (
                    <div key={goal.title} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-muted border border-border">
                        {goal.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-card-foreground">{goal.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                          {goal.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Bleed Architectural Finale CTA */}
      <section className="relative min-h-[380px] sm:min-h-[440px] flex items-end bg-[#07080c] text-white overflow-hidden">
        <Image
          src="/images/launch-finale.jpg"
          alt="Obsidian and glass monoliths at twilight"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/60 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080c]/90 via-[#07080c]/35 to-transparent"
          aria-hidden="true"
        />

        <div className="container relative z-10 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="max-w-2xl"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-300/90 mb-2">
                Ready When You Are
              </p>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                {content.aboutCtaHeading ?? 'Have a Project in Mind?'}
              </h2>
              <p className="mt-3 text-sm sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
                {content.aboutCtaSubheading ??
                  'Tell us what you want to build and get a clear, honest TTD quote within 24 hours.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.12, ease: smoothEase }}
              className="flex flex-wrap items-center gap-3"
            >
              <Button
                asChild
                size="default"
                className="rounded-full px-6 h-11 sm:h-12 sm:px-8 text-sm sm:text-base bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-xl"
              >
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                variant="outline-light"
                className="rounded-full px-6 h-11 sm:h-12 sm:px-7 text-sm sm:text-base bg-black/55 md:bg-black/30 md:backdrop-blur-sm"
              >
                <Link href="/services">Explore Packages</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
