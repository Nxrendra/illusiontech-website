import { ReactElement } from 'react';
import {
  Code,
  Brush,
  Bot,
  LayoutTemplate,
  Server,
  ShieldCheck,
  ShoppingCart,
  Heart,
  Zap,
  BarChart2,
} from 'lucide-react';
import { PenTool } from 'lucide-react';

export interface ServiceFeature {
  title: string;
  description: string;
}

export type ServiceType = 'web-development' | 'design' | 'automation' | 'support' | 'support-main';

export interface Service {
  id: string;
  type: ServiceType;
  name: string;
  icon: ReactElement;
  price: string;
  audience: string;
  description: string; // Short description for cards
  longDescription: string; // Detailed description for pages and prompts
  timeline: string;
  features: string[]; // Simple list for cards
  keyFeatures: ServiceFeature[]; // Detailed list for detail pages
  link: string;
  theme: {
    gradient: string;
    accentClass: string;
    buttonClass: string;
  };
  featured?: boolean; // For highlighting on pages
  isCoreService?: boolean; // To filter for homepage preview
}

const supportAndMaintenanceSummary: Service = {
  id: 'support-maintenance',
  name: 'Support & Maintenance',
  type: 'support-main', // Custom type to avoid being filtered out
  description: 'Ongoing support to keep your site secure, updated, and performing at its best.',
  longDescription: 'Ongoing support to keep your site secure, updated, and performing at its best. We offer multiple tiers to fit your needs, from basic care to premium, 24/7 monitoring.',
  timeline: 'Monthly',
  price: '$250 - $900 / month TTD',
  features: ['Daily Backups', 'Content Updates', 'Priority Support'],
  keyFeatures: [], // Not used in the carousel card, but required by the type.
  audience: 'For businesses that need peace of mind.',
  link: '/services/support-maintenance',
  icon: <ShieldCheck />,
  theme: {
    gradient: 'from-slate-500 to-slate-700',
    accentClass: 'text-slate-400',
    buttonClass: 'bg-slate-600 hover:bg-slate-500',
  },
};

