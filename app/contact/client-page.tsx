'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, ArrowUpRight, MessageCircle } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { IPageContentData } from '@/lib/models/PageContent';
import { ServiceForForm } from './page';

interface ContactClientPageProps {
  content: IPageContentData;
  services: ServiceForForm[];
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function ContactClientPage({ content, services }: ContactClientPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const email = content.contactEmail ?? 'illusiontechdev@gmail.com';
  const phone = content.contactPhone ?? '+1 (868) 467-1453';
  const address = content.contactAddress ?? 'Trinidad and Tobago';
  const workingHours = content.contactWorkingHours ?? 'Mon–Fri: 9am–5pm · Sat: 8am–12pm';

  const rawHeading = content.contactHeroHeading ?? "Let's build something great together.";
  const words = rawHeading.trim().split(/\s+/);
  const splitAt = words.length > 2 ? words.length - 2 : Math.max(0, words.length - 1);
  const leadHeading = words.slice(0, splitAt).join(' ');
  const accentHeading = words.slice(splitAt).join(' ');

  return (
    <main className="relative flex-1 w-full bg-background text-foreground overflow-x-clip">
      {/* Subtle Ambient Corner Wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 45% at 85% 15%, rgba(139,92,246,0.08), rgba(244,63,94,0.05) 50%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <section className="snap-section relative z-10 min-h-[100svh] md:min-h-screen flex flex-col justify-center pt-16 pb-6 sm:pt-28 sm:pb-14">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-start">
            {/* Left Column: Direct Intro & Quick Channels */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <div className="mb-2.5 sm:mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-[11px] sm:text-xs font-mono text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Start a Project · Avg. reply &lt; 1 hr</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.08]">
                {leadHeading ? `${leadHeading} ` : ''}
                <span className="bg-gradient-to-r from-rose-500 via-violet-500 to-sky-500 bg-clip-text text-transparent">
                  {accentHeading}
                </span>
              </h1>

              <p className="hidden sm:block mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                {content.contactHeroSubheading ??
                  'Tell us what you want to build and receive a clear, honest TTD estimate—or message us directly on WhatsApp for a quick chat.'}
              </p>

              {/* Mobile Compact Quick-Reach Pills (keeps form immediately visible in 1 screen) */}
              <div className="mt-3.5 grid grid-cols-3 gap-2 lg:hidden">
                <a
                  href={`https://wa.me/18684671453?text=${encodeURIComponent(
                    "Hi IllusionTech! I'd like to discuss a project."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2.5 py-2 text-xs font-semibold text-foreground"
                >
                  <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Email</span>
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-2.5 py-2 text-xs font-semibold text-foreground"
                >
                  <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Call</span>
                </a>
              </div>

              {/* Desktop Direct Contact Cards */}
              <div className="hidden lg:block mt-7 space-y-3">
                <a
                  href={`https://wa.me/18684671453?text=${encodeURIComponent(
                    "Hi IllusionTech! I'd like to discuss a project."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 transition-colors hover:border-emerald-500/60 hover:bg-emerald-500/10"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">Chat on WhatsApp</p>
                      <p className="text-xs text-muted-foreground truncate">
                        Fastest response · {phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={`mailto:${email}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent/40"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">Email Us</p>
                      <p className="text-xs text-muted-foreground truncate">{email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </a>

                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent/40"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">Call Direct</p>
                      <p className="text-xs text-muted-foreground truncate">{phone}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </a>
              </div>

              {/* Studio Hours & Location */}
              <div className="hidden lg:flex mt-6 pt-5 border-t border-border/70 flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                  <span>{address}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-accent flex-shrink-0" />
                  <span className="whitespace-pre-line">{workingHours.replace(/\n/g, ' · ')}</span>
                </span>
              </div>
            </motion.div>

            {/* Right Column: Interactive Multi-Step Project Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: smoothEase }}
              className="lg:col-span-7"
            >
              <ContactForm content={content} services={services} />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
