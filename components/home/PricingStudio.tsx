'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check, Plus, Clock, Sparkles, ShieldCheck } from 'lucide-react';

const PROJECT_PACKAGES = [
  {
    id: 'launchpad',
    tab: 'Launchpad',
    name: 'Launchpad (1-Page)',
    slug: 'solo-showcase',
    basePrice: 1200,
    timeline: '5–7 days',
    idealFor: 'Freelancers & micro-businesses',
    popular: false,
    includes: [
      'Custom mobile-first single-page layout',
      'Direct WhatsApp & contact lead form',
      'Fast Next.js hosting & basic SEO setup',
    ],
  },
  {
    id: 'starter',
    tab: 'Business Starter',
    name: 'Business Starter',
    slug: 'starter',
    basePrice: 2500,
    timeline: '2–3 weeks',
    idealFor: 'Growing teams needing 3–5 pages',
    popular: true,
    includes: [
      'Up to 5 custom-designed pages',
      'Easy CMS editing + WhatsApp/lead capture',
      'Local Trinidad & Tobago SEO foundations',
    ],
  },
  {
    id: 'ecommerce',
    tab: 'E-Commerce',
    name: 'E-Commerce Store',
    slug: 'business',
    basePrice: 4500,
    timeline: '3–5 weeks',
    idealFor: 'Brands ready to sell online 24/7',
    popular: false,
    includes: [
      'Full storefront, cart & order dashboard',
      'WiPay, Stripe & bank transfer checkout',
      'Product SEO & analytics tracking',
    ],
  },
  {
    id: 'custom',
    tab: 'Omega Suite',
    name: 'Omega Suite',
    slug: 'pro',
    basePrice: 7500,
    timeline: '4–8+ weeks',
    idealFor: 'Custom portals, booking & SaaS apps',
    popular: false,
    includes: [
      'Bespoke platform & user role permissions',
      'Custom admin operations dashboard',
      'Third-party API & AI integrations',
    ],
  },
] as const;

const CARE_PLANS = [
  {
    id: 'support-basic',
    tab: 'Essential Care',
    name: 'Essential Maintenance',
    slug: 'support-basic',
    basePrice: 250,
    timeline: 'Monthly',
    idealFor: 'Small sites & landing pages',
    popular: false,
    includes: [
      'Daily cloud backups & uptime monitoring',
      'Security patches & SSL checks',
      '1 hour of content updates / month',
    ],
  },
  {
    id: 'support-growth',
    tab: 'Standard Support',
    name: 'Standard Support',
    slug: 'support-growth',
    basePrice: 500,
    timeline: 'Monthly',
    idealFor: 'Growing & active businesses',
    popular: true,
    includes: [
      'Everything in Essential Care',
      '3 hours of content/design updates / month',
      'Speed & SEO checkups + priority WhatsApp',
    ],
  },
  {
    id: 'support-premium',
    tab: 'Premium Partner',
    name: 'Premium Partner',
    slug: 'support-premium',
    basePrice: 900,
    timeline: 'Monthly',
    idealFor: 'Mission-critical stores & platforms',
    popular: false,
    includes: [
      'Everything in Standard Support',
      '5+ hours updates, new sections & staging',
      'Monthly strategy call & fastest SLA',
    ],
  },
] as const;

