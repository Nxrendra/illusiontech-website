'use client';

import { ChevronDown } from 'lucide-react';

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
    <section className="py-20 md:py-24 bg-muted/40 border-t border-border/60">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Common Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-border bg-card px-6 py-4 shadow-sm transition-colors open:border-accent/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-card-foreground text-sm sm:text-base">
                <span>{item.q}</span>
                <ChevronDown className="h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

