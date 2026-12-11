'use client';

import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

const AGENCY_CONS = [
  'Starts at $5,000 – $12,000+ TTD',
  '6–8+ weeks just to launch a basic site',
  'Bloated WordPress themes & slow plugins',
  'Vague quotes with surprise add-on fees',
  'Slow ticket queues for simple edits',
];

const ILLUSIONTECH_PROS = [
  'Transparent packages starting at $1,200 TTD',
  '5–14 day turnaround on starter & business sites',
  'Custom Next.js + React code built for speed & SEO',
  'Itemized Price Breakdowns before you pay a cent',
  'Direct WhatsApp access & optional $250/mo care',
];

export default function ComparisonSection() {
  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            The Difference
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Modern engineering without agency pricing.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border bg-muted/40 p-7 sm:p-8"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
              Typical Agency / Template Shop
            </p>
            <h3 className="text-xl font-bold text-foreground mb-6">What You Usually Get</h3>
            <ul className="space-y-3.5">
              {AGENCY_CONS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-2xl border-2 border-accent/50 bg-card p-7 sm:p-8 shadow-lg"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-accent font-semibold mb-1">
              IllusionTech Development
            </p>
            <h3 className="text-xl font-bold text-card-foreground mb-6">What We Deliver</h3>
            <ul className="space-y-3.5">
              {ILLUSIONTECH_PROS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-card-foreground font-medium">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

