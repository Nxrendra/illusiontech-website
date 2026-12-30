'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Send, Loader2, ShieldCheck, Lock } from 'lucide-react';
import { useAssistantStore } from '@/lib/assistant-store';
import { cn } from '@/lib/utils';

const Facebook = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Github = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const QuickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { name: 'Launchpad Website', href: '/services' },
  { name: 'Business Starter', href: '/services' },
  { name: 'E-Commerce Store', href: '/services' },
  { name: 'Custom Web Apps', href: '/services' },
];

const SocialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61579589552907',
    icon: <Facebook className="w-5 h-5" />,
  },
  {
    name: 'Twitter',
    href: 'https://x.com/IllusionTechDev',
    icon: <Twitter className="w-5 h-5" />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/illusiontechdevelopment-illusiontech-development-40482837b/',
    icon: <Linkedin className="w-5 h-5" />,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/illusiontech_development/',
    icon: <Instagram className="w-5 h-5" />,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/IllusionTechDevelopment',
    icon: <Github className="w-5 h-5" />,
  },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms of Service', href: '/terms-of-service' },
];

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '/about' || pathname === '/contact';
  const setInteraction = useAssistantStore((state) => state.setInteraction);
  const [email, setEmail] = useState('');
  const [formState, setFormState] = useState({
    status: 'idle' as 'idle' | 'loading' | 'success' | 'error',
    message: '',
  });

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ status: 'loading', message: '' });

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setFormState({
        status: 'success',
        message: 'Thanks for subscribing!',
      });
      setEmail('');
      setTimeout(() => setFormState({ status: 'idle', message: '' }), 3000);
    } catch {
      setFormState({
        status: 'error',
        message: 'Could not connect to the server.',
      });
    }
  };

  return (
    <footer
      className={cn(
        'relative overflow-hidden bg-[#09090d] text-zinc-400 border-t border-white/10',
        isHome && 'snap-section min-h-[100lvh] flex flex-col justify-between'
      )}
    >
      {/* Subtle Ambient Bottom Glow (Pure CSS gradient, zero blur filter) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 100%, rgba(139,92,246,0.12), rgba(244,63,94,0.06) 45%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className={cn('container relative z-10 px-5 sm:px-6 mx-auto will-change-transform', isHome ? 'pt-14 pb-6 md:pt-24 md:pb-8 my-auto' : 'py-12 pb-16 md:pb-12')}
      >
        <div className="grid grid-cols-2 gap-y-5 gap-x-5 md:gap-y-10 md:gap-x-8 lg:grid-cols-12">
          {/* Branding & Socials */}
          <div className="col-span-2 lg:col-span-4 space-y-3 sm:space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-1 group"
              onMouseEnter={(e) => setInteraction('Back to the top!', e.currentTarget)}
              onMouseLeave={() => setInteraction(null, null)}
            >
              <span className="relative h-7 w-7 sm:h-8 sm:w-8 rounded-lg overflow-hidden border border-white/15 bg-[#0d0f13]">
                <Image src="/images/itd-logo.jpg" alt="IllusionTech" fill sizes="32px" className="object-cover" />
              </span>
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white">IllusionTech</span>
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-xs leading-relaxed">
              Modern web engineering and bespoke digital craft from Trinidad &amp; Tobago—built to convert.
            </p>

            <div className="flex pt-0.5 space-x-4">
              {SocialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="pt-1 flex items-center gap-x-4 gap-y-1 text-zinc-400 flex-wrap">
              <div
                className="flex items-center gap-1.5 cursor-pointer"
                title="SSL Secured Connection"
                onMouseEnter={(e) =>
                  setInteraction(
                    'Your connection is secured with SSL encryption, keeping your data safe.',
                    e.currentTarget
                  )
                }
                onMouseLeave={() => setInteraction(null, null)}
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-xs font-mono">SSL Secured</span>
              </div>
              <div
                className="flex items-center gap-1.5 cursor-pointer"
                title="Encrypted Data Handling"
                onMouseEnter={(e) =>
                  setInteraction(
                    'We encrypt all sensitive data to ensure your privacy and security.',
                    e.currentTarget
                  )
                }
                onMouseLeave={() => setInteraction(null, null)}
              >
                <Lock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-xs font-mono">Data Encryption</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-300 font-semibold">
              Navigation
            </h3>
            <nav className="mt-2.5 sm:mt-4">
              <ul className="space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm">
                {QuickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 transition-colors hover:text-white"
                      onMouseEnter={(e) => setInteraction(`Navigate to the ${link.name} page.`, e.currentTarget)}
                      onMouseLeave={() => setInteraction(null, null)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Our Services */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-300 font-semibold">
              Packages
            </h3>
            <nav className="mt-2.5 sm:mt-4">
              <ul className="space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm">
                {serviceLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 transition-colors hover:text-white"
                      onMouseEnter={(e) => setInteraction(`Learn more about ${link.name}.`, e.currentTarget)}
                      onMouseLeave={() => setInteraction(null, null)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-4">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-zinc-300 font-semibold">
              Stay Ahead of the Curve
            </h3>
            <p className="mt-2 sm:mt-4 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Join our newsletter for web engineering insights and founding client slots.
            </p>
            <form className="mt-3 sm:mt-4 flex items-center gap-2" onSubmit={handleSubscribe}>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                aria-label="Email for newsletter"
                className="min-w-0 flex-grow h-10 px-4 text-sm text-white placeholder:text-zinc-500 bg-white/[0.05] border border-white/15 rounded-full focus:border-violet-400 focus:outline-none disabled:opacity-50"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={formState.status === 'loading'}
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Subscribe"
                disabled={formState.status === 'loading'}
                className="h-10 w-10 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 flex-shrink-0"
              >
                {formState.status === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </form>
            <div className="mt-2 text-xs h-4">
              {formState.status === 'success' && (
                <p className="text-emerald-400">{formState.message}</p>
              )}
              {formState.status === 'error' && (
                <p className="text-rose-400">{formState.message}</p>
              )}
            </div>
          </div>
        </div>

        <hr className="my-5 md:my-10 border-white/10" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} IllusionTech Development. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs sm:text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
                onMouseEnter={(e) =>
                  setInteraction(
                    link.name === 'Privacy Policy'
                      ? 'Read our Privacy Policy to understand how we handle your data.'
                      : 'Review our Terms of Service to understand the rules of using our site.',
                    e.currentTarget
                  )
                }
                onMouseLeave={() => setInteraction(null, null)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Architectural Bottom Wordmark on Homepage Full-Screen Snap */}
      {isHome && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none select-none w-full overflow-hidden text-center px-2 pt-2 pb-1 will-change-transform"
          aria-hidden="true"
        >
          <p className="text-[11.5vw] font-black tracking-tighter leading-[0.82] text-white/[0.045] whitespace-nowrap">
            ILLUSIONTECH
          </p>
        </motion.div>
      )}
    </footer>
  );
}
