'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import ScrollExperience from '@/components/home/ScrollExperience';
import EditorialChapters from '@/components/home/EditorialChapters';
import PricingStudio from '@/components/home/PricingStudio';
import FeaturedWork from '@/components/home/FeaturedWork';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import FaqSection from '@/components/home/FaqSection';
import { ServiceWithIcon } from './page';
import { IPageContentData } from '@/lib/models/PageContent';

interface HomeClientPageProps {
  services: ServiceWithIcon[];
  content: IPageContentData;
}

export default function HomeClientPage({ services, content }: HomeClientPageProps) {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ScrollExperience />

      <div id="top" className="snap-section">
        <HeroSection content={content} />
      </div>

      <div id="capabilities" className="snap-section">
        <EditorialChapters />
      </div>

      <div id="services" className="snap-section">
        <PricingStudio />
      </div>

      {(content.featuredProjects?.length ?? 0) > 0 && (
        <div id="craft" className="snap-section">
          <FeaturedWork
            heading={content.homeFeaturedWorkHeading}
            subheading={content.homeFeaturedWorkSubheading}
            projects={(content.featuredProjects || []).map((project) => {
              const linkedService = services.find((s) => s._id === project.serviceId);
              return {
                ...project,
                description: project.description || linkedService?.description || '',
                tier: linkedService?.name || 'Standard',
              };
            })}
          />
        </div>
      )}

      {(content.testimonials?.length ?? 0) > 0 && (
        <div className="snap-section">
          <TestimonialsSection
            heading={content.homeTestimonialsHeading}
            subheading={content.homeTestimonialsSubheading}
            testimonials={content.testimonials}
          />
        </div>
      )}

      <div id="process" className="snap-section">
        <FaqSection />
      </div>

      {/* Dark Obsidian Cinema Finale CTA */}
      <section className="snap-section py-16 md:py-20 md:min-h-screen md:flex md:flex-col md:justify-center bg-background">
        <div className="container max-w-6xl">
          <div className="relative rounded-[32px] p-[1.5px] overflow-hidden shadow-2xl">
            {/* Subtle Orbiting Rim Light */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]" aria-hidden="true">
              <div
                className="absolute -inset-[100%] animate-border-spin-slow opacity-70"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 60%, rgba(139,92,246,0.7) 80%, rgba(244,63,94,0.6) 92%, transparent 100%)',
                }}
              />
            </div>

            <div className="relative rounded-[30.5px] bg-[#09090d] text-white overflow-hidden px-6 py-14 sm:px-12 sm:py-20 md:py-24 text-center">
              {/* Feathered Studio Visual Backdrop */}
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <Image
                  src="/images/tech-image2.jpeg"
                  alt=""
                  fill
                  sizes="(max-width: 1200px) 100vw, 1152px"
                  className="object-cover object-center opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-[#09090d]/75 to-[#09090d]/60" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(55% 55% at 50% 35%, rgba(139,92,246,0.22), rgba(244,63,94,0.12) 50%, transparent 78%)',
                  }}
                />
              </div>

              <div className="relative z-10 max-w-2xl mx-auto">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-zinc-300 backdrop-blur-md">
                  <span className="relative h-4 w-4 rounded-sm overflow-hidden flex-shrink-0 bg-[#0d0f13]">
                    <Image src="/images/itd-logo.jpg" alt="" fill sizes="16px" className="object-cover" />
                  </span>
                  <span>Ready to Launch?</span>
                </div>

                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                  Let’s Build Something{' '}
                  <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
                    Clean &amp; Fast.
                  </span>
                </h2>

                <p className="mt-5 text-base sm:text-lg text-zinc-300 max-w-xl mx-auto leading-relaxed">
                  {content.homeParallax2Subheading ??
                    'Tell us what you need and get a clear, honest TTD quote within 24 hours.'}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Button
                    asChild
                    size="large"
                    className="rounded-full px-8 bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-lg shadow-violet-500/20"
                  >
                    <Link href="/contact">
                      {content.homeParallax2CtaButtonText ?? 'Request a Free Quote'}
                      <ArrowRight className="ml-2 h-4 w-4 animate-arrow-nudge" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="large"
                    variant="outline-light"
                    className="rounded-full px-7 bg-white/5 backdrop-blur-sm"
                  >
                    <Link href="/services">Explore Packages</Link>
                  </Button>
                </div>

                <p className="mt-7 text-xs text-zinc-400">
                  50% deposit to start · Transparent TTD pricing · Direct WhatsApp support
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