export const services: Service[] = [
  // Web Development
  {
    id: 'solo-showcase',
    type: 'web-development',
    name: 'Launchpad (One-Page)',
    icon: <Server size={32} />,
    price: 'Starting at $1,200 TTD',
    audience: 'Individuals, Freelancers & Micro-Businesses',
    description: 'A fast, modern single-page website designed to establish your online presence and convert visitors via WhatsApp or contact form.',
    longDescription:
      "Perfect for freelancers, creators, and local service providers. We craft a sleek, mobile-first single-page site that presents your offer clearly and captures leads via WhatsApp or an integrated contact form—delivered fast on a secure, high-performance foundation.",
    timeline: '5-7 Days',
    features: ['Custom Single-Page Design', 'WhatsApp & Lead Capture Form', 'Mobile & Tablet Responsive'],
    keyFeatures: [
      { title: 'Custom Single-Page Design', description: 'A focused, high-converting one-page layout tailored to your brand.' },
      { title: 'WhatsApp & Lead Capture Form', description: 'Make it effortless for customers to message or email you directly.' },
      { title: 'Mobile & Tablet Responsive', description: 'A smooth, fast experience across phones, tablets, and desktops.' },
      { title: 'Optional Add-ons', description: 'Add copywriting, domain/email setup, extra sections, or rush delivery.' },
    ],
    link: '/services/web-development#solo-showcase',
    theme: {
      gradient: 'from-zinc-800 to-zinc-900',
      accentClass: 'text-zinc-400',
      buttonClass: 'bg-zinc-700 text-white hover:bg-zinc-600',
    },
  },
  {
    id: 'starter',
    type: 'web-development',
    name: 'Business Starter',
    icon: <Code size={32} />,
    price: 'Starting at $2,500 TTD',
    audience: 'Startups & Small Businesses',
    description: 'A complete, multi-page website (up to 5 pages) to build credibility, showcase your services, and turn visitors into paying customers.',
    longDescription:
      "Move beyond a simple landing page. The Business Starter package gives your growing business a professional, multi-page foundation (up to 5 pages) with easy content updates, local SEO basics, and WhatsApp/lead capture built in.",
    timeline: '2-3 Weeks',
    features: ['Up to 5 Custom Pages', 'Easy Content Editing', 'Basic SEO & Lead Capture'],
    keyFeatures: [
      { title: 'Up to 5 Custom-Designed Pages', description: 'Essential pages like Home, About, Services, and Contact, tailored to your brand.' },
      { title: 'Easy Content Management', description: 'Update your text, services, and offers without needing a developer.' },
      { title: 'Basic SEO & WhatsApp Setup', description: 'Built with SEO best practices and direct customer messaging.' },
      { title: 'Optional Add-ons', description: 'Add extra pages, booking calendars, copywriting, or newsletter integration.' },
    ],
    link: '/services/web-development#starter',
    theme: {
      gradient: 'from-blue-900 to-slate-900',
      accentClass: 'text-blue-400',
      buttonClass: 'bg-blue-600 text-white hover:bg-blue-500',
    },
    featured: true,
    isCoreService: true,
  },
  {
    id: 'business',
    type: 'web-development',
    name: 'E-commerce Engine',
    icon: <ShoppingCart size={32} />,
    price: 'Starting at $4,500 TTD',
    audience: 'Businesses Ready to Sell Online',
    description: 'A complete online store with product management and secure checkout, designed to turn your business into a 24/7 sales channel.',
    longDescription:
      "Start selling online with a fast, reliable storefront tailored to your brand. Includes a product catalog, shopping cart, secure local or international payment options (Stripe, WiPay, or bank transfer), and an admin dashboard to manage products and orders.",
    timeline: '3-5 Weeks',
    features: ['Complete E-commerce Storefront', 'Secure Payment Integration', 'Product & Order Dashboard', 'Product SEO & Analytics'],
    keyFeatures: [
      { title: 'Complete E-commerce Storefront', description: 'A responsive online store with product catalogs, detail pages, and a smooth checkout flow.' },
      { title: 'Secure Payment Integration', description: 'Accept credit cards and local payment options (e.g., Stripe, WiPay, or bank transfer).' },
      { title: 'Product & Order Dashboard', description: 'Manage products, inventory, and incoming orders from one clean admin panel.' },
      { title: 'Product SEO & Analytics', description: 'Structured for search visibility and connected to traffic/conversion tracking.' },
    ],
    link: '/services/web-development#business',
    theme: {
      gradient: 'from-teal-900 to-slate-900',
      accentClass: 'text-teal-400',
      buttonClass: 'bg-teal-600 text-white hover:bg-teal-500',
    },
    isCoreService: true,
  },
  {
    id: 'pro',
    type: 'web-development',
    name: 'Omega Suite',
    icon: <Brush size={32} />,
    price: 'Starting at $7,500+ TTD',
    audience: 'Organizations with Custom Software Needs',
    description: 'A custom-built web application or platform engineered around your exact workflows, user roles, and business logic.',
    longDescription:
      "The Omega Suite is for projects that go beyond a standard website. We architect and build custom platforms—such as booking engines, client portals, internal tools, and SaaS MVPs—with custom user roles, tailored dashboards, and third-party API integrations.",
    timeline: '4-8+ Weeks',
    features: ['Custom-Engineered Platform', 'User Roles & Permissions', 'Bespoke Admin Dashboard', 'Third-Party API Integration'],
    keyFeatures: [
      { title: 'Custom-Engineered Platform', description: 'Built from the ground up around your workflow rather than forcing off-the-shelf plugins.' },
      { title: 'User Roles & Permissions', description: 'Support Admins, Staff, and Customers with secure, role-based access.' },
      { title: 'Bespoke Admin Dashboard', description: 'A tailored operations hub to manage users, bookings, or business data.' },
      { title: 'Third-Party API Integration', description: 'Connect your platform with payments, email, AI, or external business tools.' },
    ],
    link: '/services/web-development#pro',
    theme: {
      gradient: 'from-indigo-900 to-slate-900',
      accentClass: 'text-indigo-400',
      buttonClass: 'bg-indigo-600 text-white hover:bg-indigo-500',
    },
    isCoreService: true,
  },
  // Design
  {
    id: 'ui-ux-design',
    type: 'design',
    name: 'UI/UX Design',
    icon: <PenTool size={32} />,
    price: 'Starting at $1,000 TTD',
    audience: 'Businesses seeking user-centric products',
    description: 'Includes logo design, brand identity systems, and user experience strategy.',
    longDescription: 'We craft intuitive, beautiful, and user-centric digital experiences that solve real problems and drive business growth through a deep understanding of your users.',
    timeline: '1-2 Weeks',
    features: ['User Research', 'Wireframing & Prototyping', 'Brand Identity', 'Design Systems'],
    keyFeatures: [
      { title: 'User Research & Personas', description: 'We start by understanding your users to build products they love.' },
      { title: 'Wireframing & Prototyping', description: 'We create interactive blueprints to visualize the user flow and structure.' },
      { title: 'Full Brand Identity Kit', description: 'From logos to style guides, we build a cohesive brand identity.' },
    ],
    link: '/services/ui-ux-design',
    theme: {
      gradient: 'from-cyan-900 to-slate-900',
      accentClass: 'text-cyan-400',
      buttonClass: 'bg-cyan-600 text-white hover:bg-cyan-500',
    },
  },
  {
    id: 'website-design',
    type: 'design',
    name: 'Website Design',
    icon: <LayoutTemplate size={32} />,
    price: 'Starting at $1,200 TTD',
    audience: 'Clients needing a visual-first approach',
    description: 'Visual design and aesthetics — creating beautiful, engaging layouts and themes.',
    longDescription: 'We focus on creating visually compelling and brand-aligned designs before development, or for those looking to redesign an existing site.',
    timeline: '1-2 Weeks',
    features: ['High-Fidelity Mockups', 'Responsive Design', 'Interactive Prototypes', 'Style Guides'],
    keyFeatures: [
      { title: 'High-Fidelity Mockups', description: 'Pixel-perfect mockups that show exactly how your site will look.' },
      { title: 'Responsive Design', description: 'A design that looks and works perfectly on all devices, from phones to desktops.' },
      { title: 'Interactive Prototypes', description: 'Clickable prototypes that allow you to experience the design firsthand.' },
    ],
    link: '/services/website-design',
    theme: {
      gradient: 'from-gray-800 to-gray-900',
      accentClass: 'text-gray-400',
      buttonClass: 'bg-gray-700 text-white hover:bg-gray-600',
    },
  },
  // Automation
  {
    id: 'automation',
    type: 'automation',
    name: 'Automation & Integration',
    icon: <Bot size={32} />,
    price: 'Starting at $1,200 TTD',
    audience: 'Businesses looking to improve efficiency',
    description: 'Streamline your business workflows with API integrations and custom bots.',
    longDescription: 'We help you connect disparate systems, automate repetitive tasks, and improve operational efficiency through custom integrations and bot development.',
    timeline: '1-2 Weeks',
    features: ['API Integration', 'Custom Bot Development', 'Workflow Automation', 'Data Sync'],
    keyFeatures: [
      { title: 'Third-Party API Integration', description: 'Connect your tools and services to create a seamless workflow.' },
      { title: 'Custom Bot Development', description: 'Automate tasks in platforms like Discord, Slack, and more.' },
      { title: 'Workflow Automation', description: 'Eliminate manual work and let your systems run themselves.' },
    ],
    link: '/services/automation',
    theme: {
      gradient: 'from-sky-900 to-slate-900',
      accentClass: 'text-sky-400',
      buttonClass: 'bg-sky-600 text-white hover:bg-sky-500',
    },
  },
  // Support
  {
    id: 'support-basic',
    type: 'support',
    name: 'Essential Maintenance',
    icon: <ShieldCheck size={32} />,
    price: '$250/month TTD',
    audience: 'Small sites & blogs',
    description: 'Peace of mind with daily backups, security monitoring, and time for small updates.',
    longDescription: "The perfect insurance plan for your website. We provide daily backups of your database and assets, monitor for uptime and security issues, and include 1 hour of content updates each month.",
    timeline: 'Monthly',
    features: ['Daily Cloud Backups', 'Uptime Monitoring', 'Security Checks', '1 Hour Content Updates'],
    keyFeatures: [],
    link: '/services/support-maintenance#basic-care',
    theme: {
      gradient: 'from-gray-800 to-slate-900',
      accentClass: 'text-gray-400',
      buttonClass: 'bg-gray-700 text-white hover:bg-gray-600',
    },
  },
  {
    id: 'support-growth',
    type: 'support',
    name: 'Standard Support',
    icon: <BarChart2 size={32} />,
    price: '$500/month TTD',
    audience: 'Growing businesses',
    description: 'Proactive support for active websites, with more time for content updates and performance checks.',
    longDescription: 'Ideal for businesses that actively update their site. Includes all Essential features, plus more time for content changes, performance audits, and priority support.',
    timeline: 'Monthly',
    features: ['Daily Cloud Backups', '3 Hours Content Updates', 'Performance Checks', 'Priority Support'],
    keyFeatures: [],
    link: '/services/support-maintenance#growth-plan',
    theme: {
      gradient: 'from-blue-900 to-slate-900',
      accentClass: 'text-blue-400',
      buttonClass: 'bg-blue-600 text-white hover:bg-blue-500',
    },
  },
  {
    id: 'support-premium',
    type: 'support',
    name: 'Premium Partner',
    icon: <Zap size={32} />,
    price: '$900/month TTD',
    audience: 'Active websites',
    description: 'Your dedicated web team. Extensive update time, strategic advice, and our highest priority.',
    longDescription: 'For businesses where the website is a mission-critical tool. We act as your on-call web team, providing extensive update time, strategic advice, and our top-tier response.',
    timeline: 'Monthly',
    features: ['Daily Cloud Backups', '5 Hours Content Updates', 'Strategy Consultation', 'Staging Environment'],
    keyFeatures: [],
    link: '/services/support-maintenance#premium-support',
    theme: {
      gradient: 'from-indigo-900 to-slate-900',
      accentClass: 'text-indigo-400',
      buttonClass: 'bg-indigo-600 text-white hover:bg-indigo-500',
    },
  },
];

/**
 * A separate list of services specifically for use in carousels or previews,
 * where individual support plans are consolidated into a single summary card.
 */
export const carouselServices: Service[] = [
  ...services.filter((service) => service.type !== 'support'),
  supportAndMaintenanceSummary,
];

/**
 * A consolidated list of main service pages for use in sub-navigation.
 * This prevents showing every single package in the nav.
 */
export const subNavServices = [
  {
    name: 'Web Development',
    link: '/services/web-development',
    type: 'web-development',
  },
  {
    name: 'UI/UX Design',
    link: '/services/ui-ux-design',
    type: 'design',
  },
  {
    name: 'Website Design',
    link: '/services/website-design',
    type: 'design',
  },
  {
    name: 'Automation',
    link: '/services/automation',
    type: 'automation',
  },
  {
    name: 'Support & Maintenance',
    link: '/services/support-maintenance',
    type: 'support',
  },
];
