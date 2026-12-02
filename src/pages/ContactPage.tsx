import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { AGENCY_INFO } from '../data/agency';

interface ContactPageProps {
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  'Business Website',
  'E-commerce Website',
  'Website Redesign',
  'AI Solutions',
  'Landing Page',
  'UGC Videos',
  'Thumbnail Design',
  'Other',
] as const;

const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Not sure yet — looking for guidance',
] as const;

interface SubmissionSuccess {
  referenceId: string;
  submittedAt: string;
  summary: {
    fullName: string;
    businessName: string;
    serviceRequired: string;
    country: string;
  };
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [serviceRequired, setServiceRequired] = useState<string>(
    preselectedService && SERVICE_OPTIONS.includes(preselectedService as (typeof SERVICE_OPTIONS)[number])
      ? preselectedService
      : 'Business Website'
  );
  const [estimatedBudget, setEstimatedBudget] = useState<string>('$1,000 – $2,500');
  const [projectDescription, setProjectDescription] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [successData, setSuccessData] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (
      preselectedService &&
      SERVICE_OPTIONS.includes(preselectedService as (typeof SERVICE_OPTIONS)[number])
    ) {
      setServiceRequired(preselectedService);
    }
  }, [preselectedService]);

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (country.trim().length < 2) {
      errors.country = 'Please enter your country.';
    }
    if (projectDescription.trim().length < 20) {
      errors.projectDescription = 'Please write at least 20 characters about your project goals.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessData(null);

    if (!validateClient()) {
      setErrorMessage('Please review the highlighted fields below.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          country: country.trim(),
          serviceRequired,
          estimatedBudget,
          projectDescription: projectDescription.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(data.error || 'Unable to submit your inquiry right now.');
        return;
      }

      setSuccessData(data as SubmissionSuccess);
      setFullName('');
      setBusinessName('');
      setEmail('');
      setCountry('');
      setProjectDescription('');
      setFieldErrors({});
    } catch {
      setErrorMessage(
        'Network error while sending your inquiry. Please reach us directly via WhatsApp or email.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#06132B]">
      {/* Page Header */}
      <section className="border-b border-white/10 bg-[#0A1D3A]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
            Start Your Project
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance">
            Let&apos;s Build Something Amazing Together.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AAB5C5]">
            Have an idea, business or project in mind? Tell us what you need. Let&apos;s turn your vision into a powerful digital experience.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-white">Direct Contact</h2>
                <p className="mt-2 text-sm text-[#AAB5C5]">
                  Prefer speaking directly? Connect with founder Vishal Patel via email, phone, or WhatsApp.
                </p>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5 text-sm">
                <div>
                  <p className="text-xs text-[#AAB5C5]">Founder</p>
                  <p className="mt-0.5 font-semibold text-white">{AGENCY_INFO.founder}</p>
                </div>

                <div>
                  <p className="text-xs text-[#AAB5C5]">Email</p>
                  <a
                    href={`mailto:${AGENCY_INFO.email}`}
                    className="mt-1 inline-flex items-center gap-2 font-medium text-[#FFD77A] hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>{AGENCY_INFO.email}</span>
                  </a>
                </div>

                <div>
                  <p className="text-xs text-[#AAB5C5]">Phone & WhatsApp</p>
                  <a
                    href={AGENCY_INFO.phoneHref}
                    className="mt-1 inline-flex items-center gap-2 font-mono-data font-medium text-white hover:text-[#FFD77A]"
                  >
                    <Phone className="h-4 w-4 text-[#E8B84A] shrink-0" />
                    <span>{AGENCY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row lg:flex-col">
                <a
                  href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
                    'Hello Vishal, I would like to discuss a website project with DigiNest.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E8B84A] px-5 py-2.5 text-sm font-semibold text-[#06132B] hover:bg-[#FFD77A] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>

                <a
                  href={`mailto:${AGENCY_INFO.email}?subject=${encodeURIComponent('DigiNest Project Inquiry')}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#06132B] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#E8B84A] hover:text-[#FFD77A] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Direct Email</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-6">
              <h3 className="font-display text-sm font-bold text-white">Global Client Availability</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#AAB5C5]">
                Supporting businesses in the United States, United Kingdom, Canada, Australia, United Arab Emirates, India, and worldwide.
              </p>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-6 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-white">Project Inquiry Form</h2>
              <p className="mt-1.5 text-sm text-[#AAB5C5]">
                Share your goals below. Every submission is validated and recorded directly on our server.
              </p>

              {successData && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-emerald-400/40 bg-emerald-950/40 p-5 text-sm"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div className="space-y-1.5">
                      <p className="font-semibold text-white">
                        Inquiry Recorded — Reference{' '}
                        <span className="font-mono-data text-[#FFD77A]">{successData.referenceId}</span>
                      </p>
                      <p className="text-xs text-[#AAB5C5]">
                        Thank you, {successData.summary.fullName}. Your {successData.summary.serviceRequired} inquiry from{' '}
                        {successData.summary.country} was saved on {new Date(successData.submittedAt).toLocaleString()}.
                        Vishal Patel will respond via email or WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-rose-400/40 bg-rose-950/40 p-4 text-sm text-rose-200"
                >
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-white">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#06132B] px-4 py-3 text-sm text-white placeholder:text-[#AAB5C5]/50 focus:border-[#E8B84A] focus:outline-none"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="businessName" className="block text-xs font-semibold text-white">
                      Business Name
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Optional company or brand name"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#06132B] px-4 py-3 text-sm text-white placeholder:text-[#AAB5C5]/50 focus:border-[#E8B84A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-white">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#06132B] px-4 py-3 text-sm text-white placeholder:text-[#AAB5C5]/50 focus:border-[#E8B84A] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="country" className="block text-xs font-semibold text-white">
                      Country *
                    </label>
                    <input
                      id="country"
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g., United States, UK, UAE, India"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#06132B] px-4 py-3 text-sm text-white placeholder:text-[#AAB5C5]/50 focus:border-[#E8B84A] focus:outline-none"
                    />
                    {fieldErrors.country && (
                      <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.country}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="serviceRequired" className="block text-xs font-semibold text-white">
                      Service Required *
                    </label>
                    <select
                      id="serviceRequired"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#06132B] px-4 py-3 text-sm text-white focus:border-[#E8B84A] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.serviceRequired && (
                      <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.serviceRequired}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="estimatedBudget" className="block text-xs font-semibold text-white">
                      Estimated Budget *
                    </label>
                    <select
                      id="estimatedBudget"
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#06132B] px-4 py-3 text-sm text-white focus:border-[#E8B84A] focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="projectDescription" className="block text-xs font-semibold text-white">
                    Project Description *
                  </label>
                  <textarea
                    id="projectDescription"
                    rows={5}
                    required
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Tell us about your business, key pages or features needed, and your desired launch timeframe..."
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#06132B] px-4 py-3 text-sm text-white placeholder:text-[#AAB5C5]/50 focus:border-[#E8B84A] focus:outline-none"
                  />
                  {fieldErrors.projectDescription && (
                    <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.projectDescription}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#E8B84A] px-6 py-3 text-sm font-semibold text-[#06132B] transition-colors hover:bg-[#FFD77A] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Submitting Inquiry...' : 'Submit Project Inquiry'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
