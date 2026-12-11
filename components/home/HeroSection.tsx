'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';

interface HeroSectionProps {
  content: IPageContentData;
}

const PACKAGES = [
  { id: 'launchpad', name: 'Launchpad (1-Page)', basePrice: 1200, timeline: '5–7 days' },
  { id: 'starter', name: 'Business Starter', basePrice: 2500, timeline: '2–3 weeks' },
  { id: 'ecommerce', name: 'E-Commerce Store', basePrice: 4500, timeline: '3–5 weeks' },
] as const;

const ADDONS = [
  { id: 'copywriting', label: 'Copywriting & Assets', price: 300 },
  { id: 'booking', label: 'Booking / Calendar', price: 350 },
  { id: 'rush', label: 'Rush Delivery', price: 350 },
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

    const normX = (relX / rect.width - 0.5) * -20;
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
    package: activePkg.id === 'launchpad' ? 'solo-showcase' : activePkg.id === 'ecommerce' ? 'business' : 'starter',
    estimate: `${estimatedTotal}`,
    ...(activeAddonLabels.length > 0 ? { addons: activeAddonLabels.join(', ') } : {}),
  }).toString();

  const whatsappEstimateText = encodeURIComponent(
    `Hi IllusionTech! I used your quote estimator:\n• Package: ${activePkg.name} ($${activePkg.basePrice.toLocaleString()} TTD)\n${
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
      className="group/hero relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-background border-b border-border/60"
    >
      <div className="absolute inset-0 bg-grid-modern pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 hero-ambient-glow pointer-events-none" aria-hidden="true" />

      {/* Feathered, Cursor-Reactive Atmospheric Sculpture */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage: 'radial-gradient(ellipse 72% 80% at 65% 48%, black 22%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 72% 80% at 65% 48%, black 22%, transparent 78%)',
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
            'radial-gradient(520px circle at var(--hero-x, 60%) var(--hero-y, 45%), color-mix(in oklab, hsl(var(--accent)) 14%, transparent), transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Crisp Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-mono text-muted-foreground backdrop-blur-sm shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>Trinidad &amp; Tobago • Founding Client Rates</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.08]">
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
              <Button asChild size="large" variant="outline" className="rounded-full px-7 bg-card/60 backdrop-blur-sm">
                <Link href="#services">
                  {content.homeHeroCtaButtonText ?? 'View Packages'}
                </Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground">
              <span>⚡ Next.js &amp; TypeScript</span>
              <span>📱 Mobile-First UI</span>
              <span>🇹🇹 Local TTD Pricing</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Live Quote Estimator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-card/90 backdrop-blur-md p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-border pb-4 mb-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-accent font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Instant Estimate
                  </p>
                  <h2 className="text-lg font-bold text-card-foreground mt-0.5">
                    Build Your Package
                  </h2>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                  {activePkg.timeline}
                </span>
              </div>

              {/* Base Package Selector */}
              <div className="space-y-2 mb-5">
                <p className="text-xs font-medium text-muted-foreground">1. Base Package</p>
                <div className="grid grid-cols-1 gap-2">
                  {PACKAGES.map((pkg) => {
                    const isSelected = pkg.id === selectedPkg;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkg(pkg.id)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${
                          isSelected
                            ? 'border-accent bg-accent/10 text-foreground font-semibold'
                            : 'border-border bg-background/60 text-muted-foreground hover:border-foreground/30'
                        }`}
                      >
                        <span>{pkg.name}</span>
                        <span className="font-mono text-xs">
                          ${pkg.basePrice.toLocaleString()} TTD
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-medium text-muted-foreground">2. Optional Add-ons</p>
                <div className="flex flex-wrap gap-2">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-all ${
                          active
                            ? 'border-accent bg-accent text-accent-foreground font-medium'
                            : 'border-border bg-background/60 text-muted-foreground hover:border-foreground/30'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        <span>{addon.label}</span>
                        <span className="font-mono opacity-80">+${addon.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Total & CTA */}
              <div className="rounded-xl bg-muted/70 border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    Estimated Total
                  </p>
                  <p className="text-2xl font-extrabold font-mono text-foreground">
                    ${estimatedTotal.toLocaleString()}{' '}
                    <span className="text-xs font-normal text-muted-foreground">TTD</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button asChild size="sm" variant="outline" className="rounded-full px-3.5">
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
                      Request Quote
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
