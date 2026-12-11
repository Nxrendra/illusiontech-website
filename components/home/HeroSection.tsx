'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check, Plus, Clock, ShieldCheck } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';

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
    aura: 'radial-gradient(circle at 50% 45%, rgba(16,185,129,0.28), rgba(59,130,246,0.14) 55%, transparent 75%)',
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
    aura: 'radial-gradient(circle at 50% 45%, rgba(59,130,246,0.32), rgba(139,92,246,0.18) 55%, transparent 75%)',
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
    aura: 'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.34), rgba(244,63,94,0.18) 55%, transparent 75%)',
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
    aura: 'radial-gradient(circle at 50% 45%, rgba(244,63,94,0.32), rgba(139,92,246,0.24) 55%, transparent 75%)',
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
      duration: 0.45,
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
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    heroRef.current.style.setProperty('--hero-x', `${relX}px`);
    heroRef.current.style.setProperty('--hero-y', `${relY}px`);

    const normX = (relX / rect.width - 0.5) * -18;
    const normY = (relY / rect.height - 0.5) * -12;
    setParallax({ x: normX, y: normY });
  };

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

  // Split headline so the final two words carry the brand spectrum highlight
  const rawHeading = content.homeHeroHeading ?? 'Modern Web Engineering, Built to Convert.';
  const words = rawHeading.trim().split(/\s+/);
  const splitIndex = words.length > 3 ? words.length - 3 : Math.max(0, words.length - 1);
  const leadHeading = words.slice(0, splitIndex).join(' ');
  const accentHeading = words.slice(splitIndex).join(' ');

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="group/hero relative pt-20 pb-12 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 overflow-hidden bg-background border-b border-border/60"
    >
      {/* Precision Architectural Grid + Subtle Dot Matrix */}
      <div className="absolute inset-0 bg-grid-modern pointer-events-none" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          backgroundPosition: '-0.5px -0.5px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 30%, transparent 90%)',
        }}
        aria-hidden="true"
      />

      {/* Living, Breathing Multi-Layer Chromatic Light Field */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
        aria-hidden="true"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1], x: [0, 18, 0], y: [0, -14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 right-[4%] w-[540px] h-[540px] rounded-full blur-[120px] opacity-30 dark:opacity-25"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, rgba(139,92,246,0.55), rgba(244,63,94,0.35) 55%, transparent 75%)',
          }}
        />
        <motion.div
          animate={{ scale: [1.05, 0.96, 1.05], x: [0, -20, 0], y: [0, 16, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 left-[18%] w-[460px] h-[460px] rounded-full blur-[120px] opacity-25 dark:opacity-20"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.45), rgba(16,185,129,0.25) 60%, transparent 78%)',
          }}
        />
      </div>

      {/* Interactive Chromatic Light Lens following cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(500px circle at var(--hero-x, 60%) var(--hero-y, 45%), rgba(139,92,246,0.12), rgba(244,63,94,0.05) 45%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          {/* Left Column: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-7"
          >
            <div className="mb-3.5 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-3 py-1 text-[11px] sm:text-xs font-mono text-muted-foreground backdrop-blur-md shadow-sm">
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
                className="rounded-full px-6 sm:px-7 sm:h-11 bg-background/60 backdrop-blur-md"
              >
                <Link href="#services">{content.homeHeroCtaButtonText ?? 'View Packages'}</Link>
              </Button>
            </div>

            <div className="mt-4 sm:mt-5 flex items-center gap-2 text-[11px] sm:text-xs font-mono text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>2 Founding Client slots open · Avg. reply &lt; 1 hr</span>
            </div>
          </motion.div>

          {/* Right Column: Precision Frosted Scope & Estimate Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-5 relative"
          >
            {/* Tier-Adaptive Ambient Aura behind the card */}
            <div
              className="pointer-events-none absolute -inset-8 rounded-full blur-3xl transition-all duration-700 opacity-80"
              style={{ background: activePkg.aura }}
              aria-hidden="true"
            />

            <div className="relative max-w-md mx-auto lg:ml-auto rounded-3xl border border-white/30 dark:border-white/10 bg-background/65 dark:bg-zinc-950/65 backdrop-blur-2xl shadow-[0_24px_80px_-20px_rgba(0,0,0,0.18)] overflow-hidden">
              {/* Top Specular Edge Catch */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent dark:from-white/10"
                aria-hidden="true"
              />

              {/* Tier-Adaptive Top Gradient Hairline */}
              <div
                className={`relative z-10 h-0.5 w-full bg-gradient-to-r ${activePkg.hairline} transition-all duration-500`}
                aria-hidden="true"
              />

              <div className="relative z-10 p-4 sm:p-6">
                {/* 4-Tier Sliding Pill Switcher */}
                <div className="grid grid-cols-4 gap-1 rounded-xl bg-muted/60 p-1 border border-border/60 mb-4 sm:mb-5">
                  {PACKAGES.map((pkg) => {
                    const isSelected = pkg.id === selectedPkg;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkg(pkg.id)}
                        className={`relative rounded-lg py-1.5 text-[11px] sm:text-xs font-medium transition-colors text-center ${
                          isSelected ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="heroScopePill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-background shadow-sm border border-border/80"
                          />
                        )}
                        <span className="relative z-10">{pkg.tab}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Informative Package Breakdown */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePkg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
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

                    <ul className="space-y-1.5 sm:space-y-2 rounded-2xl bg-background/55 border border-border/60 p-3 sm:p-3.5">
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
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] transition-all ${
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
              <div className="relative z-10 px-4 sm:px-6 py-3.5 border-t border-border/60 bg-muted/40 flex flex-wrap items-center justify-between gap-3">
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};
