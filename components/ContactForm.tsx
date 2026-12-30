// /Users/macbookair/Documents/IllusionTech-Development/components/ContactForm.tsx
'use client';

import mailcheck from 'mailcheck';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { useState, FormEvent, ChangeEvent, useEffect, MouseEvent, useRef, useMemo } from 'react';
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/Textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/Alert';
import {
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Globe,
  Wrench,
  Palette,
  Layout,
  Workflow,
  MessageSquare,
  Check,
} from 'lucide-react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { useAssistantStore } from '@/lib/assistant-store';
import { IPageContentData } from '@/lib/models/PageContent';
import { ServiceForForm } from '@/app/contact/page';
import { cn } from '@/lib/utils';

const stepVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
};

const SERVICE_OPTIONS = [
  {
    label: 'New Website or App',
    value: 'new-project',
    hint: 'Custom build from scratch',
    description: 'Choose this if you have a new idea you want to bring to life.',
    icon: Globe,
  },
  {
    label: 'Care & Maintenance',
    value: 'maintenance',
    hint: 'Updates, backups & speed',
    description: 'Select this for ongoing support for an existing website.',
    icon: Wrench,
  },
  {
    label: 'UI/UX Design',
    value: 'ui-ux-design',
    hint: 'Interfaces & user flows',
    description: 'For projects focused on user experience and interface design.',
    icon: Palette,
  },
  {
    label: 'Website Redesign',
    value: 'website-design',
    hint: 'Modernize an existing site',
    description: 'Need a visually stunning refresh for your website? Start here.',
    icon: Layout,
  },
  {
    label: 'Automation & AI',
    value: 'automation',
    hint: 'Workflows & integrations',
    description: 'For connecting systems or automating business processes.',
    icon: Workflow,
  },
  {
    label: 'General Inquiry',
    value: 'general',
    hint: 'Questions or quick chat',
    description: 'Have a different question? Let us know here.',
    icon: MessageSquare,
  },
] as const;

const STEPS = [
  { num: 1, label: 'Scope' },
  { num: 2, label: 'Details' },
  { num: 3, label: 'Contact' },
];

