'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Plus, Check } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';

interface HeroSectionProps {
  content: IPageContentData;
}

const PACKAGES = [
  { id: 'launchpad', name: 'Launchpad', detail: '1-Page Site', basePrice: 1200, timeline: '5–7 days' },
  { id: 'starter', name: 'Business', detail: 'Up to 5 Pages', basePrice: 2500, timeline: '2–3 weeks' },
  { id: 'ecommerce', name: 'E-Commerce', detail: 'Full Store', basePrice: 4500, timeline: '3–5 weeks' },
] as const;

const ADDONS = [
  { id: 'copywriting', label: 'Copywriting', price: 300 },
  { id: 'booking', label: 'Booking', price: 350 },
  { id: 'rush', label: 'Rush', price: 350 },
] as const;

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

    const normX = (relX / rect.width - 0.5) * -22;
    const normY = (relY / rect.height - 0.5) * -14;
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
    package:
      activePkg.id === 'launchpad'
        ? 'solo-showcase'
        : activePkg.id === 'ecommerce'
        ? 'business'
        : 'starter',
    estimate: `${estimatedTotal}`,
    ...(activeAddonLabels.length > 0 ? { addons: activeAddonLabels.join(', ') } : {}),
  }).toString();

  const whatsappEstimateText = encodeURIComponent(
    `Hi IllusionTech! I used your hero estimator:\n• Package: ${activePkg.name} ($${activePkg.basePrice.toLocaleString()} TTD)\n${
      activeAddonLabels.length > 0 ? `• Add-ons: ${activeAddonLabels.join(', ')}\n` : ''
    }• Estimated Total: $${estimatedTotal.toLocaleString()} TTD`
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="group/hero relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-background border-b border-border/60"
    >
      <div className="absolute inset-0 bg-grid-modern pointer-events-none" aria-hidden="true" />

      {/* Harmonized Brand Aura (Violet + Coral + Electric Blue) */}
      <div
        className="pointer-events-none absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full blur-[130px] opacity-25 dark:opacity-20"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(139,92,246,0.55), rgba(244,63,94,0.35) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* Feathered, Cursor-Reactive Atmospheric Sculpture */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage: 'radial-gradient(ellipse 72% 80% at 68% 46%, black 22%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 72% 80% at 68% 46%, black 22%, transparent 78%)',
        }}
        aria-hidden="true"
      >
        <div
          className="absolute -inset-6 transition-transform duration-300 ease-out will-change-transform"
          style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)` }}
        >
          <Image
            src="/images/hero-sculpture.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55 mix-blend-multiply dark:opacity-35 dark:mix-blend-screen dark:saturate-150"
          />
        </div>
      </div>

      {/* Interactive Chromatic Light Lens following cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(520px circle at var(--hero-x, 60%) var(--hero-y, 45%), rgba(139,92,246,0.14), rgba(244,63,94,0.06) 45%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        {/* Top Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-background/60 px-3.5 py-1.5 text-xs font-mono text-muted-foreground backdrop-blur-md shadow-sm">
            <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
              <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
            </span>
            <span>Trinidad &amp; Tobago • Founding Client Rates</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-extrabold tracking-tight text-foreground leading-[1.06]">
            {content.homeHeroHeading ?? 'Modern Web Engineering, Built to Convert.'}
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            {content.homeHeroSubheading ??
              'Fast, custom-coded websites and web apps without agency bloat. Transparent TTD pricing, mobile-first craft, and direct WhatsApp support.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button asChild size="large" className="rounded-full px-7 shadow-sm">
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="large" variant="outline" className="rounded-full px-7 bg-background/50 backdrop-blur-md">
              <Link href="#services">
                {content.homeHeroCtaButtonText ?? 'View Packages'}
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Integrated Spatial Glass Estimate Dock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
          className="mt-14 lg:mt-16 rounded-2xl border border-white/25 dark:border-white/10 bg-background/55 dark:bg-zinc-950/55 backdrop-blur-2xl p-3 sm:p-4 shadow-[0_20px_70px_-20px_rgba(139,92,246,0.22)]"
        >
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* Tier Segmented Control with Sliding Pill */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-muted/60 p-1 border border-border/60">
              {PACKAGES.map((pkg) => {
                const isSelected = pkg.id === selectedPkg;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkg(pkg.id)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                      isSelected ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="heroTierPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-background shadow-sm border border-border/80"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{pkg.name}</span>
                      <span className="hidden sm:inline text-[11px] font-mono text-muted-foreground">
                        {pkg.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Minimal Add-on Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mr-1">
                Boost:
              </span>
              {ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all ${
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
                    <span className="font-mono text-[11px] opacity-75">+${addon.price}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Price Readout + Actions */}
            <div className="flex items-center justify-between xl:justify-end gap-4 pt-2 xl:pt-0 border-t xl:border-t-0 border-border/50">
              <div className="flex items-baseline gap-2">
                <motion.span
                  key={estimatedTotal}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl sm:text-2xl font-extrabold font-mono text-foreground"
                >
                  ${estimatedTotal.toLocaleString()}
                </motion.span>
                <span className="text-xs font-mono text-muted-foreground">
                  TTD · {activePkg.timeline}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="outline" className="rounded-full px-3.5 bg-background/60">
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
    </section>
  );
};
