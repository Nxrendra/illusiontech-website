'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'capabilities', label: 'Why Us' },
  { id: 'craft', label: 'Craft' },
  { id: 'services', label: 'Packages' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

export default function ScrollExperience() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* 2px GPU-composited Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-rose-500 via-violet-500 to-blue-500 pointer-events-none"
        aria-hidden="true"
      />

      {/* Minimal Right-Edge Section Jump Dots (Desktop XL+) */}
      <nav
        aria-label="Page sections"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
            >
              <span
                className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border border-border/70 bg-background/85 backdrop-blur-sm transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 text-foreground font-semibold'
                    : 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-muted-foreground'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-gradient-to-tr from-rose-500 to-violet-500 shadow-sm'
                    : 'h-1.5 w-1.5 bg-muted-foreground/40 group-hover:bg-foreground/80'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}