const Select = ({
  id,
  name,
  value,
  onChange,
  disabled,
  children,
  className,
  label,
  labelClasses,
  onMouseEnter,
  onMouseLeave,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  disabled: boolean;
  children: React.ReactNode;
  className: string;
  label: string;
  labelClasses: string;
  onMouseEnter?: (e: MouseEvent<HTMLDivElement>) => void;
  onMouseLeave?: (e: MouseEvent<HTMLDivElement>) => void;
}) => (
  <div className="space-y-1.5" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
    <Label htmlFor={id} className={labelClasses}>
      {label}
    </Label>
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${className} appearance-none w-full h-11 rounded-xl px-3.5 pr-9 text-sm`}
      >
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400">
        <ChevronDown className="h-4 w-4" />
      </div>
    </div>
  </div>
);

const InteractiveField = ({
  children,
  message,
  className,
}: {
  children: React.ReactNode;
  message: string;
  className?: string;
}) => {
  const setInteraction = useAssistantStore((state) => state.setInteraction);

  return (
    <div
      onMouseEnter={(e) => setInteraction(message, e.currentTarget)}
      onMouseLeave={() => setInteraction(null, null)}
      className={className}
    >
      {children}
    </div>
  );
};

function Form({ content, services }: { content: IPageContentData; services: ServiceForForm[] }) {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const setInteraction = useAssistantStore((state) => state.setInteraction);
  const [currentStep, setCurrentStep] = useState(1);

  const {
    newProjectPackages,
    maintenancePlans,
    projectBudgetRanges,
    maintenanceBudgetRanges,
    projectTimelines,
    maintenanceContractLengths,
    packageToBudgetMap,
    budgetToPackageMap,
    maintenanceToBudgetMap,
    budgetToMaintenanceMap,
  } = useMemo(() => {
    const webDevServices = services.filter((s) => s.type === 'web-development');
    const supportServices = services.filter((s) => s.type === 'support');

    const newProjectPackages = [
      ...webDevServices.map((s) => ({ value: s.slug || s._id, label: s.name })),
      { value: 'unsure', label: "I'm not sure yet" },
    ];

    const maintenancePlans = [
      ...supportServices.map((s) => ({ value: s.slug || s._id, label: s.name })),
      { value: 'unsure', label: "I'm not sure yet" },
    ];

    const priceToValue = (price: string) => price.replace(/[^0-9-]/g, '');

    const projectBudgetRanges = [
      ...webDevServices
        .map((s) => ({ value: priceToValue(s.price || ''), label: s.price || '' }))
        .filter((b) => b.label),
      { value: 'flexible', label: 'Flexible' },
    ];

    const maintenanceBudgetRanges = [
      ...supportServices
        .map((s) => ({ value: priceToValue(s.price || ''), label: s.price || '' }))
        .filter((b) => b.label),
      { value: 'flexible', label: 'Flexible' },
    ];

    const projectTimelines = content.projectTimelines?.length
      ? content.projectTimelines
      : [
          { value: '1w', label: '1 Week' },
          { value: '2-3w', label: '2-3 Weeks' },
          { value: '1m', label: '1 Month' },
          { value: '2m', label: '2 Months' },
          { value: '3m', label: '3 Months' },
          { value: 'flexible', label: 'Flexible' },
        ];

    const maintenanceContractLengths = content.maintenanceContractLengths?.length
      ? content.maintenanceContractLengths
      : [
          { value: 'monthly', label: 'Monthly' },
          { value: 'quarterly', label: 'Quarterly (3 months)' },
          { value: 'annually', label: 'Annually (1 year)' },
          { value: 'flexible', label: 'Flexible' },
        ];

    const packageToBudgetMap = new Map(webDevServices.map((s) => [s.slug || s._id, priceToValue(s.price || '')]));
    const budgetToPackageMap = new Map(Array.from(packageToBudgetMap.entries()).map(([k, v]) => [v, k]));
    const maintenanceToBudgetMap = new Map(supportServices.map((s) => [s.slug || s._id, priceToValue(s.price || '')]));
    const budgetToMaintenanceMap = new Map(Array.from(maintenanceToBudgetMap.entries()).map(([k, v]) => [v, k]));

    return {
      newProjectPackages,
      maintenancePlans,
      projectBudgetRanges,
      maintenanceBudgetRanges,
      projectTimelines,
      maintenanceContractLengths,
      packageToBudgetMap,
      budgetToPackageMap,
      maintenanceToBudgetMap,
      budgetToMaintenanceMap,
    };
  }, [services, content]);

  const [formData, setFormData] = useState({
    serviceType: '',
    newProjectPackage: '',
    maintenancePlan: '',
    websiteURL: '',
    budget: '',
    timeline: '',
    email: '',
    message: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
  });
  const [status, setStatus] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });
  const [emailSuggestion, setEmailSuggestion] = useState<{
    full: string;
    address: string;
  } | null>(null);

  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStatus({ type: 'idle', message: '' });
  }, [currentStep]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package');
    const estimate = params.get('estimate');
    const addons = params.get('addons');
    if (pkg || estimate || addons) {
      setFormData((prev) => ({
        ...prev,
        serviceType: pkg ? 'new-project' : prev.serviceType,
        newProjectPackage: pkg || prev.newProjectPackage,
        message:
          prev.message ||
          `Estimated quote from homepage calculator: $${estimate || '—'} TTD${addons ? ` (Add-ons: ${addons})` : ''}.`,
      }));
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const badge = document.querySelector<HTMLElement>('.grecaptcha-badge');
      if (badge) {
        clearInterval(interval);
        badge.style.position = 'static';
        if (recaptchaContainerRef.current) {
          recaptchaContainerRef.current.appendChild(badge);
        }
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    if (status.type === 'error') {
      setStatus({ type: 'idle', message: '' });
    }

    const { name, value } = e.target;

    if (name === 'newProjectPackage') {
      const newBudget = packageToBudgetMap.get(value) || (value === 'unsure' ? '' : formData.budget);
      setFormData((prev) => ({ ...prev, newProjectPackage: value, budget: newBudget }));
    } else if (name === 'maintenancePlan') {
      const newBudget = maintenanceToBudgetMap.get(value) || (value === 'unsure' ? '' : formData.budget);
      setFormData((prev) => ({ ...prev, maintenancePlan: value, budget: newBudget }));
    } else if (name === 'budget') {
      if (formData.serviceType === 'new-project') {
        const newPackage = budgetToPackageMap.get(value) || 'unsure';
        setFormData((prev) => ({ ...prev, budget: value, newProjectPackage: newPackage }));
      } else if (formData.serviceType === 'maintenance') {
        const newPlan = budgetToMaintenanceMap.get(value) || 'unsure';
        setFormData((prev) => ({ ...prev, budget: value, maintenancePlan: newPlan }));
      } else {
        setFormData((prev) => ({ ...prev, budget: value }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handlePhoneChange = (value: string | undefined) => {
    if (status.type === 'error') {
      setStatus({ type: 'idle', message: '' });
    }
    setFormData((prev) => ({ ...prev, phoneNumber: value || '' }));
  };

  const handleEmailBlur = () => {
    setEmailSuggestion(null);
    mailcheck.run({ email: formData.email, suggested: setEmailSuggestion });
  };

  const totalSteps = 3;

  const validateStep = (step: number): string | null => {
    switch (step) {
      case 1:
        if (!formData.serviceType) return 'Please select a service type to continue.';
        break;
      case 2:
        if (!formData.message.trim()) return 'Please provide a message or additional details.';
        break;
      case 3:
        if (!formData.firstName.trim()) return 'Please enter your first name.';
        if (!formData.lastName.trim()) return 'Please enter your last name.';
        if (!formData.email.trim()) return 'Please enter your email address.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) return 'Please enter a valid email address.';
        if (formData.phoneNumber && !isValidPhoneNumber(formData.phoneNumber)) {
          return 'Please enter a valid phone number.';
        }
        break;
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errorMessage = validateStep(3);
    if (errorMessage) {
      setStatus({ type: 'error', message: errorMessage });
      return;
    }

    if (!executeRecaptcha) {
      setStatus({ type: 'error', message: 'reCAPTCHA not available. Please try again later.' });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending...' });
    const token = await executeRecaptcha('contact_form');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, token }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'An unknown error occurred.');
      }

      setStatus({ type: 'success', message: result.message });
      setFormData({
        serviceType: '',
        newProjectPackage: '',
        maintenancePlan: '',
        websiteURL: '',
        budget: '',
        timeline: '',
        firstName: '',
        lastName: '',
        email: '',
        message: '',
        phoneNumber: '',
      });
      setTimeout(() => {
        if (currentStep === totalSteps) {
          setCurrentStep(1);
        }
        setStatus({ type: 'idle', message: '' });
      }, 4000);
    } catch (error: any) {
      setStatus({ type: 'error', message: error.message || 'Failed to send message. Please try again.' });
    }
  };

  const handleNext = () => {
    const errorMessage = validateStep(currentStep);
    if (errorMessage) {
      setStatus({ type: 'error', message: errorMessage });
      return;
    }
    if (currentStep < totalSteps) {
      setStatus({ type: 'idle', message: '' });
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStatus({ type: 'idle', message: '' });
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const inputClasses =
    'rounded-xl h-11 bg-white/[0.04] text-white placeholder:text-zinc-500 border border-white/15 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 focus:outline-none transition-colors';
  const labelClasses = 'text-xs font-medium text-zinc-300';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full rounded-3xl bg-[#09090d] text-white border border-white/15 shadow-2xl overflow-hidden"
    >
      {/* Top Hairline Brand Accent + Soft Ambient Glow */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 40% at 50% 0%, rgba(139,92,246,0.12), rgba(244,63,94,0.05) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <form onSubmit={handleSubmit} className="relative z-10 p-4 sm:p-8">
        {/* Modern 3-Step Pill Indicator */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
            {STEPS.map((s) => {
              const isCurrent = currentStep === s.num;
              const isDone = currentStep > s.num;
              return (
                <div key={s.num} className="flex items-center gap-2">
                  <span
                    className={cn(
                      'flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-mono font-semibold border transition-colors',
                      isCurrent
                        ? 'border-violet-400 bg-violet-500/20 text-white'
                        : isDone
                        ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                        : 'border-white/15 bg-white/[0.04] text-zinc-500'
                    )}
                  >
                    {isDone ? <Check className="w-3.5 h-3.5" /> : `0${s.num}`}
                  </span>
                  <span
                    className={cn(
                      'text-xs font-medium transition-colors',
                      isCurrent ? 'text-white' : isDone ? 'text-zinc-300' : 'text-zinc-500'
                    )}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-rose-400 via-violet-400 to-sky-400"
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.45 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            variants={stepVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.3 }}
            className="min-h-[240px] sm:min-h-[300px]"
          >
            {currentStep === 1 && (
              <div>
                <h3 className="text-base sm:text-xl font-bold text-white mb-0.5 sm:mb-1">
                  {content.contactFormStep1Heading ?? 'What are we building?'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mb-3 sm:mb-4">
                  Pick the option that best fits your project.
                </p>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {SERVICE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const selected = formData.serviceType === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, serviceType: opt.value }));
                          if (status.type === 'error') setStatus({ type: 'idle', message: '' });
                        }}
                        onMouseEnter={(e) => setInteraction(opt.description, e.currentTarget)}
                        onMouseLeave={() => setInteraction(null, null)}
                        className={cn(
                          'group text-left rounded-xl sm:rounded-2xl border p-2.5 sm:p-3.5 transition-colors duration-200 flex items-start gap-2 sm:gap-3',
                          selected
                            ? 'border-violet-400/60 bg-gradient-to-br from-rose-500/15 via-violet-500/15 to-sky-500/10 text-white'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06] text-zinc-200'
                        )}
                      >
                        <span
                          className={cn(
                            'mt-0.5 flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-lg sm:rounded-xl border transition-colors',
                            selected
                              ? 'border-violet-400/50 bg-violet-500/20 text-white'
                              : 'border-white/10 bg-white/[0.04] text-zinc-400 group-hover:text-white'
                          )}
                        >
                          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold leading-tight">{opt.label}</p>
                          <p className="hidden sm:block mt-0.5 text-[11px] text-zinc-400 truncate">{opt.hint}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                    {content.contactFormStep2Heading ?? 'Tell us about your project'}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Share your goals, timeline, or any features you have in mind.
                  </p>
                </div>

                {formData.serviceType === 'maintenance' && (
                  <div className="space-y-3.5">
                    <InteractiveField message="Select the maintenance plan that best fits your needs.">
                      <Select
                        id="maintenancePlan"
                        name="maintenancePlan"
                        value={formData.maintenancePlan}
                        onChange={handleChange}
                        disabled={status.type === 'submitting'}
                        className={inputClasses}
                        label="Care Plan"
                        labelClasses={labelClasses}
                      >
                        <option value="" disabled className="bg-zinc-900">
                          Select a plan...
                        </option>
                        {maintenancePlans.map((plan) => (
                          <option key={plan.value} value={plan.value} className="bg-zinc-900">
                            {plan.label}
                          </option>
                        ))}
                      </Select>
                    </InteractiveField>
                    <InteractiveField
                      message="Enter the URL of the website that needs maintenance."
                      className="space-y-1.5"
                    >
                      <Label htmlFor="websiteURL" className={labelClasses}>
                        Current Website URL (optional)
                      </Label>
                      <Input
                        id="websiteURL"
                        name="websiteURL"
                        type="url"
                        placeholder="https://example.com"
                        value={formData.websiteURL}
                        onChange={handleChange}
                        disabled={status.type === 'submitting'}
                        className={inputClasses}
                      />
                    </InteractiveField>
                  </div>
                )}

                {formData.serviceType === 'new-project' && (
                  <InteractiveField message="Choose the package that most closely matches your project scope.">
                    <Select
                      id="newProjectPackage"
                      name="newProjectPackage"
                      value={formData.newProjectPackage}
                      onChange={handleChange}
                      disabled={status.type === 'submitting'}
                      className={inputClasses}
                      label="Package"
                      labelClasses={labelClasses}
                    >
                      <option value="" disabled className="bg-zinc-900">
                        Select a package...
                      </option>
                      {newProjectPackages.map((pkg) => (
                        <option key={pkg.value} value={pkg.value} className="bg-zinc-900">
                          {pkg.label}
                        </option>
                      ))}
                    </Select>
                  </InteractiveField>
                )}

                {(formData.serviceType === 'new-project' || formData.serviceType === 'maintenance') && (
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                    {formData.serviceType === 'new-project' ? (
                      <>
                        <InteractiveField message="Give us an idea of your budget. This helps us tailor our proposal.">
                          <Select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            disabled={status.type === 'submitting'}
                            className={inputClasses}
                            label="Estimated Budget"
                            labelClasses={labelClasses}
                          >
                            <option value="" disabled className="bg-zinc-900">
                              Select a range...
                            </option>
                            {projectBudgetRanges.map((range) => (
                              <option key={range.value} value={range.value} className="bg-zinc-900">
                                {range.label}
                              </option>
                            ))}
                          </Select>
                        </InteractiveField>
                        <InteractiveField message="Let us know your ideal timeframe for project completion.">
                          <Select
                            id="timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            disabled={status.type === 'submitting'}
                            className={inputClasses}
                            label="Target Timeline"
                            labelClasses={labelClasses}
                          >
                            <option value="" disabled className="bg-zinc-900">
                              Select a timeline...
                            </option>
                            {projectTimelines.map((time) => (
                              <option key={time.value} value={time.value} className="bg-zinc-900">
                                {time.label}
                              </option>
                            ))}
                          </Select>
                        </InteractiveField>
                      </>
                    ) : (
                      <>
                        <InteractiveField message="Select your preferred monthly budget for ongoing support.">
                          <Select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            disabled={status.type === 'submitting'}
                            className={inputClasses}
                            label="Monthly Budget"
                            labelClasses={labelClasses}
                          >
                            <option value="" disabled className="bg-zinc-900">
                              Select a range...
                            </option>
                            {maintenanceBudgetRanges.map((range) => (
                              <option key={range.value} value={range.value} className="bg-zinc-900">
                                {range.label}
                              </option>
                            ))}
                          </Select>
                        </InteractiveField>
                        <InteractiveField message="Choose how long you'd like to engage our maintenance services.">
                          <Select
                            id="timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            disabled={status.type === 'submitting'}
                            className={inputClasses}
                            label="Plan Length"
                            labelClasses={labelClasses}
                          >
                            <option value="" disabled className="bg-zinc-900">
                              Select a length...
                            </option>
                            {maintenanceContractLengths.map((time) => (
                              <option key={time.value} value={time.value} className="bg-zinc-900">
                                {time.label}
                              </option>
                            ))}
                          </Select>
                        </InteractiveField>
                      </>
                    )}
                  </div>
                )}

                <InteractiveField
                  message="Please provide as much detail as possible about your project or question."
                  className="space-y-1.5"
                >
                  <Label htmlFor="message" className={labelClasses}>
                    {formData.serviceType === 'general' ? 'Your Message' : 'Project Details'}
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your business, goals, or any questions..."
                    required
                    rows={formData.serviceType === 'general' ? 6 : 3}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status.type === 'submitting'}
                    className="rounded-xl bg-white/[0.04] text-white placeholder:text-zinc-500 border border-white/15 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 focus:outline-none resize-none transition-colors"
                  />
                </InteractiveField>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                    {content.contactFormStep3Heading ?? 'Where should we reply?'}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    We’ll send your clear TTD quote and next steps within 24 hours.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                  <InteractiveField message="Please enter your first name." className="space-y-1.5">
                    <Label htmlFor="firstName" className={labelClasses}>
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="Jordan"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      disabled={status.type === 'submitting'}
                      className={inputClasses}
                    />
                  </InteractiveField>
                  <InteractiveField message="Please enter your last name." className="space-y-1.5">
                    <Label htmlFor="lastName" className={labelClasses}>
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Smith"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      disabled={status.type === 'submitting'}
                      className={inputClasses}
                    />
                  </InteractiveField>
                </div>

                <InteractiveField message="We'll use this email to get back to you." className="space-y-1.5">
                  <Label htmlFor="email" className={labelClasses}>
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleEmailBlur}
                    disabled={status.type === 'submitting'}
                    className={inputClasses}
                  />
                </InteractiveField>

                <InteractiveField
                  message="Optional: Provide a WhatsApp or phone number for faster contact."
                  className="space-y-1.5 ContactFormPhoneInput"
                >
                  <Label htmlFor="phoneNumber" className={labelClasses}>
                    WhatsApp / Phone (Optional)
                  </Label>
                  <PhoneInput
                    id="phoneNumber"
                    name="phoneNumber"
                    placeholder="Enter phone number"
                    value={formData.phoneNumber}
                    onChange={handlePhoneChange}
                    disabled={status.type === 'submitting'}
                  />
                </InteractiveField>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Email Typo Suggestion */}
        {emailSuggestion && (
          <div className="mt-3 text-center text-xs">
            <span className="text-zinc-400">Did you mean </span>
            <button
              type="button"
              onClick={() => {
                setFormData((prev) => ({ ...prev, email: emailSuggestion.full }));
                setEmailSuggestion(null);
              }}
              className="font-semibold text-violet-400 hover:underline"
            >
              {emailSuggestion.full}
            </button>
            ?
          </div>
        )}

        {/* Status Feedback */}
        {status.type !== 'idle' && status.type !== 'submitting' && (
          <div className="mt-4">
            {status.type === 'success' && (
              <Alert className="bg-emerald-500/10 border-emerald-500/30 text-emerald-300 rounded-xl">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <AlertTitle>Sent!</AlertTitle>
                <AlertDescription>{status.message}</AlertDescription>
              </Alert>
            )}
            {status.type === 'error' && (
              <Alert variant="destructive" className="bg-rose-500/10 border-rose-500/30 text-rose-300 rounded-xl">
                <AlertCircle className="h-4 w-4 text-rose-400" />
                <AlertTitle>Check details</AlertTitle>
                <AlertDescription>{status.message}</AlertDescription>
              </Alert>
            )}
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-4 pt-3.5 sm:mt-6 sm:pt-5 border-t border-white/10 flex items-center justify-between gap-2 sm:gap-3">
          <div className="w-[120px] h-[28px] sm:w-[160px] sm:h-[36px] overflow-hidden opacity-75">
            <div ref={recaptchaContainerRef} className="transform scale-50 sm:scale-[0.65] origin-top-left" />
          </div>

          <div className="flex items-center gap-2.5">
            {currentStep > 1 && (
              <Button
                type="button"
                variant="ghost"
                onClick={handleBack}
                disabled={status.type === 'submitting'}
                className="rounded-full px-4 h-10 text-xs sm:text-sm text-zinc-300 hover:text-white hover:bg-white/10"
              >
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                Back
              </Button>
            )}

            <Button
              type={currentStep === totalSteps ? 'submit' : 'button'}
              onClick={currentStep < totalSteps ? handleNext : undefined}
              disabled={status.type === 'submitting'}
              className="rounded-full px-6 h-10 text-xs sm:text-sm font-semibold bg-gradient-to-r from-rose-500 to-violet-600 text-white hover:opacity-95 shadow-md shadow-violet-500/20 border-0"
            >
              {status.type === 'submitting' ? (
                'Sending...'
              ) : currentStep === totalSteps ? (
                'Send Inquiry'
              ) : (
                <>
                  Continue
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5 animate-arrow-nudge" />
                </>
              )}
            </Button>
          </div>
        </div>

        <p className="text-[11px] text-zinc-500 text-center mt-4">
          Protected by reCAPTCHA ·{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-zinc-300"
          >
            Privacy
          </a>{' '}
          &amp;{' '}
          <a
            href="https://policies.google.com/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-zinc-300"
          >
            Terms
          </a>
        </p>
      </form>
    </motion.div>
  );
}

export default function ContactForm({
  content,
  services,
}: {
  content: IPageContentData;
  services: ServiceForForm[];
}) {
  return (
    <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}>
      <Form content={content} services={services} />
    </GoogleReCaptchaProvider>
  );
}
