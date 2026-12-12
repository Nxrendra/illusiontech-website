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
    aura: 'radial-gradient(circle at 50% 50%, rgba(16,185,129,0.28), transparent 70%)',
    hairline: 'from-emerald-400 via-teal-400 to-blue-500',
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
    aura: 'radial-gradient(circle at 50% 50%, rgba(59,130,246,0.32), transparent 70%)',
    hairline: 'from-blue-400 via-indigo-400 to-violet-500',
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
    aura: 'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.34), transparent 70%)',
    hairline: 'from-violet-400 via-fuchsia-400 to-rose-500',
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
    aura: 'radial-gradient(circle at 50% 50%, rgba(244,63,94,0.32), transparent 70%)',
    hairline: 'from-rose-400 via-violet-400 to-blue-500',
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
    <section className="relative pt-24 sm:pt-28 md:min-h-screen md:flex md:flex-col md:justify-between overflow-hidden bg-[#09090d] text-white">
      {/* Subtle Dark Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Sculpted Right-Side Visual Canvas (#1 + #3) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%] overflow-hidden"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 85% at 70% 48%, black 35%, transparent 88%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 70% 48%, black 35%, transparent 88%)',
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/craft-architecture.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-center opacity-55 lg:opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090d] via-[#09090d]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-[#09090d]/60" />
      </div>

      {/* Ambient Brand Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 55% at 75% 40%, rgba(139,92,246,0.22), rgba(244,63,94,0.12) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10 my-auto pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] sm:text-xs font-mono text-zinc-300 backdrop-blur-md">
              <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
              </span>
              <span>Trinidad &amp; Tobago • Founding Client Rates</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-[58px] font-extrabold tracking-tight text-white leading-[1.07]">
              {leadHeading ? `${leadHeading} ` : ''}
              <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                {accentHeading}
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-lg text-zinc-300 leading-relaxed">
              {content.homeHeroSubheading ??
                'Fast, custom-coded websites and web apps without agency bloat. Transparent TTD pricing, mobile-first craft, and direct WhatsApp support.'}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="default"
                className="group/cta relative overflow-hidden rounded-full px-6 sm:px-7 sm:h-11 bg-white text-zinc-950 hover:bg-zinc-100 shadow-lg shadow-violet-500/20"
              >
                <Link href="/contact">
                  <span
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-black/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 inline-flex items-center font-semibold">
                    Start Your Project
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                  </span>
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                variant="outline-light"
                className="rounded-full px-6 sm:px-7 sm:h-11 bg-white/5 backdrop-blur-md"
              >
                <Link href="#services">{content.homeHeroCtaButtonText ?? 'View Packages'}</Link>
              </Button>
            </div>

            <div className="mt-4 sm:mt-5 flex items-center gap-2 text-[11px] sm:text-xs font-mono text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>2 Founding Client slots open · Avg. reply &lt; 1 hr</span>
            </div>
          </div>

          {/* Right Column: Clean 2-Image Visual Showcase + Scope Card (Zero Overlap) */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            {/* Tier-Adaptive Ambient Aura */}
            <div
              className="pointer-events-none absolute -inset-8 transition-opacity duration-500"
              style={{ background: activePkg.aura }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-md mx-auto lg:ml-auto space-y-3">
              {/* Top 2-Image Visual Strip (Unblocked, Crisp Framing) */}
              <div className="hidden sm:grid grid-cols-2 gap-3">
                <div className="group/img relative h-28 rounded-2xl overflow-hidden border border-white/15 bg-zinc-900 shadow-lg">
                  <Image
                    src="/images/craft-mobile.jpg"
                    alt="Mobile-first glass UI craft"
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[10px] font-mono uppercase tracking-wider text-white/90">
                    Mobile Craft
                  </span>
                </div>

                <div className="group/img relative h-28 rounded-2xl overflow-hidden border border-white/15 bg-zinc-900 shadow-lg">
                  <Image
                    src="/images/studio-showcase.jpg"
                    alt="Modern web dashboard interface"
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[10px] font-mono uppercase tracking-wider text-white/90">
                    Custom Systems
                  </span>
                </div>
              </div>

              {/* Foreground Frosted Dark Glass Scope & Estimate Card */}
              <div className="rounded-3xl border border-white/15 bg-zinc-950/80 backdrop-blur-md shadow-[0_24px_80px_-15px_rgba(0,0,0,0.75)] overflow-hidden">
                {/* Tier-Adaptive Top Gradient Hairline */}
                <div
                  className={`h-0.5 w-full bg-gradient-to-r ${activePkg.hairline} transition-colors duration-300`}
                  aria-hidden="true"
                />

                <div className="p-4 sm:p-6">
                  {/* 4-Tier Pill Switcher */}
                  <div className="grid grid-cols-4 gap-1 rounded-xl bg-white/5 p-1 border border-white/10 mb-4 sm:mb-5">
                    {PACKAGES.map((pkg) => {
                      const isSelected = pkg.id === selectedPkg;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPkg(pkg.id)}
                          className={`rounded-lg py-1.5 text-[11px] sm:text-xs font-medium transition-colors text-center ${
                            isSelected
                              ? 'bg-white text-zinc-950 font-semibold shadow-sm'
                              : 'text-zinc-400 hover:text-white'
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
                          <h2 className="text-base sm:text-lg font-bold text-white">{activePkg.name}</h2>
                          <p className="text-xs text-zinc-400 mt-0.5">{activePkg.idealFor}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 whitespace-nowrap">
                          <Clock className="w-3 h-3 text-violet-400" />
                          {activePkg.timeline}
                        </span>
                      </div>

                      <ul className="space-y-1.5 sm:space-y-2 rounded-2xl bg-white/[0.04] border border-white/10 p-3 sm:p-3.5">
                        {activePkg.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-200">
                            <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>

                  {/* Optional Add-On Pills */}
                  <div className="mt-4 pt-3.5 border-t border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                        Optional Add-ons
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" /> 50/50 split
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
                                ? 'border-violet-400/70 bg-violet-500/20 text-white font-semibold'
                                : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white hover:border-white/30'
                            }`}
                          >
                            {active ? (
                              <Check className="w-3 h-3 text-violet-300" />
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
                <div className="px-4 sm:px-6 py-3.5 border-t border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      Estimated Starting Total
                    </p>
                    <p className="text-xl font-extrabold font-mono text-white">
                      <RollingPrice value={estimatedTotal} />{' '}
                      <span className="text-xs font-normal text-zinc-400">TTD</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      asChild
                      size="sm"
                      variant="outline-light"
                      className="rounded-full px-3.5 bg-white/5"
                    >
                      <a
                        href={`https://wa.me/18684671453?text=${whatsappEstimateText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      className="rounded-full px-4 bg-white text-zinc-950 hover:bg-zinc-100 font-semibold"
                    >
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
      </div>

      {/* Pinned Marquee at the Bottom of the Dark Hero */}
      <div className="relative z-10 w-full mt-auto border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <StudioMarquee />
      </div>
    </section>
  );
};
