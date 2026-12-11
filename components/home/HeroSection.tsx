'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ShoppingBag, Sparkles, MessageCircle, Globe } from 'lucide-react';
import { IPageContentData } from '@/lib/models/PageContent';

interface HeroSectionProps {
  content: IPageContentData;
}

const PREVIEW_TIERS = [
  {
    id: 'launchpad',
    tab: '1-Page',
    name: 'Launchpad',
    slug: 'solo-showcase',
    price: 1200,
    timeline: '5–7 days',
    url: 'studio.tt',
  },
  {
    id: 'starter',
    tab: 'Business',
    name: 'Business Starter',
    slug: 'starter',
    price: 2500,
    timeline: '2–3 weeks',
    url: 'acme.tt',
  },
  {
    id: 'ecommerce',
    tab: 'Store',
    name: 'E-Commerce',
    slug: 'business',
    price: 4500,
    timeline: '3–5 weeks',
    url: 'shop.tt',
  },
] as const;

export const HeroSection = ({ content }: HeroSectionProps) => {
  const [selectedTier, setSelectedTier] = useState<(typeof PREVIEW_TIERS)[number]['id']>('starter');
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

  const activeTier = PREVIEW_TIERS.find((t) => t.id === selectedTier) ?? PREVIEW_TIERS[1];
  const quoteQuery = new URLSearchParams({
    package: activeTier.slug,
    estimate: `${activeTier.price}`,
  }).toString();

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="group/hero relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-background border-b border-border/60"
    >
      <div className="absolute inset-0 bg-grid-modern pointer-events-none" aria-hidden="true" />

      {/* Harmonized Brand Aura (Violet + Coral) */}
      <div
        className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full blur-[130px] opacity-25 dark:opacity-20"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-background/65 px-3.5 py-1.5 text-xs font-mono text-muted-foreground backdrop-blur-md shadow-sm">
              <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
              </span>
              <span>Trinidad &amp; Tobago • Founding Client Rates</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.07]">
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
              <Button
                asChild
                size="large"
                variant="outline"
                className="rounded-full px-7 bg-background/55 backdrop-blur-md"
              >
                <Link href="#services">{content.homeHeroCtaButtonText ?? 'View Packages'}</Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Compact Interactive Mini-Site Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="max-w-md mx-auto lg:ml-auto rounded-2xl border border-white/30 dark:border-white/10 bg-background/70 dark:bg-zinc-950/70 backdrop-blur-2xl shadow-[0_24px_70px_-20px_rgba(139,92,246,0.28)] overflow-hidden">
              {/* Browser Chrome + Tier Switcher */}
              <div className="px-4 py-3 border-b border-border/70 flex items-center justify-between gap-2 bg-muted/40">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/75" />
                </div>

                <div className="inline-flex items-center gap-1 rounded-full bg-background/80 p-0.5 border border-border/70">
                  {PREVIEW_TIERS.map((tier) => {
                    const active = tier.id === selectedTier;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTier(tier.id)}
                        className={`relative px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                          active ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroPreviewTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-muted border border-border/80 shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{tier.tab}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mini-Site Interactive Canvas */}
              <div className="p-4 bg-gradient-to-br from-background/60 via-background/40 to-violet-500/5">
                <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-3 px-1">
                  <span className="inline-flex items-center gap-1">
                    <Globe className="w-3 h-3 text-accent" />
                    https://{activeTier.url}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400">● Live Preview</span>
                </div>

                <div className="h-[205px] rounded-xl border border-border/80 bg-card/90 p-4 overflow-hidden relative">
                  <AnimatePresence mode="wait">
                    {selectedTier === 'launchpad' && (
                      <motion.div
                        key="launchpad"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="h-full flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-foreground">Nadia&apos;s Studio</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                            1-Page
                          </span>
                        </div>
                        <div className="my-auto text-center px-2">
                          <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-gradient-to-tr from-violet-500 to-rose-500 flex items-center justify-center text-white">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <p className="text-sm font-bold text-card-foreground">
                            Clean Digital Identity
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1">
                            Bio, portfolio highlights &amp; instant WhatsApp booking in one scroll.
                          </p>
                        </div>
                        <div className="flex items-center justify-center">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 text-white px-3 py-1 text-[10px] font-semibold">
                            <MessageCircle className="w-3 h-3" /> Book via WhatsApp
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {selectedTier === 'starter' && (
                      <motion.div
                        key="starter"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="h-full flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between border-b border-border/60 pb-2">
                          <span className="text-[11px] font-bold text-foreground">Apex Services TT</span>
                          <div className="flex gap-2 text-[9px] font-mono text-muted-foreground">
                            <span>Home</span>
                            <span>Services</span>
                            <span>About</span>
                            <span className="text-accent font-semibold">Contact</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 my-auto">
                          {['Consulting', 'Projects', 'Support'].map((item) => (
                            <div
                              key={item}
                              className="rounded-lg border border-border bg-muted/50 p-2.5 text-left"
                            >
                              <div className="w-4 h-4 rounded bg-accent/20 mb-1.5" />
                              <p className="text-[10px] font-semibold text-foreground">{item}</p>
                              <div className="h-1.5 w-10 bg-muted-foreground/20 rounded mt-1" />
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-1.5">
                          <span className="text-[10px] text-muted-foreground">Up to 5 custom pages + SEO</span>
                          <span className="text-[10px] font-semibold text-accent">Get Quote →</span>
                        </div>
                      </motion.div>
                    )}

                    {selectedTier === 'ecommerce' && (
                      <motion.div
                        key="ecommerce"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="h-full flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between border-b border-border/60 pb-2">
                          <span className="text-[11px] font-bold text-foreground">Island Goods</span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono bg-accent/15 text-accent px-2 py-0.5 rounded-full">
                            <ShoppingBag className="w-3 h-3" /> Cart (2)
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5 my-auto">
                          {[
                            { name: 'Signature Kit', price: '$280 TTD', tone: 'from-violet-500/20 to-rose-500/15' },
                            { name: 'Studio Bundle', price: '$450 TTD', tone: 'from-blue-500/20 to-emerald-500/15' },
                          ].map((prod) => (
                            <div
                              key={prod.name}
                              className="rounded-lg border border-border bg-background/80 p-2"
                            >
                              <div className={`h-12 rounded-md bg-gradient-to-br ${prod.tone} mb-1.5`} />
                              <p className="text-[10px] font-semibold text-foreground">{prod.name}</p>
                              <p className="text-[10px] font-mono text-accent">{prod.price}</p>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-muted-foreground px-0.5">
                          <span>WiPay / Stripe Checkout</span>
                          <span className="font-mono text-emerald-600 dark:text-emerald-400">Order Ready</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Price & Action Bar */}
              <div className="px-4 py-3 border-t border-border/70 bg-muted/40 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    {activeTier.name} · {activeTier.timeline}
                  </p>
                  <p className="text-base font-extrabold font-mono text-foreground">
                    From ${activeTier.price.toLocaleString()} TTD
                  </p>
                </div>
                <Button asChild size="sm" className="rounded-full px-4">
                  <Link href={`/contact?${quoteQuery}`}>
                    Lock Quote
                    <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
