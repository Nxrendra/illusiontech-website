'use client';

import { motion } from 'framer-motion';
import React from 'react';
import { useIsMobile } from '@/hooks/useIsMobile';
import { IPageContentData } from '@/lib/models/PageContent';
import { getIcon } from '@/lib/get-icon';

const staticProcessSteps = [
  {
    step: '01',
    title: 'Discover',
    description: 'A quick 15-minute chat to align on your goals, audience, and exact TTD budget.',
    icon: 'Search',
  },
  {
    step: '02',
    title: 'Design',
    description: 'We craft a clean, mobile-first visual direction tailored to your brand personality.',
    icon: 'Palette',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Custom Next.js & TypeScript engineering—fast, secure, and SEO-ready from day one.',
    icon: 'Code',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'We launch your domain, connect WhatsApp/forms, and hand over full ownership.',
    icon: 'Rocket',
  },
];

export function ProcessSection({ content }: { content: IPageContentData }) {
  const isMobile = useIsMobile();
  const processSteps = content.processSteps?.length ? content.processSteps : staticProcessSteps;

  return (
    <section id="process" className="py-20 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-background relative overflow-hidden">
      <div className="container relative z-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
            How We Work
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            {content.homeProcessHeading ?? 'From idea to live site in 4 clear steps.'}
          </h2>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            {content.homeProcessSubheading ?? 'No confusing jargon or endless meetings—just steady, visible progress.'}
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Subtle connecting rail on desktop */}
          <div
            className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-gradient-to-r from-border via-accent/40 to-border pointer-events-none"
            aria-hidden="true"
          />

          {processSteps.map((item, idx) => {
            const icon = getIcon(item.icon);
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: isMobile ? 0 : idx * 0.08 }}
                className="group relative rounded-2xl border border-border bg-card p-7 shadow-sm hover:border-accent/40 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    {icon && React.cloneElement(icon, { className: 'w-5 h-5' })}
                  </div>
                  <span className="text-3xl font-extrabold font-mono text-muted-foreground/25 group-hover:text-accent/40 transition-colors select-none">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
