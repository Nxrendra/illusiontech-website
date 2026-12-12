'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function VisualCraftGallery() {
  return (
    <section className="py-20 md:py-24 md:min-h-screen md:flex md:flex-col md:justify-center bg-background relative overflow-hidden">
      {/* Subtle warm-cool painterly wash */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full blur-[120px] opacity-25 dark:opacity-20"
        style={{ background: 'radial-gradient(circle, hsl(var(--accent)), transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[460px] h-[460px] rounded-full blur-[120px] opacity-20 dark:opacity-15"
        style={{ background: 'radial-gradient(circle, #f59e0b, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-2">
              Visual Direction &amp; Craft
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
              Designed like an editorial piece. Built like modern software.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent transition-colors self-start md:self-auto"
          >
            Explore our craft <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Hero Artwork (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 group relative rounded-3xl overflow-hidden border border-border bg-card shadow-lg min-h-[360px] sm:min-h-[460px]"
          >
            <Image
              src="/images/craft-architecture.jpg"
              alt="Warm sunlit architectural studio workspace with glowing light trails"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
              <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-3">
                Atmosphere &amp; Flow
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Spaces people want to spend time in
              </h3>
              <p className="mt-2 text-sm text-white/80 max-w-lg">
                We balance light, typography, and motion so your brand feels memorable the moment a visitor lands.
              </p>
            </div>
          </motion.div>

          {/* Stacked Secondary Artworks (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="group relative rounded-3xl overflow-hidden border border-border bg-card shadow-md flex-1 min-h-[220px]"
            >
              <Image
                src="/images/craft-mobile.jpg"
                alt="Editorial smartphone and frosted glass UI composition"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-2">
                  Mobile-First Tactility
                </span>
                <h3 className="text-lg sm:text-xl font-bold">Effortless on every screen</h3>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              className="group relative rounded-3xl overflow-hidden border border-border bg-card shadow-md flex-1 min-h-[220px]"
            >
              <Image
                src="/images/studio-showcase.jpg"
                alt="Frosted glass web application dashboard composition"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 mb-2">
                  Interfaces With Depth
                </span>
                <h3 className="text-lg sm:text-xl font-bold">Dashboards &amp; storefronts tailored to you</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

