'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import React from 'react';
import { ServiceWithIcon } from '@/app/page';
import { useIsMobile } from '@/hooks/useIsMobile';
import { createItemVariants } from '@/components/ui/animations';
import { AnimatedSection, containerVariants } from '@/components/ui/AnimatedSection';
import { SectionHeader } from './SectionHeader';
import { IPageContentData } from '@/lib/models/PageContent';

interface ServicesPreviewSectionProps {
  services: ServiceWithIcon[];
  content: IPageContentData;
}

export function ServicesPreviewSection({ services, content }: ServicesPreviewSectionProps) {
  const isMobile = useIsMobile();

  return (
    <AnimatedSection
      id="services"
      className="py-20 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-muted/50 border-y border-border/60"
      viewport={{ once: false, amount: 0.15 }}
    >
      <div className="container">
        <SectionHeader
          title={content.homeServicesPreviewHeading ?? 'Transparent Packages'}
          description={
            content.homeServicesPreviewSubheading ??
            'Honest TTD pricing designed to beat agency rates while delivering modern, custom-coded quality.'
          }
          isMobile={isMobile}
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          {services.map((service) => (
            <motion.div
              key={service._id}
              variants={createItemVariants(isMobile)}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="group"
            >
              <SpotlightCard className="h-full p-7 hover:shadow-lg transition-shadow duration-200">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20">
                  {React.cloneElement(service.icon, {
                    className: 'w-5 h-5',
                  })}
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-1">{service.name}</h3>
                <p className="text-sm font-mono font-semibold text-accent mb-5">{service.price}</p>
                <ul className="space-y-2.5 text-muted-foreground text-sm flex-grow mb-7">
                  {(service.features || []).map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="mt-auto w-full rounded-xl group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-colors">
                  <Link href={service.link || '#'}>
                    View Details <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
        <motion.div variants={createItemVariants(isMobile)} className="text-center mt-12">
          <Button asChild size="large" variant="secondary" className="rounded-full px-8">
            <Link href="/services">{content.homeServicesPreviewCtaButtonText ?? 'See All Services & Care Plans'}</Link>
          </Button>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
