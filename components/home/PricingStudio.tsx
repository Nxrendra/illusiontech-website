'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const WEBSITE_PLANS = [
  {
    name: 'Starter Page',
    slug: 'solo-showcase',
    price: 1200,
    subtitle: 'Great for freelancers, creators, and solo brands.',
    popular: false,
    features: [
      'Clean single-page design',
      'Looks great on phones & tablets',
      'WhatsApp & contact form included',
      'Ready in 5–7 days',
    ],
  },
  {
    name: 'Business Website',
    slug: 'starter',
    price: 2500,
    subtitle: 'Our most popular package for growing businesses.',
    popular: true,
    features: [
      'Up to 5 custom pages',
      'Easy text & photo updates',
      'Built to show up on Google',
      'Ready in 2–3 weeks',
    ],
  },
  {
    name: 'Online Store',
    slug: 'business',
    price: 4500,
    subtitle: 'Everything you need to sell your products 24/7.',
    popular: false,
    features: [
      'Full online shop & shopping cart',
      'Accept cards, WiPay & transfers',
      'Simple product & order dashboard',
      'Ready in 3–5 weeks',
    ],
  },
] as const;

const CARE_PLANS = [
  {
    name: 'Essential Care',
    slug: 'support-basic',
    price: 250,
    subtitle: 'Peace of mind for smaller websites and landing pages.',
    popular: false,
    features: [
      'Daily backups & uptime checks',
      'Security & SSL monitoring',
      '1 hour of updates every month',
      'Cancel or pause anytime',
    ],
  },
  {
    name: 'Standard Support',
    slug: 'support-growth',
    price: 500,
    subtitle: 'Best for active businesses updating offers regularly.',
    popular: true,
    features: [
      'Everything in Essential Care',
      '3 hours of text & photo updates',
      'Speed & Google SEO checkups',
      'Priority WhatsApp support',
    ],
  },
  {
    name: 'Premium Partner',
    slug: 'support-premium',
    price: 900,
    subtitle: 'Like having your own web team on call every week.',
    popular: false,
    features: [
      'Everything in Standard Support',
      '5+ hours of updates & new sections',
      'Monthly check-in & advice',
      'Fastest turnaround on requests',
    ],
  },
] as const;

