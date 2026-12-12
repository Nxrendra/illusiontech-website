'use client';

import Link from 'next/link';
import { Plus, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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
  return (
    <section id="faq" className="py-20 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-background border-t border-border/60">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              Questions &amp; Clarity
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              Everything you need to know before starting.
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
              Still unsure which package fits? Message us directly on WhatsApp or request a free 15-minute consultation.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="sm" className="rounded-full px-5">
                <Link href="/contact">
                  Ask a Question <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="rounded-full px-5">
                <a
                  href="https://wa.me/18684671453?text=Hi%20IllusionTech!%20I%20have%20a%20question%20about%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Right Minimal Editorial Accordion */}
          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground text-base sm:text-lg">
                  <span>{item.q}</span>
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground transition-transform duration-200 group-open:rotate-45 group-open:border-accent group-open:text-accent">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 pr-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
