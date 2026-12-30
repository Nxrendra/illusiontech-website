'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const FAQS = [
  {
    q: 'How does the 50/50 payment split work?',
    a: 'For projects under $2,500 TTD, you pay 50% upfront to reserve your build slot and 50% once the finished site is approved and ready to launch. Larger projects use a 40% / 30% / 30% milestone split.',
  },
  {
    q: 'Do I have to pay a monthly fee?',
    a: 'No. Your website is a one-time build cost and you own your code and domain. Monthly Care Plans (starting at $250/mo TTD) are completely optional for ongoing backups, updates, and priority support.',
  },
  {
    q: 'What if I don’t have my text or photos ready yet?',
    a: 'No problem—we offer a Copywriting & Assets add-on (+$300 TTD) where we help structure your messaging, polish your copy, and source clean stock visuals so you don’t get stuck.',
  },
  {
    q: 'Who owns the domain and website code?',
    a: 'You do. Everything is registered and deployed cleanly so you retain full ownership of your domain, content, and finished website.',
  },
  {
    q: 'Why are your rates lower than most agencies?',
    a: 'We keep overhead lean—no bloated office or middlemen—and we offer Founding Client rates on select new builds in exchange for an honest testimonial and portfolio showcase.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setOpenIndex(0);
    }
  }, []);

  return (
    <section
      id="faq"
      className="relative pt-16 pb-10 md:pt-28 md:pb-20 min-h-[100lvh] flex flex-col justify-center bg-background border-t border-border/60"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
          {/* Left Top-Anchored Editorial Column (never shifts when FAQ items expand) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28 will-change-transform"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-1.5">
              Questions &amp; Clarity
            </p>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08] mb-2.5 sm:mb-4">
              Everything you need to know{' '}
              <span className="bg-gradient-to-r from-rose-500 via-violet-500 to-sky-500 bg-clip-text text-transparent">
                before starting.
              </span>
            </h2>
            <p className="text-muted-foreground text-xs sm:text-base leading-relaxed mb-4 sm:mb-7 max-w-md">
              Still unsure which package fits? Message us directly on WhatsApp or request a free 15-minute consultation.
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              <Button asChild size="default" className="rounded-full px-5 sm:px-6 h-10 sm:h-11 text-xs sm:text-sm font-semibold">
                <Link href="/contact">
                  Ask a Question
                  <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                </Link>
              </Button>
              <Button asChild size="default" variant="outline" className="rounded-full px-5 sm:px-6 h-10 sm:h-11 text-xs sm:text-sm">
                <a
                  href="https://wa.me/18684671453?text=Hi%20IllusionTech!%20I%20have%20a%20question%20about%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right Minimal Editorial Accordion with Smooth Grid Expand */}
          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.35, delay: 0.05 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="py-3 sm:py-5 will-change-transform"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={cn(
                          'text-xs font-mono flex-shrink-0 transition-colors duration-200',
                          isOpen ? 'text-accent font-semibold' : 'text-muted-foreground'
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-semibold text-foreground text-sm sm:text-lg leading-snug group-hover:text-accent transition-colors">
                        {item.q}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-200',
                        isOpen
                          ? 'rotate-45 border-accent bg-accent/10 text-accent'
                          : 'border-border bg-muted/40 text-muted-foreground group-hover:border-accent/40'
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 pl-8 pr-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