const ADDONS = [
  { id: 'copywriting', label: 'Copywriting & Assets', price: 300 },
  { id: 'booking', label: 'Booking / Calendar', price: 350 },
  { id: 'rush', label: 'Rush 5-Day Delivery', price: 350 },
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

export default function PricingStudio() {
  const [mode, setMode] = useState<'builds' | 'care'>('builds');
  const [selectedPkgId, setSelectedPkgId] = useState<string>('starter');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const activeList = mode === 'builds' ? PROJECT_PACKAGES : CARE_PLANS;
  const activePkg = activeList.find((p) => p.id === selectedPkgId) ?? activeList[mode === 'builds' ? 1 : 1];

  const activeAddons = mode === 'builds' ? ADDONS.filter((a) => selectedAddons.includes(a.id)) : [];
  const addonsTotal = activeAddons.reduce((sum, a) => sum + a.price, 0);
  const estimatedTotal = activePkg.basePrice + addonsTotal;
  const depositToday = Math.round(estimatedTotal * 0.5);

  const handleModeSwitch = (nextMode: 'builds' | 'care') => {
    setMode(nextMode);
    setSelectedPkgId(nextMode === 'builds' ? 'starter' : 'support-growth');
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quoteQuery = new URLSearchParams({
    package: activePkg.slug,
    estimate: `${estimatedTotal}`,
    ...(activeAddons.length > 0 ? { addons: activeAddons.map((a) => a.label).join(', ') } : {}),
  }).toString();

  const whatsappEstimateText = encodeURIComponent(
    `Hi IllusionTech! I configured a quote on your Pricing Studio:\n• ${activePkg.name}: $${activePkg.basePrice.toLocaleString()} TTD${
      mode === 'care' ? '/mo' : ''
    }\n${
      activeAddons.length > 0
        ? `• Add-ons: ${activeAddons.map((a) => `${a.label} (+$${a.price})`).join(', ')}\n`
        : ''
    }• Total: $${estimatedTotal.toLocaleString()} TTD${mode === 'care' ? '/mo' : ''}`
  );

  return (
    <section
      id="pricing"
      className="relative py-16 md:py-20 md:min-h-screen md:flex md:flex-col md:justify-center bg-[#09090d] text-white overflow-hidden"
    >
      {/* Subtle Grid + Brand Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 50% 15%, rgba(139,92,246,0.18), rgba(244,63,94,0.08) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        {/* Header + Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2">
              Transparent Pricing Studio
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Clear TTD pricing. Zero surprises.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Project Builds vs Monthly Care Switch */}
            <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-1">
              <button
                type="button"
                onClick={() => handleModeSwitch('builds')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'builds'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Project Builds
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('care')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'care'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Monthly Care
              </button>
            </div>
          </div>
        </div>

        {/* Global Booster Pills (Builds Mode) */}
        {mode === 'builds' && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mr-1">
              Add Boosters:
            </span>
            {ADDONS.map((addon) => {
              const active = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    active
                      ? 'border-violet-400/70 bg-violet-500/20 text-white font-semibold'
                      : 'border-white/15 bg-white/5 text-zinc-300 hover:text-white hover:border-white/30'
                  }`}
                >
                  {active ? <Check className="w-3 h-3 text-violet-300" /> : <Plus className="w-3 h-3 opacity-60" />}
                  <span>{addon.label}</span>
                  <span className="font-mono text-[11px] opacity-75">+${addon.price}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Side-by-Side Tier Comparison Row */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            mode === 'builds' ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-3.5 mb-6`}
        >
          {activeList.map((pkg) => {
            const isSelected = pkg.id === activePkg.id;
            const cardPrice = pkg.basePrice + addonsTotal;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setSelectedPkgId(pkg.id)}
                className={`relative text-left rounded-2xl p-4 sm:p-5 border transition-all ${
                  isSelected
                    ? 'border-violet-400/80 bg-white/[0.08] shadow-lg shadow-violet-500/10'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-2.5 right-4 text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r from-rose-500 via-violet-500 to-blue-500 text-white font-semibold shadow-sm">
                    Most Popular
                  </span>
                )}
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1.5">
                  <span>{pkg.timeline}</span>
                  {isSelected && <span className="text-emerald-400">● Selected</span>}
                </div>
                <p className="text-base font-bold text-white">{pkg.tab}</p>
                <p className="text-xs text-zinc-400 mt-0.5 line-clamp-1">{pkg.idealFor}</p>
                <p className="mt-3 text-xl font-extrabold font-mono text-white">
                  ${cardPrice.toLocaleString()}
                  <span className="text-xs font-normal text-zinc-400">
                    {' '}
                    TTD{mode === 'care' ? '/mo' : ''}
                  </span>
                </p>
              </button>
            );
          })}
        </div>

        {/* Wide 3-Column Live Document Receipt Ledger */}
        <div className="rounded-3xl border border-white/15 bg-zinc-950/90 backdrop-blur-md overflow-hidden shadow-2xl">
          <div className="h-0.5 w-full bg-gradient-to-r from-rose-500 via-violet-500 to-blue-500" />
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Col 1: Deliverables */}
            <div className="lg:col-span-5 p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePkg.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold text-white">{activePkg.name}</h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3 h-3 text-violet-400" />
                      {activePkg.timeline}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {activePkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Col 2: Founding Client Perk & Ownership */}
            <div className="lg:col-span-3 p-5 sm:p-6 flex flex-col justify-between bg-white/[0.02]">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-violet-400 flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Founding Client Perk
                </p>
                <p className="text-sm font-semibold text-white">
                  {mode === 'builds'
                    ? '1st Month Essential Care Included ($250 Value)'
                    : 'Cancel or Pause Anytime'}
                </p>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  {mode === 'builds'
                    ? 'Available on select new builds in exchange for a short testimonial & showcase.'
                    : 'No long-term lock-in. Keep your backups, updates, and priority WhatsApp access.'}
                </p>
              </div>
              <p className="mt-4 text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                100% Domain &amp; Code Ownership
              </p>
            </div>

            {/* Col 3: Live Itemized TTD Receipt + Actions */}
            <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between bg-white/[0.03]">
              <div className="space-y-1.5 text-xs font-mono mb-4">
                <div className="flex justify-between text-zinc-400">
                  <span>{activePkg.tab}</span>
                  <span>${activePkg.basePrice.toLocaleString()} TTD</span>
                </div>
                {activeAddons.map((a) => (
                  <div key={a.id} className="flex justify-between text-violet-300">
                    <span>+ {a.label}</span>
                    <span>+${a.price.toLocaleString()} TTD</span>
                  </div>
                ))}
                <div className="border-t border-white/10 pt-2 mt-2 flex items-baseline justify-between">
                  <span className="text-zinc-300 uppercase">Estimated Total</span>
                  <span className="text-2xl font-extrabold text-white">
                    <RollingPrice value={estimatedTotal} />{' '}
                    <span className="text-xs font-normal text-zinc-400">
                      TTD{mode === 'care' ? '/mo' : ''}
                    </span>
                  </span>
                </div>
                {mode === 'builds' && (
                  <div className="flex justify-between text-[11px] text-emerald-400">
                    <span>50% Deposit to Start</span>
                    <span>${depositToday.toLocaleString()} TTD</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  asChild
                  size="sm"
                  className="flex-1 rounded-full bg-white text-zinc-950 hover:bg-zinc-100 font-semibold"
                >
                  <Link href={`/contact?${quoteQuery}`}>
                    Lock Quote <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline-light"
                  className="rounded-full px-4 bg-white/5"
                >
                  <a
                    href={`https://wa.me/18684671453?text=${whatsappEstimateText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
