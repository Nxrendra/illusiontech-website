'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check, Plus, Clock, ShieldCheck } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';
import StudioMarquee from '@/components/home/StudioMarquee';

interface HeroSectionProps {
  content: IPageContentData;
}

const PACKAGES = [
  {
    id: 'launchpad',
    tab: 'Launchpad',
    name: 'Launchpad (1-Page)',
    slug: 'solo-showcase',
    basePrice: 1200,
    timeline: '5–7 days',
    idealFor: 'Freelancers, creators & local services',
    aura: 'radial-gradient(circle at 50% 50%, rgba(16,185,129,0.22), transparent 68%)',
    hairline: 'from-emerald-400 via-teal-500 to-blue-500',
    includes: [
      'Custom mobile-first single-page layout',
      'Direct WhatsApp & contact lead form',
      'Fast Next.js hosting & basic SEO setup',
    ],
  },
  {
    id: 'starter',
    tab: 'Business',
    name: 'Business Starter',
    slug: 'starter',
    basePrice: 2500,
    timeline: '2–3 weeks',
    idealFor: 'Growing companies needing 3–5 pages',
    aura: 'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.24), transparent 68%)',
    hairline: 'from-blue-500 via-indigo-500 to-violet-500',
    includes: [
      'Up to 5 custom-designed pages',
      'Easy CMS editing + WhatsApp/lead capture',
      'Local Trinidad & Tobago SEO foundations',
    ],
  },
  {
    id: 'ecommerce',
    tab: 'Store',
    name: 'E-Commerce Store',
    slug: 'business',
    basePrice: 4500,
    timeline: '3–5 weeks',
    idealFor: 'Brands ready to sell products 24/7',
    aura: 'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.25), transparent 68%)',
    hairline: 'from-violet-500 via-fuchsia-500 to-rose-500',
    includes: [
      'Full storefront, cart & order dashboard',
      'WiPay, Stripe & bank transfer checkout',
      'Product SEO & analytics tracking',
    ],
  },
  {
    id: 'custom',
    tab: 'Custom',
    name: 'Omega Suite',
    slug: 'pro',
    basePrice: 7500,
    timeline: '4–8+ weeks',
    idealFor: 'Portals, booking engines & custom apps',
    aura: 'radial-gradient(circle at 50% 50%, rgba(244,63,94,0.24), transparent 68%)',
    hairline: 'from-rose-500 via-violet-500 to-blue-500',
    includes: [
      'Bespoke platform & user role permissions',
      'Custom admin operations dashboard',
      'Third-party API & automation integrations',
    ],
  },
] as const;

const ADDONS = [
  { id: 'copywriting', label: 'Copywriting', price: 300 },
  { id: 'booking', label: 'Booking', price: 350 },
  { id: 'rush', label: 'Rush', price: 350 },
] as const;

