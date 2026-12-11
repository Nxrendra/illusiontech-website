'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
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
      className="py-20 bg-muted"
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className="container">
        <SectionHeader
          title={content.homeServicesPreviewHeading ?? "Our Core Services"}
          description={content.homeServicesPreviewSubheading ?? "We offer a range of services to bring your digital ideas to life, from simple landing pages to complex web applications."}
          isMobile={isMobile}
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {services.map((service) => (
            <motion.div
              key={service._id}
              variants={createItemVariants(isMobile)}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="group relative bg-slate-950/90 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-accent/40 shadow-xl hover:shadow-accent/10 flex flex-col overflow-hidden transition-all duration-300"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:border-accent/40 transition-colors">
                {React.cloneElement(service.icon, {
                  className: `w-6 h-6 ${service.theme?.accentClass || 'text-accent'}`,
                })}
              </div>
              <h3 className="text-2xl font-bold text-white mb-1.5">{service.name}</h3>
              <p className={`text-sm font-semibold mb-5 ${service.theme?.accentClass || 'text-accent'}`}>{service.price}</p>
              <ul className="space-y-3 text-slate-300 text-sm flex-grow mb-8">
                {(service.features || []).map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-4 h-4 ${service.theme?.accentClass || 'text-accent'} flex-shrink-0`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className={`mt-auto w-full ${service.theme?.buttonClass || 'bg-white/15 hover:bg-white/25'} text-white`}>
                <Link href={service.link || '#'}>
                  Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </motion.div>
        <motion.div variants={createItemVariants(isMobile)} className="text-center mt-16">
          <Button asChild size="large" variant="secondary">
            <Link href="/services">{content.homeServicesPreviewCtaButtonText ?? 'See All Services'}</Link>
          </Button>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}