'use client';

import { motion } from 'framer-motion';
import { Zap, Smartphone, ShieldCheck, MessageCircle, Layers } from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const STACK_BADGES = ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind'];

const HIGHLIGHTS = [
  {
    icon: Smartphone,
    title: 'Mobile-First UX',
    desc: 'Built for thumb-friendly browsing where most T&T traffic lives.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp & Local Pay',
    desc: 'Direct WhatsApp leads plus WiPay, Stripe & bank-transfer flows.',
  },
  {
    icon: Layers,
    title: '100% Ownership',
    desc: 'You own your domain and code—optional care from $250/mo.',
  },
];

export default function BentoCapabilities() {
  return (
    <section className="py-16 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-background">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1.5">
              Why IllusionTech
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Lean engineering. Real business results.
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STACK_BADGES.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-muted/70 text-muted-foreground border border-border"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Compact 2-Card Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SpotlightCard className="h-full p-5 sm:p-7 justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-card-foreground mb-1.5">
                    Custom-Coded, Zero Bloat
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    No sluggish WordPress templates. Clean Next.js &amp; React builds with instant load times and built-in SEO.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            <SpotlightCard className="h-full p-5 sm:p-7 justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-card-foreground mb-1.5">
                    Honest TTD Pricing
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Starting at $1,200 TTD with itemized Price Breakdowns and a clear 50/50 split—no surprise fees.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Unified 3-Pillar Strip (Single compact container instead of 3 stacked cards on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="mt-4 rounded-2xl border border-border bg-card shadow-sm grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border"
        >
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-4 sm:p-5 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-card-foreground">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
