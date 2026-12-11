'use client';

import { motion } from 'framer-motion';
import { Zap, Smartphone, ShieldCheck, MessageCircle, Layers } from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const STACK_BADGES = ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'AI / Gemini'];

export default function BentoCapabilities() {
  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            Why IllusionTech
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Built lean, fast, and tailored for real businesses.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {/* Card 1: Performance */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-2">
                  No Bloated Page Builders
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every site is custom-engineered with Next.js and React—meaning instant page loads, clean SEO structure, and zero sluggish WordPress plugins.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {STACK_BADGES.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-muted text-muted-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Transparent TTD Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="md:col-span-3"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-2">
                  Honest, Lower-Than-Agency TTD Pricing
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Clear base packages starting at $1,200 TTD with itemized Price Breakdowns—so you know exactly what you’re paying for before a single line of code is written.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <span>50% deposit to start • 50% on launch</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Mobile-First */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2"
          >
            <SpotlightCard className="h-full p-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-1.5">Mobile-First UX</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Designed for thumb-friendly browsing where most of your Trinidad &amp; Tobago traffic lives.
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Card 4: WhatsApp & Local Payments */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="md:col-span-2"
          >
            <SpotlightCard className="h-full p-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-1.5">WhatsApp &amp; Local Flows</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Direct WhatsApp lead capture, Stripe/WiPay readiness, and fast turnarounds without corporate friction.
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Card 5: Built-In Admin & Control */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2"
          >
            <SpotlightCard className="h-full p-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-1.5">You Own Everything</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Clean code, custom CMS editing when needed, and optional monthly care plans starting at $250/mo.
              </p>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

