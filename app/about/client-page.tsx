// /Users/macbookair/Documents/IllusionTech-Development/app/about/client-page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';
import { cn } from '@/lib/utils';

const defaultCoreBeliefs = [
  {
    title: 'Craft Over Templates',
    description:
      'Every site is custom-engineered from scratch—no bloated page builders, no recycled themes, and zero clutter.',
  },
  {
    title: 'Built for Speed & Mobile',
    description:
      'Designed phone-first so your pages load quickly and feel effortless on any screen size.',
  },
  {
    title: '100% Ownership & Clarity',
    description:
      'Transparent TTD pricing, 50/50 milestone splits, and complete ownership of your domain and finished code.',
  },
];

const defaultFutureGoals = [
  {
    title: 'Smart Lead & Booking Flows',
    description:
      'Streamlined WhatsApp handoffs, instant quote calculators, and automated intake built right into your website.',
  },
  {
    title: 'Caribbean Commerce & Portals',
    description:
      'Seamless WiPay, card, and bank-transfer checkouts alongside custom client dashboards tailored to how you operate.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    day: 'Day 1',
    title: 'Quick Chat',
    detail: 'A focused WhatsApp chat or 15-minute call to align on your goals, pages, and exact TTD quote.',
  },
  {
    num: '02',
    day: 'Day 3',
    title: 'Design Preview',
    detail: 'You review the live layout and visual direction on your own phone before we build out the rest.',
  },
  {
    num: '03',
    day: 'Day 7',
    title: 'Custom Build',
    detail: 'We craft every page, connect WhatsApp or payments, and refine the details with your feedback.',
  },
  {
    num: '04',
    day: 'Day 10',
    title: 'Launch & Handover',
    detail: 'Your site goes live on your domain with full ownership—plus optional ongoing care if you want it.',
  },
];

const COMPARISON = {
  studio: [
    { label: 'Turnaround', value: '5–14 days from kickoff to live site' },
    { label: 'Communication', value: 'Direct WhatsApp with the person building it' },
    { label: 'Payment & Ownership', value: 'From $1,200 TTD · 50/50 split · 100% yours' },
  ],
  agency: [
    { label: 'Turnaround', value: '6–12 weeks of meetings and delays' },
    { label: 'Communication', value: 'Account managers and slow email chains' },
    { label: 'Payment & Ownership', value: 'High retainers and locked-in templates' },
  ],
};

