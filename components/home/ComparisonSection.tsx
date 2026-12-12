'use client';

import { Check, X, Sparkles } from 'lucide-react';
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
    <section className="py-20 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-background relative overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              The Difference
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Modern engineering without agency bloat.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-300 self-start md:self-auto">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Founding Client Rates Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl border border-border overflow-hidden shadow-lg">
          {/* Left: Old Agency */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-muted/40 p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-border"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
              Typical Agency / Template Shop
            </p>
            <h3 className="text-2xl font-bold text-foreground mb-8">What You Usually Get</h3>
            <ul className="space-y-4">
              {AGENCY_CONS.map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <X className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: IllusionTech Obsidian Contrast Panel */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative bg-slate-950 text-white p-8 sm:p-10 lg:p-12 overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[90px] opacity-35"
              style={{ background: 'radial-gradient(circle, hsl(var(--accent)), transparent 70%)' }}
              aria-hidden="true"
            />
            <div className="relative z-10">
              <p className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold mb-1">
                IllusionTech Development
              </p>
              <h3 className="text-2xl font-bold text-white mb-8">What We Deliver</h3>
              <ul className="space-y-4">
                {ILLUSIONTECH_PROS.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base text-slate-200 font-medium">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
