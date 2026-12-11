'use client';

import Link from 'next/link';
import React, { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import BentoCapabilities from '@/components/home/BentoCapabilities';
import InteractivePlayground from '@/components/home/InteractivePlayground';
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
      <HeroSection content={content} />

      <BentoCapabilities />

      <InteractivePlayground />

      <ComparisonSection />

      <ServicesPreviewSection services={services} content={content} />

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

      <TestimonialsSection
        heading={content.homeTestimonialsHeading}
        subheading={content.homeTestimonialsSubheading}
        testimonials={content.testimonials}
      />

      <ProcessSection content={content} />

      <FaqSection />

      <NewsletterSection content={content} />

      {/* Clean Modern Final CTA */}
      <section className="py-20 md:py-24 bg-background border-t border-border/60">
        <div className="container">
          <div className="rounded-3xl border border-border bg-card p-8 sm:p-12 md:p-16 text-center shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 hero-ambient-glow pointer-events-none opacity-60" aria-hidden="true" />
            <div className="relative z-10 max-w-2xl mx-auto">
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
              <Button asChild size="large" className="rounded-full px-8">
                <Link href="/contact">
                  {content.homeParallax2CtaButtonText ?? 'Request a Free Quote'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
