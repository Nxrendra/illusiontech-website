'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useScrollPosition } from '@/hooks/use-scroll-position';
import { useAssistantStore } from '@/lib/assistant-store';

import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import ServicesSubNav from '@/components/ServicesSubNav';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
];

// Renamed the main component to avoid conflict with the default export
const EnhancedNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const setInteraction = useAssistantStore((state) => state.setInteraction);
  const scrollPosition = useScrollPosition();
  const { theme, systemTheme } = useTheme();
  const [showThemePrompt, setShowThemePrompt] = useState(false);
  const [hideMobileNav, setHideMobileNav] = useState(false);
  const lastScrollY = useRef(0);

  // Auto-hide navbar on mobile when scrolling down so top content never bleeds behind it
  useEffect(() => {
    if (isOpen) {
      setHideMobileNav(false);
      return;
    }
    const prev = lastScrollY.current;
    if (scrollPosition > 64 && scrollPosition > prev + 18) {
      setHideMobileNav(true);
      lastScrollY.current = scrollPosition;
    } else if (scrollPosition < prev - 18 || scrollPosition <= 64) {
      setHideMobileNav(false);
      lastScrollY.current = scrollPosition;
    }
  }, [scrollPosition, isOpen]);

  const isScrolled = scrollPosition > 10;
  const darkHeroPages = ['/', '/contact', '/about'];
  const isServicesPage = pathname?.startsWith('/services'); // For header transparency
  const showServicesSubNav = isServicesPage && pathname !== '/services'; // For sub-nav visibility
  const isHomePage = pathname === '/';
  const isDarkHeroTop = (darkHeroPages.includes(pathname ?? '') || isServicesPage) && !isScrolled && !isOpen;
  const useFloatingGlass = isScrolled && !isOpen;
  // Use foreground text on light/dark-aware homepage, solid pages, or when scrolled/open
  const useForegroundText = !isDarkHeroTop;

  // Effect to lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Effect to show the "stay in dark mode" prompt
  useEffect(() => {
    // systemTheme can be undefined on initial render, so we wait.
    if (!systemTheme) return;

    const effectiveTheme = theme === 'system' ? systemTheme : theme;
    const promptShown = sessionStorage.getItem('themePromptShown');

    if (effectiveTheme === 'dark' && !promptShown) {
      const timer = setTimeout(() => {
        setShowThemePrompt(true);
        sessionStorage.setItem('themePromptShown', 'true');
      }, 1500); // Show after a 1.5s delay

      const hideTimer = setTimeout(() => setShowThemePrompt(false), 7000); // Hide after 5.5s

      return () => {
        clearTimeout(timer);
        clearTimeout(hideTimer);
      };
    }
  }, [theme, systemTheme]);

  // A unified sub-component for navigation links to reduce duplication
  const NavigationLink = ({
    href,
    name,
    isMobile = false,
  }: {
    href: string;
    name: string;
    isMobile?: boolean;
  }) => {
    const isActive = pathname === href;

    const handleClick = () => {
      // For mobile, also close the menu on navigation
      if (isMobile) {
        setIsOpen(false);
      }
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
      let message = '';
      switch (name) {
        case 'Home':
          message = "Let's head back to the homepage.";
          break;
        case 'About':
          message = 'Want to learn more about us? This is the spot.';
          break;
        case 'Services':
          message = "Here's a look at what we can do for you.";
          break;
        case 'Contact':
          message = "Ready to start a project? Let's talk.";
          break;
        default:
          message = `Go to the ${name} page`;
      }
      setInteraction(message, e.currentTarget);
    };

    const handleMouseLeave = () => {
      setInteraction(null, null);
    };

    const desktopClasses = `relative font-sans text-sm font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 ${
      useForegroundText
        ? isActive
          ? 'text-foreground bg-muted/80 font-semibold'
          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
        : isActive
        ? 'text-white bg-white/15 font-semibold'
        : 'text-white/80 hover:text-white hover:bg-white/10'
    }`;
    const mobileClasses = `font-sans text-2xl sm:text-3xl font-semibold transition-colors duration-300 ${
      isActive ? 'text-accent' : 'text-foreground hover:text-accent'
    }`;

    return (
      <Link
        href={href}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={isMobile ? mobileClasses : desktopClasses}
      >
        {name}
      </Link>
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-[transform,opacity,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          hideMobileNav ? '-translate-y-[120%] opacity-0 md:translate-y-0 md:opacity-100 pointer-events-none md:pointer-events-auto' : 'translate-y-0 opacity-100'
        } ${
          useFloatingGlass
            ? 'px-3 pt-2 sm:px-4 sm:pt-3'
            : isOpen
            ? 'bg-background border-b border-border'
            : isHomePage
            ? 'bg-transparent'
            : isDarkHeroTop
            ? 'bg-transparent'
            : 'bg-background/85 backdrop-blur-md border-b border-border/60'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-[max-width,height,padding,border-radius,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            useFloatingGlass
              ? 'max-w-[1024px] h-12 sm:h-14 px-4 sm:px-6 rounded-full border border-border/70 bg-background/95 md:bg-background/90 md:backdrop-blur-sm shadow-lg shadow-black/5'
              : 'max-w-[1280px] h-16 md:h-20 px-4 sm:px-8 rounded-none border border-transparent'
          }`}
        >
          <Link
            onMouseEnter={(e) => setInteraction("Let's head back to the homepage.", e.currentTarget)}
            onMouseLeave={() => setInteraction(null, null)}
            href="/"
            className={`font-sans flex items-center gap-2 sm:gap-2.5 text-lg sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${
              useForegroundText ? 'text-foreground' : 'text-white'
            }`}
          >
            <span className="relative h-7 w-7 sm:h-9 sm:w-9 rounded-lg sm:rounded-xl overflow-hidden ring-1 ring-white/20 shadow-sm flex-shrink-0 bg-[#0d0f13]">
              <Image
                src="/images/itd-logo.jpg"
                alt="IllusionTech Development logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
            <span>
              Illusion<span className="text-accent">Tech</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavigationLink key={link.href} {...link} />
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              size={useFloatingGlass ? 'sm' : 'default'}
              variant={useForegroundText ? 'primary' : 'outline-light'}
              className="rounded-full px-5"
            >
              <Link
                href="/contact"
                onMouseEnter={(e) => setInteraction('Click here to get a personalized quote for your project.', e.currentTarget)}
                onMouseLeave={() => setInteraction(null, null)}
              >
                Get a Quote
              </Link>
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`transition-colors duration-300 focus:outline-none ${
                useForegroundText ? 'text-foreground' : 'text-white'
              }`}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Services Sub-Navigation */}
        <AnimatePresence>
          {showServicesSubNav && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <ServicesSubNav />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            id="mobile-menu"
            className="fixed top-0 right-0 w-full h-screen bg-background z-40 md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full pt-20">
              <nav className="flex flex-col items-center gap-8">
                {navLinks.map((link) => (
                  <NavigationLink key={link.href} {...link} isMobile />
                ))}
              </nav>
              <Button
                asChild
                variant="secondary"
                size="large"
                className="mt-12"
              >
                 <Link
                  href="/contact"
                  onClick={() => {
                    setIsOpen(false);
                  }}
                  // Note: Hover interactions are not standard on mobile, but this is for the assistant
                  onMouseEnter={(e) => setInteraction('Click here to get a personalized quote for your project.', e.currentTarget)}
                  onMouseLeave={() => setInteraction(null, null)}
                >
                  Get a Quote
                </Link>
              </Button>
              <div className="mt-8">
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Theme Prompt Toast */}
      <AnimatePresence>
        {showThemePrompt && (
          <motion.div
            className="fixed bottom-4 right-4 z-[100] w-max max-w-[calc(100vw-2rem)] pointer-events-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
            exit={{ opacity: 0, y: 20, transition: { duration: 0.3, ease: 'easeIn' } }}
            aria-hidden="true"
          >
            <div className="flex items-center gap-3 text-sm text-popover-foreground bg-popover p-3 rounded-lg shadow-2xl border border-border">
              <Star className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="font-medium">
                For the best experience, stay in dark mode.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// The original file had a default export that was a function returning the component.
// We'll maintain that structure to avoid breaking the import in layout.tsx.
export default function Navbar() {
  return <EnhancedNavbar />;
}
