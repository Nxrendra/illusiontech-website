'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export interface TestimonialItem {
  name: string;
  role: string;
  company?: string;
  quote: string;
  projectType?: string;
  rating?: number;
}

interface TestimonialsSectionProps {
  heading?: string;
  subheading?: string;
  testimonials?: TestimonialItem[];
}

export default function TestimonialsSection({
  heading,
  subheading,
  testimonials,
}: TestimonialsSectionProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-20 sm:py-24 md:min-h-screen md:flex md:flex-col md:justify-center relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight"
          >
            {heading || 'Client Feedback'}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg sm:text-xl leading-relaxed"
          >
            {subheading || 'What our clients say about working with IllusionTech.'}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => {
            const rating = Math.min(5, Math.max(1, item.rating ?? 5));
            return (
              <motion.div
                key={`${item.name}-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative rounded-2xl border border-border bg-card p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
                      {Array.from({ length: rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-accent/50" />
                  </div>
                  <p className="text-card-foreground text-sm sm:text-base leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-card-foreground text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.role}
                      {item.company ? `, ${item.company}` : ''}
                    </p>
                  </div>
                  {item.projectType && (
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-accent/15 text-accent border border-accent/30 whitespace-nowrap">
                      {item.projectType}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

