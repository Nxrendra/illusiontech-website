'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="group/hero relative pt-20 pb-12 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 overflow-hidden bg-background border-b border-border/60"
    >
      <div className="absolute inset-0 bg-grid-modern pointer-events-none" aria-hidden="true" />

      {/* Harmonized Brand Aura (Violet + Coral) */}
      <div
        className="pointer-events-none absolute -top-24 right-[8%] w-[460px] h-[460px] rounded-full blur-[120px] opacity-25 dark:opacity-20"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(139,92,246,0.55), rgba(244,63,94,0.35) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* Razor-Sharp Vector Iridescent Ribbon Sculpture (Retina Crisp at Any Resolution) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage: 'radial-gradient(ellipse 76% 82% at 68% 48%, black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 76% 82% at 68% 48%, black 30%, transparent 80%)',
        }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
          style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
        >
          <svg
            viewBox="0 0 1440 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover opacity-80 dark:opacity-70"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="ribbonA" x1="200" y1="100" x2="1300" y2="700" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.05" />
                <stop offset="35%" stopColor="#8b5cf6" stopOpacity="0.38" />
                <stop offset="70%" stopColor="#f43f5e" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="ribbonB" x1="350" y1="680" x2="1380" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.05" />
                <stop offset="45%" stopColor="#6366f1" stopOpacity="0.32" />
                <stop offset="80%" stopColor="#f43f5e" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="prismFacet" x1="780" y1="120" x2="1260" y2="620" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            <path
              d="M420 660C620 520 710 210 980 180C1210 155 1320 380 1460 280"
              stroke="url(#ribbonA)"
              strokeWidth="96"
              strokeLinecap="round"
            />
            <path
              d="M480 150C720 190 830 560 1120 540C1290 528 1380 390 1480 460"
              stroke="url(#ribbonB)"
              strokeWidth="72"
              strokeLinecap="round"
            />
            <path
              d="M640 720C820 560 920 310 1160 260C1320 226 1410 310 1480 260"
              stroke="url(#prismFacet)"
              strokeWidth="2"
            />
            <path
              d="M540 200C760 250 880 510 1180 490C1320 480 1400 390 1480 430"
              stroke="url(#prismFacet)"
              strokeWidth="1.5"
            />
            <circle cx="1060" cy="340" r="190" stroke="url(#prismFacet)" strokeWidth="1" strokeDasharray="6 8" />
            <circle cx="1060" cy="340" r="120" stroke="url(#ribbonA)" strokeWidth="1.5" />
          </svg>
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
          {/* Left Column: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-7"
          >
            <div className="mb-3.5 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/65 px-3 py-1 text-[11px] sm:text-xs font-mono text-muted-foreground backdrop-blur-md shadow-sm">
              <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
              </span>
              <span>Trinidad &amp; Tobago • Founding Client Rates</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-[60px] font-extrabold tracking-tight text-foreground leading-[1.08]">
              {content.homeHeroHeading ?? 'Modern Web Engineering, Built to Convert.'}
            </h1>

            <p className="mt-3.5 sm:mt-5 max-w-xl text-sm sm:text-lg text-muted-foreground leading-relaxed">
              {content.homeHeroSubheading ??
                'Fast, custom-coded websites and web apps without agency bloat. Transparent TTD pricing, mobile-first craft, and direct WhatsApp support.'}
            </p>

            <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="default" className="rounded-full px-6 sm:px-7 sm:h-11 shadow-sm">
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                variant="outline"
                className="rounded-full px-6 sm:px-7 sm:h-11 bg-background/55 backdrop-blur-md"
              >
                <Link href="#services">{content.homeHeroCtaButtonText ?? 'View Packages'}</Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Seamless Frosted Scope & Estimate Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-5"
          >
            <div className="relative max-w-md mx-auto lg:ml-auto rounded-3xl border border-white/30 dark:border-white/10 bg-background/60 dark:bg-zinc-950/60 backdrop-blur-2xl shadow-[0_24px_80px_-20px_rgba(139,92,246,0.28)] overflow-hidden">
              {/* Subtle ITD-inspired top gradient hairline */}
              <div
                className="h-0.5 w-full bg-gradient-to-r from-rose-500/80 via-violet-500/80 to-blue-500/80"
                aria-hidden="true"
              />

              <div className="p-4 sm:p-6">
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
                    className="space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-foreground">{activePkg.name}</h2>
                        <p className="text-xs text-muted-foreground mt-0.5">{activePkg.idealFor}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-muted/70 border border-border/70 text-muted-foreground whitespace-nowrap">
                        <Clock className="w-3 h-3 text-accent" />
                        {activePkg.timeline}
                      </span>
                    </div>

                    <ul className="space-y-1.5 sm:space-y-2 rounded-2xl bg-background/50 border border-border/60 p-3 sm:p-3.5">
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
                <div className="mt-4 pt-4 border-t border-border/50">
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
              <div className="px-5 sm:px-6 py-3.5 border-t border-border/60 bg-muted/40 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Estimated Starting Total
                  </p>
                  <motion.p
                    key={estimatedTotal}
                    initial={{ opacity: 0, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-extrabold font-mono text-foreground"
                  >
                    ${estimatedTotal.toLocaleString()}{' '}
                    <span className="text-xs font-normal text-muted-foreground">TTD</span>
                  </motion.p>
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
