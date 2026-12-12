'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import ScrollExperience from '@/components/home/ScrollExperience';
import BentoCapabilities from '@/components/home/BentoCapabilities';
import VisualCraftGallery from '@/components/home/VisualCraftGallery';
import ComparisonSection from '@/components/home/ComparisonSection';
import { ServicesPreviewSection } from '@/components/home/ServicesPreviewSection';
import FeaturedWork from '@/components/home/FeaturedWork';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import { ProcessSection } from '@/components/home/ProcessSection';
import FaqSection from '@/components/home/FaqSection';
import NewsletterSection from '@/components/home/NewsletterSection';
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
        <BentoCapabilities />
      </div>

      <div id="craft" className="snap-section">
        <VisualCraftGallery />
      </div>

      <div className="snap-section">
        <ComparisonSection />
      </div>

      <div className="snap-section">
        <ServicesPreviewSection services={services} content={content} />
      </div>

      <div className="snap-section">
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

      <div className="snap-section">
        <TestimonialsSection
          heading={content.homeTestimonialsHeading}
          subheading={content.homeTestimonialsSubheading}
          testimonials={content.testimonials}
        />
      </div>

      <div className="snap-section">
        <ProcessSection content={content} />
      </div>

      <div className="snap-section">
        <FaqSection />
      </div>

      <div className="snap-section">
        <NewsletterSection content={content} />
      </div>

      {/* Editorial Visual Final CTA */}
      <section className="snap-section py-20 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-background">
        <div className="container">
          <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-8 sm:p-12 md:p-14 relative">
              <div className="absolute inset-0 hero-ambient-glow pointer-events-none opacity-50" aria-hidden="true" />
              <div className="relative z-10 max-w-xl">
                <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-3">
                  Ready to Launch?
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-card-foreground mb-4">
                  {content.homeParallax2Heading ?? 'Let’s Build Something Clean & Fast.'}
                </h2>
                <p className="text-base md:text-lg text-muted-foreground mb-8">
                  {content.homeParallax2Subheading ??
                    'Tell us what you need and get a transparent TTD Price Breakdown within 24 hours.'}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="large" className="rounded-full px-8">
                    <Link href="/contact">
                      {content.homeParallax2CtaButtonText ?? 'Request a Free Quote'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="large" variant="outline" className="rounded-full px-7">
                    <Link href="/services">Explore Packages</Link>
                  </Button>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[380px] h-full">
              <Image
                src="/images/tech-image2.jpeg"
                alt="IllusionTech modern digital craft"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-card via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
