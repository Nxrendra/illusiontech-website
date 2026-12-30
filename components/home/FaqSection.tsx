'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useState } from 'react';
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
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty('--rx', `${e.clientX - rect.left}px`);
    sectionRef.current.style.setProperty('--ry', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      style={{ ['--rx' as string]: '60%', ['--ry' as string]: '45%' }}
      className="group/faq relative py-20 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center overflow-hidden bg-[#09090d] text-white border-t border-white/10"
    >
      {/* Bespoke Horizontal Dark-Titanium & Frosted-Glass Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/faq-backdrop.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090d]/85 via-[#09090d]/55 to-[#09090d]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090d] via-transparent to-[#09090d]" />
      </div>

      {/* Full-Canvas Interactive Optical Lens (Zero React state re-renders on move) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/faq:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(280px circle at var(--rx) var(--ry), rgba(56,189,248,0.11), rgba(139,92,246,0.08) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/faq:opacity-100 transition-opacity duration-500"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(220px circle at var(--rx) var(--ry), black 15%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(220px circle at var(--rx) var(--ry), black 15%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 text-xs font-mono text-zinc-200">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
              <span>Questions &amp; Clarity</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.06]">
              Everything you need to know{' '}
              <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
                before starting.
              </span>
            </h2>

            <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed max-w-md">
              Still unsure which package fits? Message us directly on WhatsApp or request a free 15-minute consultation.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                asChild
                size="default"
                className="rounded-full px-6 h-11 bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-lg shadow-violet-500/15"
              >
                <Link href="/contact">
                  Ask a Question
                  <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                variant="outline-light"
                className="rounded-full px-6 h-11 bg-white/[0.06] backdrop-blur-md border-white/20 hover:bg-white/10"
              >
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

          {/* Right Frosted-Glass Numbered Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={cn(
                    'rounded-2xl border backdrop-blur-md transition-colors duration-300',
                    isOpen
                      ? 'border-violet-400/40 bg-white/[0.08] shadow-lg shadow-violet-500/10'
                      : 'border-white/10 bg-white/[0.035] hover:border-white/20 hover:bg-white/[0.06]'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <span
                        className={cn(
                          'text-xs font-mono flex-shrink-0 transition-colors',
                          isOpen ? 'text-rose-400' : 'text-zinc-500'
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-semibold text-white text-sm sm:text-base lg:text-[17px] leading-snug">
                        {item.q}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-200',
                        isOpen
                          ? 'rotate-45 border-rose-400/50 bg-rose-500/15 text-rose-300'
                          : 'border-white/15 bg-white/5 text-zinc-400'
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pl-12 sm:pl-14 text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