function AnimatedPrice({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const controls = animate(prevRef.current, value, {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    prevRef.current = value;
    return () => controls.stop();
  }, [value]);

  return <span>${display.toLocaleString()}</span>;
}

export default function PricingStudio() {
  const [mode, setMode] = useState<'websites' | 'care'>('websites');
  const [showDeposit, setShowDeposit] = useState(false);

  const plans = mode === 'websites' ? WEBSITE_PLANS : CARE_PLANS;

  return (
    <section
      id="pricing"
      className="relative pt-10 pb-6 md:py-12 min-h-[100lvh] flex flex-col justify-center bg-zinc-50 dark:bg-zinc-950/60 border-y border-border/60 overflow-hidden"
    >
      {/* Continuous Gentle Ambient Background Drift (Desktop only — zero mobile GPU load) */}
      <motion.div
        animate={{ x: ['-4%', '4%', '-4%'], y: ['-2%', '3%', '-2%'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block pointer-events-none absolute -inset-24 opacity-60"
        style={{
          background:
            'radial-gradient(45% 45% at 50% 45%, color-mix(in oklab, hsl(var(--accent)) 10%, transparent), transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 max-w-6xl">
        {/* Warm, Plain-English Header + Friendly Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-2 sm:mb-6"
        >
          <p className="text-[11px] sm:text-xs font-semibold text-accent mb-0.5 sm:mb-1">Simple Pricing</p>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
            Clear packages. Honest prices.
          </h2>
          <p className="mt-1 sm:mt-2 text-xs sm:text-base text-muted-foreground">
            Pay 50% to start, and the remaining 50% when your site is ready to launch.
          </p>

          {/* Animated Mode Switcher + Deposit Preview Toggle */}
          <div className="mt-2.5 sm:mt-4 flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex rounded-full bg-card border border-border p-1 shadow-sm">
              {[
                { id: 'websites' as const, label: 'New Websites' },
                { id: 'care' as const, label: 'Monthly Care' },
              ].map((tab) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setMode(tab.id);
                      if (tab.id === 'care') setShowDeposit(false);
                    }}
                    className={`relative rounded-full px-4 py-1 sm:px-5 sm:py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                      active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pricingModePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-primary shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {mode === 'websites' && (
              <button
                type="button"
                onClick={() => setShowDeposit((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold transition-colors ${
                  showDeposit
                    ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {showDeposit ? 'Showing 50% Deposit to Start' : 'See 50% Deposit Price'}
              </button>
            )}
          </div>
        </motion.div>

        {/* Mobile Swipe Hint */}
        <p className="md:hidden text-center text-[11px] font-mono text-muted-foreground mb-1">
          Swipe left or right to compare packages →
        </p>

        {/* 3 Cards: Horizontal Snap Carousel on Mobile, 3-Column Grid on Desktop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="no-scrollbar flex overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory gap-4 -mx-4 px-4 pt-3 pb-2 md:grid md:grid-cols-3 md:gap-6 lg:gap-8 md:overflow-visible md:mx-0 md:px-0 md:pt-0 md:pb-0 items-stretch"
          >
            {plans.map((plan, index) => {
              const displayedPrice =
                mode === 'websites' && showDeposit ? Math.round(plan.price * 0.5) : plan.price;

              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative w-[82vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none rounded-3xl p-[1.5px] [contain:layout_paint] will-change-transform md:transition-[transform,box-shadow] md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:hover:-translate-y-2 ${
                    plan.popular
                      ? 'bg-gradient-to-br from-rose-500/60 via-violet-500/60 to-sky-500/60 md:bg-none shadow-lg md:shadow-xl md:hover:shadow-2xl md:hover:shadow-accent/20 md:-translate-y-1.5'
                      : 'bg-border/70 md:bg-transparent shadow-sm md:hover:shadow-xl md:hover:shadow-black/15'
                  }`}
                >
                  {/* Animated Orbiting Border Beam (Desktop only, GPU-isolated) */}
                  <div
                    className="hidden md:block pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      className={`absolute -inset-[100%] will-change-transform ${
                        plan.popular ? 'animate-border-spin opacity-95' : 'animate-border-spin-slow opacity-45 group-hover:opacity-100 transition-opacity duration-300'
                      }`}
                      style={{
                        background: plan.popular
                          ? 'conic-gradient(from 0deg, transparent 55%, hsl(var(--accent)) 75%, #8b5cf6 88%, #f43f5e 96%, transparent 100%)'
                          : 'conic-gradient(from 0deg, transparent 65%, hsl(var(--accent) / 0.7) 85%, transparent 100%)',
                      }}
                    />
                  </div>

                  {plan.popular && (
                    <motion.span
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3.5 py-0.5 text-[11px] font-semibold text-accent-foreground shadow-sm whitespace-nowrap z-20 inline-flex items-center gap-1.5"
                    >
                      <span className="hidden md:inline-block h-1.5 w-1.5 rounded-full bg-white animate-ping" aria-hidden="true" />
                      Most Popular
                    </motion.span>
                  )}

                  {/* Inner Card Surface */}
                  <div className="relative z-10 h-full rounded-[22.5px] bg-card p-3.5 sm:p-6 flex flex-col justify-between border border-border/40 md:group-hover:border-accent/40 transition-colors duration-300 overflow-hidden">
                    {/* Desktop Hover Spotlight */}
                    <div
                      className="hidden md:block pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(80% 55% at 50% 0%, color-mix(in oklab, hsl(var(--accent)) 10%, transparent), transparent 70%)',
                      }}
                      aria-hidden="true"
                    />
                    <div className="relative">
                      <h3 className="text-base sm:text-lg font-bold text-card-foreground">{plan.name}</h3>
                      <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-muted-foreground sm:min-h-[36px]">
                        {plan.subtitle}
                      </p>

                      <div className="mt-2 mb-2 sm:mt-4 sm:mb-4">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl sm:text-4xl font-extrabold tracking-tight text-card-foreground">
                            <AnimatedPrice value={displayedPrice} />
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-muted-foreground">
                            TTD{mode === 'care' ? ' / mo' : ''}
                          </span>
                        </div>
                        {mode === 'websites' && (
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            {showDeposit
                              ? `50% deposit today (Full price: $${plan.price.toLocaleString()} TTD)`
                              : `Or $${Math.round(plan.price * 0.5).toLocaleString()} TTD to start`}
                          </p>
                        )}
                      </div>

                      <ul className="space-y-1.5 sm:space-y-2 border-t border-border pt-2.5 sm:pt-4 mb-3 sm:mb-5">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-card-foreground/90"
                          >
                            <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 transition-transform duration-200 group-hover:scale-110">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative">
                      {plan.popular && (
                        <span
                          className="hidden md:block pointer-events-none absolute -inset-0.5 rounded-full bg-accent/30 blur-sm animate-popular-halo"
                          aria-hidden="true"
                        />
                      )}
                      <Button
                        asChild
                        size="default"
                        variant={plan.popular ? 'primary' : 'outline'}
                        className="relative w-full rounded-full md:group-hover:scale-[1.01] md:transition-transform md:duration-200 will-change-transform"
                      >
                        <Link href={`/contact?package=${plan.slug}&estimate=${plan.price}`}>
                          <span className="inline-flex items-center">
                            Get Started
                            <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                          </span>
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Friendly One-Line Note */}
        <p className="mt-2.5 sm:mt-6 text-center text-[11px] sm:text-sm text-muted-foreground">
          Need a custom web app (from $7,500 TTD)?{' '}
          <Link href="/services" className="font-semibold text-foreground underline underline-offset-4 hover:text-accent">
            See all services
          </Link>{' '}
          or{' '}
          <a
            href="https://wa.me/18684671453?text=Hi%20IllusionTech!%20I%27d%20like%20to%20ask%20about%20a%20website%20package."
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground underline underline-offset-4 hover:text-accent"
          >
            chat with us on WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}
