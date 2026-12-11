'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useScroll, useInView } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { IPageContentData } from '@/lib/models/PageContent';

// Dynamically import the ParticlesComponent with SSR turned off.
const ParticlesComponent = dynamic(() => import('./Particles'), {
  ssr: false,
});

interface HeroSectionProps {
  content: IPageContentData;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, ease: 'easeOut' } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

export const HeroSection = ({ content }: HeroSectionProps) => {
  const { scrollY } = useScroll();
  const [isAtTop, setIsAtTop] = useState(true);
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: false, amount: 0.2 });

  useEffect(() => {
    return scrollY.on('change', (currentY) => {
      setIsAtTop(currentY < 10);
    });
  }, [scrollY]);

  return (
    <motion.section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden text-white bg-slate-950"
      variants={containerVariants}
      initial="hidden"
      animate={isHeroInView ? 'visible' : 'hidden'}
    >
      <div className="absolute inset-0 bg-grid-modern pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 hero-ambient-glow pointer-events-none" aria-hidden="true" />
      <ParticlesComponent />
      <div className="relative z-10 px-4 py-24 flex flex-col items-center max-w-4xl mx-auto">
        <motion.div
          variants={itemVariants}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-200 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          <span>Trinidad &amp; Tobago • Now Booking Founding Clients</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight bg-gradient-to-b from-white via-white to-slate-300 bg-clip-text text-transparent leading-[1.1]"
        >
          {content.homeHeroHeading ?? 'Crafting Digital Illusions'}
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed"
        >
          {content.homeHeroSubheading ??
            'We transform complex ideas into elegant web solutions that captivate and convert.'}
        </motion.p>
        <motion.div variants={itemVariants} className="mt-9 flex flex-wrap justify-center gap-4">
          <Button asChild size="large" variant="secondary" className="shadow-lg shadow-accent/20">
            <Link href="/contact">
              Get a Free Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="large" variant="outline-light" className="backdrop-blur-sm">
            <Link href="/services">
              {content.homeHeroCtaButtonText ?? 'Explore Services'}
            </Link>
          </Button>
        </motion.div>
      </div>
      
      <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors hidden md:block"
        animate={isAtTop ? 'visible' : 'hidden'}
        variants={{
          visible: {
            opacity: 1,
            y: [0, 8, 0],
            transition: {
              y: {
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
                ease: 'easeInOut',
              },
              opacity: { duration: 0.3 },
            },
          },
          hidden: {
            opacity: 0,
            y: 20,
            transition: {
              duration: 0.3,
            },
          },
        }}
        initial={false}
      >
        <Link
          href="/#why-us"
          aria-label="Scroll to next section"
          className="w-12 h-12 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center border border-foreground/20 cursor-pointer hover:bg-foreground/20 transition-colors"
        >
          <ChevronDown className="h-6 w-6 text-foreground" />
        </Link>
      </motion.div>
    </motion.section>
  );
};
