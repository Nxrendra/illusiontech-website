'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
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

      {/* Full-Bleed Edge-to-Edge Architectural Finale CTA */}
      <section className="snap-section relative min-h-[100lvh] flex items-end bg-[#07080c] text-white overflow-hidden pb-14 md:pb-0">
        <Image
          src="/images/launch-finale.jpg"
          alt="Obsidian and glass monoliths at twilight"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Clean directional scrim keeping the lower-left typography razor-sharp */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/55 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080c]/85 via-[#07080c]/30 to-transparent"
          aria-hidden="true"
        />

        <div className="container relative z-10 py-12 sm:py-20 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl will-change-transform"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-300/90 mb-2 sm:mb-3">
                Ready to Launch?
              </p>
              <h2 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] sm:leading-[1.06]">
                Let’s Build Something{' '}
                <span className="bg-gradient-to-r from-rose-300 via-violet-300 to-blue-300 bg-clip-text text-transparent">
                  Unforgettable.
                </span>
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
                {content.homeParallax2Subheading ??
                  'Tell us what you need and get a clear, honest TTD quote within 24 hours.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 lg:pb-1 will-change-transform"
            >
              <Button
                asChild
                size="default"
                className="rounded-full px-6 h-11 sm:h-12 sm:px-8 text-sm sm:text-base bg-white text-zinc-950 hover:bg-zinc-100 font-semibold shadow-xl"
              >
                <Link href="/contact">
                  {content.homeParallax2CtaButtonText ?? 'Request a Free Quote'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                variant="outline-light"
                className="rounded-full px-6 h-11 sm:h-12 sm:px-7 text-sm sm:text-base bg-black/55 md:bg-black/30 md:backdrop-blur-md"
              >
                <Link href="/services">Explore Packages</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
