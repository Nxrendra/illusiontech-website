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
      className="relative py-16 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-zinc-50 dark:bg-zinc-950/60 border-y border-border/60 overflow-hidden"
    >
      {/* Continuous Gentle Ambient Background Drift (pure transform, zero blur filter) */}
      <motion.div
        animate={{ x: ['-4%', '4%', '-4%'], y: ['-2%', '3%', '-2%'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-24 opacity-60"
        style={{
          background:
            'radial-gradient(45% 45% at 50% 45%, color-mix(in oklab, hsl(var(--accent)) 10%, transparent), transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 max-w-6xl">
        {/* Warm, Plain-English Header + Friendly Controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-sm font-semibold text-accent mb-2">Simple Pricing</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Clear packages. Honest prices.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Pay 50% to start, and the remaining 50% when your site is ready to launch.
          </p>

          {/* Animated Mode Switcher + Deposit Preview Toggle */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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
                    className={`relative rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${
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
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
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

        {/* 3 Spacious, Animated Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
          >
            {plans.map((plan, index) => {
              const displayedPrice =
                mode === 'websites' && showDeposit ? Math.round(plan.price * 0.5) : plan.price;

              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  className={`group relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-shadow duration-300 ${
                    plan.popular
                      ? 'bg-card border-2 border-accent shadow-xl hover:shadow-2xl hover:shadow-accent/15 md:-translate-y-2'
                      : 'bg-card border border-border shadow-sm hover:shadow-lg hover:border-accent/40'
                  }`}
                >
                  {plan.popular && (
                    <>
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-semibold text-accent-foreground shadow-sm whitespace-nowrap z-20"
                      >
                        Most Popular
                      </motion.span>
                      <div
                        className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
                        aria-hidden="true"
                      >
                        <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-accent/10 to-transparent skew-x-[-20deg] animate-cta-sheen" />
                      </div>
                    </>
                  )}

                  <div>
                    <h3 className="text-xl font-bold text-card-foreground">{plan.name}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground min-h-[40px]">
                      {plan.subtitle}
                    </p>

                    <div className="mt-6 mb-6">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold tracking-tight text-card-foreground">
                          <AnimatedPrice value={displayedPrice} />
                        </span>
                        <span className="text-sm font-medium text-muted-foreground">
                          TTD{mode === 'care' ? ' / mo' : ''}
                        </span>
                      </div>
                      {mode === 'websites' && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {showDeposit
                            ? `50% deposit today (Full price: $${plan.price.toLocaleString()} TTD)`
                            : `Or $${Math.round(plan.price * 0.5).toLocaleString()} TTD to start`}
                        </p>
                      )}
                    </div>

                    <ul className="space-y-3 border-t border-border pt-6 mb-8">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-card-foreground/90"
                        >
                          <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 transition-transform duration-200 group-hover:scale-110">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    size="large"
                    variant={plan.popular ? 'primary' : 'outline'}
                    className="relative overflow-hidden w-full rounded-full group-hover:shadow-md transition-shadow"
                  >
                    <Link href={`/contact?package=${plan.slug}&estimate=${plan.price}`}>
                      {plan.popular && (
                        <span
                          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-20deg] animate-cta-sheen"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Button>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Friendly One-Line Note */}
        <p className="mt-10 text-center text-sm text-muted-foreground">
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
