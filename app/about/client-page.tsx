// /Users/macbookair/Documents/IllusionTech-Development/app/about/client-page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';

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

interface AboutClientPageProps {
  content: IPageContentData;
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function AboutClientPage({ content }: AboutClientPageProps) {
  const coreBeliefs = content.coreBeliefs?.length ? content.coreBeliefs : defaultCoreBeliefs;
  const futureGoals = content.futureGoals?.length ? content.futureGoals : defaultFutureGoals;

  return (
    <div className="bg-background text-foreground">
      {/* 1. Calm Editorial Masthead + Grounded Studio Frame (Full Screen Snap 1) */}
      <section className="snap-section min-h-[100svh] md:min-h-screen flex flex-col justify-center pt-20 pb-10 sm:pt-28 sm:pb-14 border-b border-border/60">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: smoothEase }}
                className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2.5 sm:mb-3"
              >
                About IllusionTech · Trinidad &amp; Tobago
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: smoothEase }}
                className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1]"
              >
                {content.aboutHeroHeading ?? 'We build fast, honest websites for growing businesses.'}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: smoothEase }}
                className="mt-3 sm:mt-5 max-w-xl text-sm sm:text-lg text-muted-foreground leading-relaxed"
              >
                {content.aboutHeroSubheading ??
                  'IllusionTech is an independent Caribbean web studio focused on clean design, reliable engineering, and transparent TTD pricing—without big-agency overhead.'}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: smoothEase }}
                className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3"
              >
                <Button asChild size="default" className="rounded-full px-6 h-10 sm:h-11 text-xs sm:text-sm font-semibold">
                  <Link href="/contact">
                    Get in Touch <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                  </Link>
                </Button>
                <Button asChild size="default" variant="outline" className="rounded-full px-6 h-10 sm:h-11 text-xs sm:text-sm">
                  <a href="#our-story">Read Our Story</a>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.18, ease: smoothEase }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden border border-border bg-muted shadow-sm">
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

      {/* 2. Why We Started & 01–03 Core Principles (Full Screen Snap 2) */}
      <section
        id="our-story"
        className="snap-section min-h-[100lvh] md:min-h-screen flex flex-col justify-center py-14 sm:py-20"
      >
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
                Our Story
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-3">
                {content.aboutStoryHeading ?? 'Why we started'}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {content.aboutStorySubheading ??
                  'Too many local businesses are stuck choosing between generic templates that feel sluggish or overpriced agency retainers. We started IllusionTech to offer a clear middle ground: custom-coded websites that look sharp, load fast, and stay affordable.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.1, ease: smoothEase }}
              className="lg:col-span-7 divide-y divide-border border-y border-border"
            >
              {coreBeliefs.map((belief, idx) => (
                <div key={belief.title} className="py-4 sm:py-6 flex items-baseline gap-4">
                  <span className="text-xs font-mono text-accent font-semibold flex-shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-foreground">
                      {belief.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {belief.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. How We Build, Price & Closing CTA (Full Screen Snap 3) */}
      <section className="snap-section min-h-[100lvh] md:min-h-screen flex flex-col justify-center py-14 sm:py-20 border-t border-border/60 bg-muted/30">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: smoothEase }}
            >
              <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1.5">
                Technology
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-2.5">
                {content.aboutWebAppHeading ?? 'Websites built to work harder'}
              </h2>
              <p className="text-xs sm:text-base text-muted-foreground leading-relaxed mb-2.5">
                {content.aboutWebAppParagraph1 ??
                  'Your site shouldn’t just sit online like a static flyer. From WhatsApp inquiry flows to online stores and booking dashboards, we build tools that actively support your day-to-day business.'}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {content.aboutTechActionParagraph ??
                  'This website runs on the same clean architecture we ship for clients—giving you fast load times, solid SEO foundations, and full ownership of your code.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.08, ease: smoothEase }}
            >
              <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1.5">
                Pricing Philosophy
              </p>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-2.5">
                {content.aboutPremiumHeading ?? 'Lean studio, fair TTD rates'}
              </h2>
              <p className="text-xs sm:text-base text-muted-foreground leading-relaxed mb-4">
                {content.aboutPricingSubheading ??
                  'We keep overhead low—no bloated office or middlemen—and pass those savings directly to you. Projects start at $1,200 TTD with a simple 50/50 split.'}
              </p>

              <div className="pt-3 border-t border-border/70 space-y-2.5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  What we’re expanding next
                </p>
                {futureGoals.map((goal) => (
                  <div key={goal.title}>
                    <h3 className="text-xs sm:text-sm font-semibold text-foreground">{goal.title}</h3>
                    <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed mt-0.5">
                      {goal.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quiet Closing Strip Integrated Cleanly */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.14, ease: smoothEase }}
            className="mt-8 sm:mt-14 pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                {content.aboutCtaHeading ?? 'Have a project in mind?'}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                {content.aboutCtaSubheading ??
                  'Tell us what you need and get a clear TTD quote within 24 hours.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-shrink-0">
              <Button asChild size="default" className="rounded-full px-5 sm:px-6 h-10 sm:h-11 text-xs sm:text-sm font-semibold">
                <Link href="/contact">
                  Get in Touch <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                </Link>
              </Button>
              <Button asChild size="default" variant="outline" className="rounded-full px-5 sm:px-6 h-10 sm:h-11 text-xs sm:text-sm">
                <Link href="/services">View Packages</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
