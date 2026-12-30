'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check } from 'lucide-react';

const PLANS = [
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

export default function PricingStudio() {
  return (
    <section
      id="pricing"
      className="py-16 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-zinc-50 dark:bg-zinc-950/60 border-y border-border/60"
    >
      <div className="container max-w-6xl">
        {/* Warm, Plain-English Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-accent mb-2">Simple Pricing</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Clear packages. Honest prices.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Pay 50% to start, and the remaining 50% when your site is ready to launch.
          </p>
        </div>

        {/* 3 Spacious, Human-Friendly Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-shadow duration-200 ${
                plan.popular
                  ? 'bg-card border-2 border-accent shadow-xl md:-translate-y-2'
                  : 'bg-card border border-border shadow-sm hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-semibold text-accent-foreground shadow-sm whitespace-nowrap">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-card-foreground">{plan.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground min-h-[40px]">
                  {plan.subtitle}
                </p>

                <div className="mt-6 mb-6 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-card-foreground">
                    ${plan.price.toLocaleString()}
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">TTD</span>
                </div>

                <ul className="space-y-3 border-t border-border pt-6 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-card-foreground/90"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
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
                className="w-full rounded-full"
              >
                <Link href={`/contact?package=${plan.slug}&estimate=${plan.price}`}>
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Friendly One-Line Note for Custom & Monthly Care */}
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Need a custom web app (from $7,500 TTD) or monthly maintenance (from $250/mo)?{' '}
          <Link href="/services" className="font-semibold text-foreground underline underline-offset-4 hover:text-accent">
            See all services
          </Link>{' '}
          or{' '}
          <a
            href="https://wa.me/18684671453?text=Hi%20IllusionTech!%20I%27d%20like%20to%20ask%20about%20a%20custom%20website%20or%20monthly%20care."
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