interface AboutClientPageProps {
  content: IPageContentData;
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

const BELIEF_STYLES = [
  'bg-rose-500/10 text-rose-500 border-rose-500/25',
  'bg-violet-500/10 text-violet-500 border-violet-500/25',
  'bg-sky-500/10 text-sky-500 border-sky-500/25',
];

export default function AboutClientPage({ content }: AboutClientPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const [activeStep, setActiveStep] = useState(0);
  const [compareMode, setCompareMode] = useState<'studio' | 'agency'>('studio');
  const [mobileSnap2Tab, setMobileSnap2Tab] = useState<'principles' | 'process'>('principles');
  const [mobileSnap3Tab, setMobileSnap3Tab] = useState<'tech' | 'pricing'>('pricing');

  const coreBeliefs = content.coreBeliefs?.length ? content.coreBeliefs : defaultCoreBeliefs;
  const futureGoals = content.futureGoals?.length ? content.futureGoals : defaultFutureGoals;

  const rawHeading = content.aboutHeroHeading ?? 'We build fast, honest websites for growing businesses.';
  const headingWords = rawHeading.trim().split(/\s+/);
  const splitAt = headingWords.length > 3 ? headingWords.length - 3 : Math.max(0, headingWords.length - 1);
  const leadHeading = headingWords.slice(0, splitAt).join(' ');
  const accentHeading = headingWords.slice(splitAt).join(' ');

  return (
    <div className="bg-background text-foreground">
      {/* 1. Calm Editorial Masthead + Grounded Studio Frame (Full Screen Snap 1) */}
      <section className="snap-section relative overflow-hidden min-h-[100svh] md:min-h-screen flex flex-col justify-center pt-16 pb-5 sm:pt-28 sm:pb-14 border-b border-border/60">
        {/* Soft Warm Ambient Wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 55% at 78% 45%, rgba(139,92,246,0.09), rgba(244,63,94,0.06) 50%, transparent 80%)',
          }}
          aria-hidden="true"
        />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: smoothEase }}
                className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2 sm:mb-3"
              >
                About IllusionTech · Trinidad &amp; Tobago
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: smoothEase }}
                className="text-2xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.06]"
              >
                {leadHeading ? `${leadHeading} ` : ''}
                <span className="bg-gradient-to-r from-rose-500 via-violet-500 to-sky-500 bg-clip-text text-transparent">
                  {accentHeading}
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: smoothEase }}
                className="mt-2.5 sm:mt-5 max-w-xl text-xs sm:text-lg text-muted-foreground leading-relaxed"
              >
                {content.aboutHeroSubheading ??
                  'IllusionTech is an independent Caribbean web studio focused on clean design, reliable engineering, and transparent TTD pricing—without big-agency overhead.'}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: smoothEase }}
                className="mt-4 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3"
              >
                <Button asChild size="default" className="rounded-full px-5 sm:px-6 h-9 sm:h-11 text-xs sm:text-sm font-semibold">
                  <Link href="/contact">
                    Get in Touch <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                  </Link>
                </Button>
                <Button asChild size="default" variant="outline" className="rounded-full px-5 sm:px-6 h-9 sm:h-11 text-xs sm:text-sm">
                  <a href="#our-story">Read Our Story</a>
                </Button>
              </motion.div>

              {/* Quiet Local Trust Strip */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.32, ease: smoothEase }}
                className="mt-4 sm:mt-8 pt-3 sm:pt-4 border-t border-border/60 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-[11px] sm:text-xs text-muted-foreground"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Direct WhatsApp Access
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                  TTD &amp; WiPay Friendly
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                  50/50 Milestone Split
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.18, ease: smoothEase }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[16/8] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden border border-border bg-muted shadow-sm">
                <Image
                  src="/images/craft-architecture.jpg"
                  alt="IllusionTech Development workspace"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-[11px] sm:text-xs font-mono text-muted-foreground">
                Independent web engineering · Built in Trinidad &amp; Tobago
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Why We Started, Principles & Interactive 4-Step Process (Full Screen Snap 2) */}
      <section
        id="our-story"
        className="snap-section min-h-[100lvh] md:min-h-screen flex flex-col justify-center py-8 sm:py-16"
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="lg:col-span-5"
            >
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1">
                Our Story
              </p>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-1.5 sm:mb-2.5">
                {content.aboutStoryHeading ?? 'Why we started'}
              </h2>
              <p className="text-xs sm:text-base text-muted-foreground leading-relaxed line-clamp-3 sm:line-clamp-none">
                {content.aboutStorySubheading ??
                  'Too many local businesses are stuck choosing between generic templates that feel sluggish or overpriced agency retainers. We started IllusionTech to offer a clear middle ground: custom-coded websites that look sharp, load fast, and stay affordable.'}
              </p>

              {/* Personal Studio Sign-Off */}
              <div className="mt-3 sm:mt-5 flex items-center gap-2 text-[11px] sm:text-sm text-muted-foreground">
                <span className="relative h-5 w-5 sm:h-6 sm:w-6 rounded-md overflow-hidden border border-border flex-shrink-0 bg-[#0d0f13]">
                  <Image src="/images/itd-logo.jpg" alt="ITD" fill sizes="24px" className="object-cover" />
                </span>
                <span className="italic">
                  Built independently in Trinidad &amp; Tobago, one clean site at a time.
                </span>
              </div>
            </motion.div>

            {/* Desktop Principles */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.08, ease: smoothEase }}
              className="hidden lg:block lg:col-span-7 divide-y divide-border border-y border-border"
            >
              {coreBeliefs.map((belief, idx) => (
                <div key={belief.title} className="py-4 flex items-start gap-3.5">
                  <span
                    className={cn(
                      'mt-0.5 inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-[11px] font-mono font-semibold flex-shrink-0',
                      BELIEF_STYLES[idx % BELIEF_STYLES.length]
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {belief.title}
                    </h3>
                    <p className="mt-0.5 text-base text-muted-foreground leading-relaxed">
                      {belief.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mobile-Native Tabbed View for Snap 2 (Our Principles | How It Works) */}
          <div className="lg:hidden mt-5">
            <div className="inline-flex rounded-full bg-muted p-1 mb-3.5 w-full border border-border/60">
              {[
                { id: 'principles' as const, label: 'Our Principles' },
                { id: 'process' as const, label: 'How a Project Runs' },
              ].map((tab) => {
                const active = mobileSnap2Tab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobileSnap2Tab(tab.id)}
                    className={cn(
                      'relative flex-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                      active ? 'text-primary-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="aboutMobileSnap2Pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-primary shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[305px] flex flex-col justify-between">
              {mobileSnap2Tab === 'principles' ? (
                <div className="divide-y divide-border border-y border-border">
                  {coreBeliefs.map((belief, idx) => (
                    <div key={belief.title} className="py-3 flex items-start gap-3">
                      <span
                        className={cn(
                          'mt-0.5 inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-[10px] font-mono font-semibold flex-shrink-0',
                          BELIEF_STYLES[idx % BELIEF_STYLES.length]
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{belief.title}</h3>
                        <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                          {belief.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-border bg-card/90 p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                        4-Step Flow
                      </p>
                      <p className="text-[10px] font-mono text-muted-foreground">Tap a step</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {PROCESS_STEPS.map((step, idx) => {
                        const active = activeStep === idx;
                        return (
                          <button
                            key={step.num}
                            type="button"
                            onClick={() => setActiveStep(idx)}
                            className={cn(
                              'text-left rounded-xl border px-3 py-2.5 transition-colors duration-200',
                              active
                                ? 'border-violet-500/45 bg-gradient-to-br from-rose-500/[0.07] via-violet-500/[0.07] to-sky-500/[0.07] text-foreground'
                                : 'border-border bg-background/60 text-muted-foreground'
                            )}
                          >
                            <div className="flex items-center justify-between text-[10px] font-mono mb-0.5">
                              <span className={active ? 'text-rose-500 font-semibold' : ''}>{step.num}</span>
                              <span>{step.day}</span>
                            </div>
                            <p className="text-xs font-semibold truncate">{step.title}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <p className="mt-3 pt-3 border-t border-border/60 text-xs text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">
                      {PROCESS_STEPS[activeStep].num} · {PROCESS_STEPS[activeStep].title}:
                    </span>{' '}
                    {PROCESS_STEPS[activeStep].detail}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Interactive 4-Step "How a Project Runs" Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.14, ease: smoothEase }}
            className="hidden lg:block mt-10 pt-7 border-t border-border/70"
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                How a Project Runs
              </p>
              <p className="text-[11px] font-mono text-muted-foreground">
                Tap a step to inspect
              </p>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {PROCESS_STEPS.map((step, idx) => {
                const active = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={cn(
                      'text-left rounded-xl border px-4 py-3 transition-colors duration-200',
                      active
                        ? 'border-violet-500/45 bg-gradient-to-br from-rose-500/[0.07] via-violet-500/[0.07] to-sky-500/[0.07] text-foreground'
                        : 'border-border bg-card/50 text-muted-foreground hover:border-foreground/25 hover:text-foreground'
                    )}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                      <span className={active ? 'text-rose-500 font-semibold' : ''}>{step.num}</span>
                      <span>{step.day}</span>
                    </div>
                    <p className="text-sm font-semibold truncate">{step.title}</p>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeStep}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-3 text-base text-muted-foreground leading-relaxed min-h-[32px]"
              >
                <span className="font-semibold text-foreground">
                  {PROCESS_STEPS[activeStep].num} · {PROCESS_STEPS[activeStep].title}:
                </span>{' '}
                {PROCESS_STEPS[activeStep].detail}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. How We Build, Interactive Studio vs Agency Toggle & Closing CTA (Full Screen Snap 3) */}
      <section className="snap-section relative overflow-hidden min-h-[100lvh] md:min-h-screen flex flex-col justify-center py-8 sm:py-16 border-t border-border/60 bg-muted/30">
        {/* Subtle Washed Architectural Texture */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/studio-showcase.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-[0.07] dark:opacity-[0.12]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background/90" />
        </div>
        <div className="container relative z-10">
          {/* Mobile-Native Tabbed View for Snap 3 (Zero Double-Swipe, Zero Wall of Text) */}
          <div className="md:hidden">
            <div className="inline-flex rounded-full bg-muted p-1 mb-4 w-full border border-border/60">
              {[
                { id: 'pricing' as const, label: 'Pricing & Value' },
                { id: 'tech' as const, label: 'Technology' },
              ].map((tab) => {
                const active = mobileSnap3Tab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobileSnap3Tab(tab.id)}
                    className={cn(
                      'relative flex-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                      active ? 'text-primary-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="aboutMobileSnap3Pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-primary shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[340px] flex flex-col justify-between">
              {mobileSnap3Tab === 'tech' ? (
                <div className="flex-1 rounded-2xl border border-border bg-card/90 p-4 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold mb-1">
                      Technology
                    </p>
                    <h2 className="text-lg font-bold tracking-tight text-foreground mb-2">
                      {content.aboutWebAppHeading ?? 'Websites built to work harder'}
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-2.5">
                      {content.aboutWebAppParagraph1 ??
                        'Your site shouldn’t just sit online like a static flyer. From WhatsApp flows to online stores and booking dashboards, we build tools that support your business.'}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {content.aboutTechActionParagraph ??
                        'This site runs on the same clean architecture we ship for clients—fast load times, solid SEO, and 100% code ownership.'}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border/70">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                      Expanding next
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {futureGoals.map((goal) => (
                        <span
                          key={goal.title}
                          className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                        >
                          {goal.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold mb-1">
                      Pricing Philosophy
                    </p>
                    <h2 className="text-lg font-bold tracking-tight text-foreground mb-1.5">
                      {content.aboutPremiumHeading ?? 'Lean studio, fair TTD rates'}
                    </h2>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      {content.aboutPricingSubheading ??
                        'Low studio overhead means transparent rates starting at $1,200 TTD.'}
                    </p>
                  </div>

                  <div
                    className={cn(
                      'rounded-2xl border p-3 transition-colors duration-300',
                      compareMode === 'studio'
                        ? 'border-violet-500/35 bg-gradient-to-br from-violet-500/[0.06] via-card to-emerald-500/[0.05]'
                        : 'border-border bg-card'
                    )}
                  >
                    <div className="inline-flex rounded-full bg-muted p-1 mb-2.5 w-full">
                      {[
                        { id: 'studio' as const, label: 'IllusionTech Studio' },
                        { id: 'agency' as const, label: 'Typical Agency' },
                      ].map((tab) => {
                        const active = compareMode === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setCompareMode(tab.id)}
                            className={cn(
                              'relative flex-1 rounded-full px-3 py-1 text-[11px] font-medium transition-colors',
                              active ? 'text-primary-foreground' : 'text-muted-foreground'
                            )}
                          >
                            {active && (
                              <motion.span
                                layoutId="aboutComparePillMobile"
                                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                className="absolute inset-0 rounded-full bg-primary shadow-sm"
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="space-y-2 divide-y divide-border/60 min-h-[148px]">
                      {COMPARISON[compareMode].map((row) => (
                        <div key={row.label} className="pt-2 first:pt-0 flex items-start gap-2 text-xs">
                          <Check
                            className={cn(
                              'w-3.5 h-3.5 mt-0.5 flex-shrink-0',
                              compareMode === 'studio' ? 'text-emerald-500' : 'text-muted-foreground/50'
                            )}
                          />
                          <div>
                            <span className="font-semibold text-foreground">{row.label}: </span>
                            <span className="text-muted-foreground">{row.value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop 2-Column Editorial View */}
          <div className="hidden md:grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1">
                Technology
              </p>
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground mb-1.5 sm:mb-2">
                {content.aboutWebAppHeading ?? 'Websites built to work harder'}
              </h2>
              <p className="text-xs sm:text-base text-muted-foreground leading-relaxed mb-2 sm:mb-2.5">
                {content.aboutWebAppParagraph1 ??
                  'Your site shouldn’t just sit online like a static flyer. From WhatsApp inquiry flows to online stores and booking dashboards, we build tools that actively support your day-to-day business.'}
              </p>
              <p className="hidden sm:block text-xs sm:text-base text-muted-foreground leading-relaxed mb-4">
                {content.aboutTechActionParagraph ??
                  'This website runs on the same clean architecture we ship for clients—giving you fast load times, solid SEO foundations, and full ownership of your code.'}
              </p>

              <div className="pt-2.5 sm:pt-3 border-t border-border/70">
                <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 sm:mb-2">
                  What we’re expanding next
                </p>
                <div className="flex flex-wrap gap-1.5 md:hidden">
                  {futureGoals.map((goal) => (
                    <span
                      key={goal.title}
                      className="rounded-full border border-border bg-card/80 px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {goal.title}
                    </span>
                  ))}
                </div>
                <div className="hidden md:block space-y-2.5">
                  {futureGoals.map((goal) => (
                    <div key={goal.title}>
                      <h3 className="text-sm font-semibold text-foreground">{goal.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {goal.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.08, ease: smoothEase }}
            >
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1">
                Pricing Philosophy
              </p>
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground mb-1.5 sm:mb-2">
                {content.aboutPremiumHeading ?? 'Lean studio, fair TTD rates'}
              </h2>
              <p className="text-xs sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                {content.aboutPricingSubheading ??
                  'We keep overhead low—no bloated office or middlemen—and pass those savings directly to you from $1,200 TTD.'}
              </p>

              {/* Interactive Agency vs IllusionTech Micro-Toggle */}
              <div
                className={cn(
                  'rounded-2xl border p-3 sm:p-5 transition-colors duration-300',
                  compareMode === 'studio'
                    ? 'border-violet-500/35 bg-gradient-to-br from-violet-500/[0.06] via-card to-emerald-500/[0.05]'
                    : 'border-border bg-card'
                )}
              >
                <div className="inline-flex rounded-full bg-muted p-1 mb-2.5 sm:mb-3 w-full sm:w-auto">
                  {[
                    { id: 'studio' as const, label: 'IllusionTech Studio' },
                    { id: 'agency' as const, label: 'Typical Agency' },
                  ].map((tab) => {
                    const active = compareMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCompareMode(tab.id)}
                        className={cn(
                          'relative flex-1 sm:flex-initial rounded-full px-3.5 py-1 text-[11px] sm:text-xs font-medium transition-colors',
                          active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="aboutComparePill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-primary shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5 divide-y divide-border/60 min-h-[128px]">
                  {COMPARISON[compareMode].map((row) => (
                    <div key={row.label} className="pt-2.5 first:pt-0 flex items-start gap-2 text-xs sm:text-sm">
                      <Check
                        className={cn(
                          'w-3.5 h-3.5 mt-0.5 flex-shrink-0',
                          compareMode === 'studio' ? 'text-emerald-500' : 'text-muted-foreground/50'
                        )}
                      />
                      <div>
                        <span className="font-semibold text-foreground">{row.label}: </span>
                        <span className="text-muted-foreground">{row.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quiet Closing Strip Integrated Cleanly */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.14, ease: smoothEase }}
            className="mt-5 sm:mt-12 pt-4 sm:pt-7 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
          >
            <div>
              <h2 className="text-base sm:text-2xl font-bold tracking-tight text-foreground">
                {content.aboutCtaHeading ?? 'Have a project in mind?'}
              </h2>
              <p className="mt-0.5 text-[11px] sm:text-sm text-muted-foreground">
                {content.aboutCtaSubheading ??
                  'Tell us what you need and get a clear TTD quote within 24 hours.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-shrink-0">
              <Button
                asChild
                size="default"
                className="rounded-full px-5 sm:px-6 h-9 sm:h-11 text-xs sm:text-sm font-semibold bg-gradient-to-r from-rose-500 to-violet-600 text-white hover:opacity-95 shadow-md shadow-violet-500/20 border-0"
              >
                <Link href="/contact">
                  Get in Touch <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                </Link>
              </Button>
              <Button asChild size="default" variant="outline" className="rounded-full px-5 sm:px-6 h-9 sm:h-11 text-xs sm:text-sm">
                <Link href="/services">View Packages</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
