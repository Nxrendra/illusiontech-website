'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import {
  ArrowRight,
  ShoppingBag,
  Sparkles,
  MessageCircle,
  Globe,
  Monitor,
  Smartphone,
  Plus,
  TrendingUp,
  Users,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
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
    url: 'apex-tt.com',
  },
  {
    id: 'ecommerce',
    tab: 'Store',
    name: 'E-Commerce',
    slug: 'business',
    price: 4500,
    timeline: '3–5 weeks',
    url: 'islandgoods.tt',
  },
  {
    id: 'custom',
    tab: 'Custom App',
    name: 'Omega Suite',
    slug: 'pro',
    price: 7500,
    timeline: '4–8+ weeks',
    url: 'app.portal.tt',
  },
] as const;

export const HeroSection = ({ content }: HeroSectionProps) => {
  const [selectedTier, setSelectedTier] = useState<(typeof PREVIEW_TIERS)[number]['id']>('starter');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [cartCount, setCartCount] = useState(2);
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

  const isMobilePreview = viewportMode === 'mobile';

  return (
    <section
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="group/hero relative pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 overflow-hidden bg-background border-b border-border/60"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-background/65 px-3.5 py-1.5 text-xs font-mono text-muted-foreground backdrop-blur-md shadow-sm">
              <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
              </span>
              <span>Trinidad &amp; Tobago • Founding Client Rates</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-extrabold tracking-tight text-foreground leading-[1.07]">
              {content.homeHeroHeading ?? 'Modern Web Engineering, Built to Convert.'}
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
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

          {/* Right Column: Rich Interactive Studio Preview (Desktop & Mobile responsive) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="w-full max-w-xl mx-auto lg:ml-auto rounded-2xl border border-white/30 dark:border-white/10 bg-background/75 dark:bg-zinc-950/75 backdrop-blur-2xl shadow-[0_24px_80px_-20px_rgba(139,92,246,0.3)] overflow-hidden">
              {/* Top Controls Bar: Tier Switcher + Desktop/Mobile Toggle */}
              <div className="px-3.5 py-3 border-b border-border/70 flex flex-wrap items-center justify-between gap-2 bg-muted/40">
                <div className="flex flex-wrap items-center gap-1 rounded-xl bg-background/80 p-1 border border-border/70">
                  {PREVIEW_TIERS.map((tier) => {
                    const active = tier.id === selectedTier;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTier(tier.id)}
                        className={`relative px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                          active ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroPreviewTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-muted border border-border/80 shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{tier.tab}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Desktop / Mobile Viewport Toggle */}
                <div className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-background/80 p-1 border border-border/70">
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    aria-label="Desktop preview"
                    className={`p-1.5 rounded-md transition-colors ${
                      !isMobilePreview ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    aria-label="Mobile preview"
                    className={`p-1.5 rounded-md transition-colors ${
                      isMobilePreview ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Preview Stage */}
              <div className="p-3 sm:p-4 bg-gradient-to-br from-background/60 via-background/40 to-violet-500/5">
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className={`mx-auto border border-border/80 bg-card/95 shadow-inner overflow-hidden ${
                    isMobilePreview
                      ? 'max-w-[270px] rounded-[26px] border-2 border-foreground/20'
                      : 'w-full rounded-xl'
                  }`}
                >
                  {/* Simulated Browser / Phone Status Header */}
                  <div className="px-3.5 py-2 border-b border-border/60 bg-muted/40 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                    {isMobilePreview ? (
                      <>
                        <span>9:41</span>
                        <span className="h-1.5 w-10 rounded-full bg-foreground/20" />
                        <span>5G</span>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-500/75" />
                          <span className="w-2 h-2 rounded-full bg-amber-400/75" />
                          <span className="w-2 h-2 rounded-full bg-emerald-500/75" />
                        </div>
                        <span className="inline-flex items-center gap-1 text-foreground/80">
                          <Globe className="w-3 h-3 text-accent" />
                          {activeTier.url}
                        </span>
                        <span className="text-emerald-600 dark:text-emerald-400">● Live</span>
                      </>
                    )}
                  </div>

                  {/* Rich Interactive Canvas */}
                  <div className="p-4 sm:p-5 min-h-[275px] sm:min-h-[300px] flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                      {selectedTier === 'launchpad' && (
                        <motion.div
                          key="launchpad"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="h-full flex flex-col justify-between gap-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-foreground">Nadia&apos;s Creative Studio</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                              Available Now
                            </span>
                          </div>

                          <div className="rounded-xl bg-gradient-to-br from-violet-500/15 via-rose-500/10 to-transparent border border-border/70 p-4 text-center">
                            <div className="mx-auto mb-2.5 h-10 w-10 rounded-full bg-gradient-to-tr from-violet-500 to-rose-500 flex items-center justify-center text-white shadow-md">
                              <Sparkles className="w-5 h-5" />
                            </div>
                            <h3 className="text-base sm:text-lg font-extrabold text-card-foreground">
                              Brand Identity &amp; Digital Design
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">
                              Sleek 1-page showcase with portfolio highlights, services, and instant WhatsApp booking.
                            </p>
                            <div className="mt-3.5 flex justify-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 text-white px-3 py-1.5 text-[11px] font-semibold">
                                <MessageCircle className="w-3 h-3" /> WhatsApp Me
                              </span>
                              <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1.5 text-[11px] font-medium text-foreground">
                                View Work
                              </span>
                            </div>
                          </div>

                          <div className={`grid gap-2 ${isMobilePreview ? 'grid-cols-2' : 'grid-cols-3'}`}>
                            {[
                              { k: 'Load Time', v: '0.4s' },
                              { k: 'Mobile Score', v: '99/100' },
                              ...(!isMobilePreview ? [{ k: 'Delivery', v: '5–7 Days' }] : []),
                            ].map((stat) => (
                              <div key={stat.k} className="rounded-lg bg-muted/50 border border-border/60 p-2 text-center">
                                <p className="text-xs font-extrabold font-mono text-foreground">{stat.v}</p>
                                <p className="text-[10px] text-muted-foreground">{stat.k}</p>
                              </div>
                            ))}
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
                          className="h-full flex flex-col justify-between gap-3.5"
                        >
                          <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                            <span className="text-xs font-bold text-foreground">Apex Engineering TT</span>
                            {!isMobilePreview && (
                              <div className="flex gap-3 text-[10px] font-mono text-muted-foreground">
                                <span>Home</span>
                                <span>Services</span>
                                <span>Projects</span>
                                <span className="text-accent font-semibold">Quote</span>
                              </div>
                            )}
                          </div>

                          <div className="rounded-xl bg-muted/40 border border-border/70 p-3.5 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-[10px] font-mono text-accent font-semibold uppercase">
                                5-Page Business Site
                              </p>
                              <p className="text-sm sm:text-base font-bold text-foreground mt-0.5">
                                Built to rank on Google &amp; convert leads.
                              </p>
                            </div>
                            <span className="flex-shrink-0 rounded-full bg-accent text-accent-foreground px-3 py-1.5 text-[10px] font-semibold">
                              Get Quote
                            </span>
                          </div>

                          <div className={`grid gap-2.5 ${isMobilePreview ? 'grid-cols-1' : 'grid-cols-3'}`}>
                            {[
                              { title: 'CMS Control', desc: 'Edit text anytime' },
                              { title: 'Local SEO', desc: 'Schema & fast load' },
                              ...(!isMobilePreview ? [{ title: 'Lead Capture', desc: 'Email + WhatsApp' }] : []),
                            ].map((card) => (
                              <div
                                key={card.title}
                                className="rounded-lg border border-border bg-background/80 p-2.5 text-left"
                              >
                                <div className="flex items-center gap-1.5 mb-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                                  <p className="text-[11px] font-semibold text-foreground">{card.title}</p>
                                </div>
                                <p className="text-[10px] text-muted-foreground">{card.desc}</p>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground pt-1">
                            <span>SSL + Mobile Responsive</span>
                            <span className="text-emerald-600 dark:text-emerald-400">Ready in 2–3 Weeks</span>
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
                          className="h-full flex flex-col justify-between gap-3.5"
                        >
                          <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                            <span className="text-xs font-bold text-foreground">Island Goods Store</span>
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono bg-accent/15 text-accent px-2.5 py-1 rounded-full font-semibold">
                              <ShoppingBag className="w-3 h-3" /> Cart ({cartCount})
                            </span>
                          </div>

                          <div className={`grid gap-2.5 ${isMobilePreview ? 'grid-cols-1' : 'grid-cols-2'}`}>
                            {[
                              { name: 'Signature Care Kit', price: '$280 TTD', tone: 'from-violet-500/25 to-rose-500/15' },
                              ...(!isMobilePreview
                                ? [{ name: 'Island Gift Bundle', price: '$450 TTD', tone: 'from-blue-500/25 to-emerald-500/15' }]
                                : []),
                            ].map((prod) => (
                              <div
                                key={prod.name}
                                className="rounded-xl border border-border bg-background/80 p-2.5 flex flex-col justify-between"
                              >
                                <div className={`h-16 rounded-lg bg-gradient-to-br ${prod.tone} mb-2 flex items-end p-2`}>
                                  <span className="text-[9px] font-mono bg-background/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-foreground">
                                    In Stock
                                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                  <div>
                                    <p className="text-[11px] font-semibold text-foreground">{prod.name}</p>
                                    <p className="text-[11px] font-mono text-accent font-bold">{prod.price}</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => setCartCount((c) => c + 1)}
                                    className="h-7 w-7 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-85 transition-opacity"
                                    title="Add to cart"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 flex items-center justify-between text-[10px]">
                            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              WiPay, Stripe &amp; Bank Transfer
                            </span>
                            <span className="font-mono text-muted-foreground">Tap + to test</span>
                          </div>
                        </motion.div>
                      )}

                      {selectedTier === 'custom' && (
                        <motion.div
                          key="custom"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                          className="h-full flex flex-col justify-between gap-3.5"
                        >
                          <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                            <span className="text-xs font-bold text-foreground">Omega Operations Portal</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-400">
                              Admin + Roles
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="rounded-xl border border-border bg-muted/40 p-3">
                              <p className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                                <TrendingUp className="w-3 h-3 text-emerald-500" /> Monthly Revenue
                              </p>
                              <p className="text-base sm:text-lg font-extrabold font-mono text-foreground mt-1">
                                $24,800 <span className="text-[10px] font-normal text-muted-foreground">TTD</span>
                              </p>
                            </div>
                            <div className="rounded-xl border border-border bg-muted/40 p-3">
                              <p className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                                <Users className="w-3 h-3 text-accent" /> Active Clients
                              </p>
                              <p className="text-base sm:text-lg font-extrabold font-mono text-foreground mt-1">
                                142 <span className="text-[10px] font-normal text-emerald-500">+18%</span>
                              </p>
                            </div>
                          </div>

                          {/* Mini Bar Chart Visual */}
                          <div className="rounded-xl border border-border bg-background/80 p-3">
                            <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-2">
                              <span>API &amp; Booking Activity</span>
                              <span className="text-emerald-500">99.9% Uptime</span>
                            </div>
                            <div className="flex items-end gap-1.5 h-14">
                              {[42, 65, 54, 82, 74, 96, 88].map((height, idx) => (
                                <div
                                  key={idx}
                                  className="flex-1 rounded-t-md bg-gradient-to-t from-accent/40 to-violet-500/80"
                                  style={{ height: `${height}%` }}
                                />
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Price & Action Bar */}
              <div className="px-4 py-3 border-t border-border/70 bg-muted/40 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    {activeTier.name} · {activeTier.timeline}
                  </p>
                  <p className="text-base sm:text-lg font-extrabold font-mono text-foreground">
                    From ${activeTier.price.toLocaleString()} TTD
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button asChild size="sm" variant="outline" className="rounded-full px-3.5 bg-background/70">
                    <a
                      href={`https://wa.me/18684671453?text=${encodeURIComponent(
                        `Hi IllusionTech! I'm interested in the ${activeTier.name} package (From $${activeTier.price.toLocaleString()} TTD).`
                      )}`}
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
