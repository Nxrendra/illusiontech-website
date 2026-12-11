'use client';

import Link from 'next/link';
import React from 'react';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { Zap, Code, ShieldCheck, ArrowRight } from 'lucide-react';
import { AnimatedSection, containerVariants } from '@/components/ui/AnimatedSection';
import { createItemVariantsLeft, createItemVariantsRight } from '@/components/ui/animations';
import { useIsMobile } from '@/hooks/useIsMobile';
import { PremiumDescription } from '@/components/ui/PremiumDescription';
import { IPageContentData } from '@/lib/models/PageContent';
import { getIcon } from '@/lib/get-icon';

const staticWhyChooseUsPoints = [
  {
    icon: 'Zap',
    title: 'Bespoke Solutions',
    description:
      "We don't use templates. Every website is uniquely designed and developed in Trinidad & Tobago to meet your specific business goals and brand identity.",
  },
  {
    icon: 'Code',
    title: 'Cutting-Edge Technology',
    description:
      'Leveraging modern technologies like Next.js and TypeScript, we build fast, secure, and scalable websites for clients worldwide.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Transparent Collaboration',
    description:
      'From initial consultation to final delivery, we maintain clear communication, providing regular updates and transparent pricing with no hidden fees.',
  },
];

export function WhyChooseUsSection({ content }: { content: IPageContentData }) {
  const isMobile = useIsMobile();
  const whyChooseUsPoints = content.homeWhyChooseUsPoints?.length
    ? content.homeWhyChooseUsPoints
    : staticWhyChooseUsPoints;

  return (
    <AnimatedSection
      id="why-us"
      className="min-h-screen flex items-center bg-background py-20 relative overflow-hidden"
      viewport={{ once: false, amount: 0.2 }}
    >
      {/* Mesh Gradient (Aurora) Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-transparent">
        {/* Dynamic Radial Gradients for Atmospheric Effect */}
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full bg-[#00f0ff]/10 dark:bg-[#00f0ff]/10 blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-1/2 h-1/2 rounded-full bg-[#bd00ff]/10 dark:bg-[#bd00ff]/10 blur-[150px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-1/3 h-1/3 rounded-full bg-blue-500/5 dark:bg-blue-500/5 blur-[100px] animate-pulse-slow" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container grid md:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
        {/* Main Content Panel - The "Digital Plaque" */}
        <motion.div variants={containerVariants} className="max-w-lg space-y-6 p-8 md:p-12 rounded-[2.5rem] border border-slate-200/50 dark:border-white/5 bg-white/10 dark:bg-gray-950/20 backdrop-blur-xl shadow-2xl relative">
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
          <motion.div variants={createItemVariantsLeft(isMobile)}>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tighter">{content.homeWhyChooseUsHeading ?? 'Why Choose IllusionTech?'}
            </h2>
          </motion.div>
          <motion.div variants={createItemVariantsLeft(isMobile)}>
            <p className="text-lg text-slate-600 dark:text-muted-foreground leading-relaxed">
                {content.homeWhyChooseUsSubheading ??
                "We're more than just developers; we're your dedicated partners in building a powerful online presence that drives growth and delivers results."}            </p>
          </motion.div>
          <motion.div variants={createItemVariantsLeft(isMobile)} className="pt-4">
            <Button asChild size="large">
              <Link href="/about">
            {content.homeWhyChooseUsCtaButtonText ?? 'Learn More About Us'}{' '}
                <ArrowRight className="ml-2 h-5 w-5" />              </Link>
            </Button>
          </motion.div>
        </motion.div>
        {/* Suspended Modules Column - Angled to follow the curved wall */}
        <motion.div variants={containerVariants} className="space-y-8">
          {whyChooseUsPoints.map((point) => {
            const icon = getIcon(point.icon);
            return (
              <motion.div key={point.title} variants={createItemVariantsRight(isMobile)} whileHover={{ y: -5, scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} className="group relative">
                <div className="relative flex items-start gap-4 rounded-2xl bg-white/30 dark:bg-gray-950/50 backdrop-blur-2xl p-6 border border-slate-200/60 dark:border-white/10 transition-all duration-500 group-hover:border-primary/40 dark:group-hover:border-[#00f0ff]/40 shadow-xl group-hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.4)] overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-br from-[#00f0ff]/5 via-transparent to-[#bd00ff]/5 dark:from-[#00f0ff]/10 dark:to-[#bd00ff]/10" />
                  <div className="relative z-10 flex items-start gap-4 w-full">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full transition-colors duration-300 group-hover:bg-accent">
                    {icon && React.cloneElement(
                      icon,
                      { className: 'w-8 h-8 text-accent transition-colors duration-300 group-hover:text-white' })
                    }
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">{point.title}</h3>
                    <PremiumDescription text={point.description} clampLines={2} className="text-sm" />
                  </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}