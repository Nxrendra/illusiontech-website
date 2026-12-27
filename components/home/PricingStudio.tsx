'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Check, Plus, Clock, ShieldCheck } from 'lucide-react';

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
    `Hi IllusionTech! I used your Pricing Studio:\n• Package: ${activePkg.name} ($${activePkg.basePrice.toLocaleString()} TTD)\n${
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
      id="pricing"
      className="py-20 md:py-28 md:min-h-screen md:flex md:flex-col md:justify-center bg-muted/40 border-y border-border/60"
    >
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            Transparent Pricing Studio
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Pick a base. Add only what you need.
          </h2>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            Lower than typical T&amp;T agency rates, with itemized Price Breakdowns and a 50/50 payment split.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Package & Add-on Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PACKAGES.map((pkg) => {
                const active = pkg.id === selectedPkg;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkg(pkg.id)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-accent bg-card shadow-md ring-1 ring-accent/40'
                        : 'border-border bg-card/60 hover:border-foreground/30'
                    }`}
                  >
                    <p className="text-xs font-mono text-muted-foreground">{pkg.timeline}</p>
                    <p className="text-sm sm:text-base font-bold text-foreground mt-1">{pkg.tab}</p>
                    <p className="text-xs font-mono text-accent font-semibold mt-1">
                      ${pkg.basePrice.toLocaleString()} TTD
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                Optional Add-Ons
              </p>
              <div className="flex flex-wrap gap-2.5">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm transition-colors ${
                        active
                          ? 'border-accent bg-accent/15 text-foreground font-semibold'
                          : 'border-border bg-background text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {active ? (
                        <Check className="w-3.5 h-3.5 text-accent" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 opacity-60" />
                      )}
                      <span>{addon.label}</span>
                      <span className="font-mono text-xs opacity-80">+${addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Itemized Scope Summary */}
          <div className="lg:col-span-5 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePkg.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-card-foreground">{activePkg.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{activePkg.idealFor}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-accent" />
                    {activePkg.timeline}
                  </span>
                </div>

                <ul className="space-y-2.5 border-y border-border py-5 my-5">
                  {activePkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-card-foreground">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Estimated Starting Total
                </p>
                <p className="text-3xl font-extrabold font-mono text-foreground mt-0.5">
                  <RollingPrice value={estimatedTotal} />{' '}
                  <span className="text-sm font-normal text-muted-foreground">TTD</span>
                </p>
              </div>
              <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 50/50 split
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button asChild className="flex-1 rounded-full">
                <Link href={`/contact?${quoteQuery}`}>
                  Lock Quote <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-5">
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
    </section>
  );
}