function RollingPrice({ value }: { value: number }) {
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

export const HeroSection = ({ content }: HeroSectionProps) => {
  const [selectedPkg, setSelectedPkg] = useState<(typeof PACKAGES)[number]['id']>('starter');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const activePkg = PACKAGES.find((p) => p.id === selectedPkg) ?? PACKAGES[1];
  const activeAddonLabels = ADDONS.filter((a) => selectedAddons.includes(a.id)).map((a) => a.label);
  const addonsTotal = ADDONS.reduce(
    (sum, addon) => (selectedAddons.includes(addon.id) ? sum + addon.price : sum),
    0
  );
  const estimatedTotal = activePkg.basePrice + addonsTotal;

  const quoteQuery = new URLSearchParams({
    package: activePkg.slug,
    estimate: `${estimatedTotal}`,
    ...(activeAddonLabels.length > 0 ? { addons: activeAddonLabels.join(', ') } : {}),
  }).toString();

  const whatsappEstimateText = encodeURIComponent(
    `Hi IllusionTech! I used your instant estimator:\n• Package: ${activePkg.name} ($${activePkg.basePrice.toLocaleString()} TTD)\n${
      activeAddonLabels.length > 0 ? `• Add-ons: ${activeAddonLabels.join(', ')}\n` : ''
    }• Estimated Total: $${estimatedTotal.toLocaleString()} TTD`
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const rawHeading = content.homeHeroHeading ?? 'Modern Web Engineering, Built to Convert.';
  const words = rawHeading.trim().split(/\s+/);
  const splitIndex = words.length > 3 ? words.length - 3 : Math.max(0, words.length - 1);
  const leadHeading = words.slice(0, splitIndex).join(' ');
  const accentHeading = words.slice(splitIndex).join(' ');

  return (
    <section className="relative pt-24 sm:pt-28 md:min-h-screen md:flex md:flex-col md:justify-between overflow-hidden bg-background">
      {/* Precision Architectural Grid + Subtle Dot Matrix */}
      <div className="absolute inset-0 bg-grid-modern pointer-events-none" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          backgroundPosition: '-0.5px -0.5px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 90%)',
        }}
        aria-hidden="true"
      />

      {/* Lightweight GPU-friendly Radial Light Field (zero CSS blur filters) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 55% at 76% 32%, rgba(139,92,246,0.16), rgba(244,63,94,0.08) 45%, transparent 72%), radial-gradient(40% 50% at 24% 80%, rgba(59,130,246,0.12), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 my-auto pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="mb-3.5 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-[11px] sm:text-xs font-mono text-muted-foreground shadow-sm">
              <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
              </span>
              <span>Trinidad &amp; Tobago • Founding Client Rates</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-[60px] font-extrabold tracking-tight text-foreground leading-[1.07]">
              {leadHeading ? `${leadHeading} ` : ''}
              <span className="bg-gradient-to-r from-rose-500 via-violet-500 to-blue-500 bg-clip-text text-transparent">
                {accentHeading}
              </span>
            </h1>

            <p className="mt-3.5 sm:mt-5 max-w-xl text-sm sm:text-lg text-muted-foreground leading-relaxed">
              {content.homeHeroSubheading ??
                'Fast, custom-coded websites and web apps without agency bloat. Transparent TTD pricing, mobile-first craft, and direct WhatsApp support.'}
            </p>

            <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="default"
                className="group/cta relative overflow-hidden rounded-full px-6 sm:px-7 sm:h-11 shadow-md shadow-violet-500/15"
              >
                <Link href="/contact">
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 inline-flex items-center">
                    Start Your Project
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                  </span>
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                variant="outline"
                className="rounded-full px-6 sm:px-7 sm:h-11 bg-background/70"
              >
                <Link href="#services">{content.homeHeroCtaButtonText ?? 'View Packages'}</Link>
              </Button>
            </div>

            <div className="mt-4 sm:mt-5 flex items-center gap-2 text-[11px] sm:text-xs font-mono text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>2 Founding Client slots open · Avg. reply &lt; 1 hr</span>
            </div>
          </div>

          {/* Right Column: Precision Frosted Scope & Estimate Card */}
          <div className="lg:col-span-6 xl:col-span-5 relative">
            {/* Tier-Adaptive Ambient Aura (pure gradient, no heavy blur filter) */}
            <div
              className="pointer-events-none absolute -inset-10 transition-opacity duration-500"
              style={{ background: activePkg.aura }}
              aria-hidden="true"
            />

            <div className="relative max-w-md mx-auto lg:ml-auto rounded-3xl border border-border/80 bg-card/85 backdrop-blur-md shadow-xl overflow-hidden">
              {/* Tier-Adaptive Top Gradient Hairline */}
              <div
                className={`h-0.5 w-full bg-gradient-to-r ${activePkg.hairline} transition-colors duration-300`}
                aria-hidden="true"
              />

              <div className="p-4 sm:p-6">
                {/* 4-Tier Pill Switcher */}
                <div className="grid grid-cols-4 gap-1 rounded-xl bg-muted/60 p-1 border border-border/60 mb-4 sm:mb-5">
                  {PACKAGES.map((pkg) => {
                    const isSelected = pkg.id === selectedPkg;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkg(pkg.id)}
                        className={`rounded-lg py-1.5 text-[11px] sm:text-xs font-medium transition-colors text-center ${
                          isSelected
                            ? 'bg-background text-foreground font-semibold shadow-sm border border-border/80'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {pkg.tab}
                      </button>
                    );
                  })}
                </div>

                {/* Informative Package Breakdown */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePkg.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14 }}
                    className="space-y-3.5 sm:space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-base sm:text-lg font-bold text-foreground">{activePkg.name}</h2>
                        <p className="text-xs text-muted-foreground mt-0.5">{activePkg.idealFor}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-muted/70 border border-border/70 text-muted-foreground whitespace-nowrap">
                        <Clock className="w-3 h-3 text-accent" />
                        {activePkg.timeline}
                      </span>
                    </div>

                    <ul className="space-y-1.5 sm:space-y-2 rounded-2xl bg-background/60 border border-border/60 p-3 sm:p-3.5">
                      {activePkg.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-foreground/90">
                          <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                {/* Optional Add-On Pills */}
                <div className="mt-4 pt-3.5 border-t border-border/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      Optional Add-ons
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-500" /> 50/50 split
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ADDONS.map((addon) => {
                      const active = selectedAddons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                            active
                              ? 'border-violet-500/60 bg-violet-500/15 text-foreground font-semibold'
                              : 'border-border/70 bg-background/40 text-muted-foreground hover:text-foreground hover:border-foreground/30'
                          }`}
                        >
                          {active ? (
                            <Check className="w-3 h-3 text-violet-500" />
                          ) : (
                            <Plus className="w-3 h-3 opacity-60" />
                          )}
                          <span>{addon.label}</span>
                          <span className="font-mono opacity-75">+${addon.price}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Frosted Price & CTA Footer */}
              <div className="px-4 sm:px-6 py-3.5 border-t border-border/60 bg-muted/40 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Estimated Starting Total
                  </p>
                  <p className="text-xl font-extrabold font-mono text-foreground">
                    <RollingPrice value={estimatedTotal} />{' '}
                    <span className="text-xs font-normal text-muted-foreground">TTD</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button asChild size="sm" variant="outline" className="rounded-full px-3.5 bg-background/70">
                    <a
                      href={`https://wa.me/18684671453?text=${whatsappEstimateText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="sm" className="rounded-full px-4">
                    <Link href={`/contact?${quoteQuery}`}>
                      Lock Quote
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Marquee at the Bottom of the Hero Viewport */}
      <div className="relative z-10 w-full mt-auto">
        <StudioMarquee />
      </div>
    </section>
  );
};
