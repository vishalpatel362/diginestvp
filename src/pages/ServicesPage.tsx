import { ArrowRight, Check } from 'lucide-react';
import { DETAILED_SERVICES } from '../data/services';
import { ServiceMockup } from '../components/ServiceMockup';
import type { AppRoute } from '../components/Navbar';

interface ServicesPageProps {
  onNavigate: (route: AppRoute, preselectedService?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-[#06132B]">
      {/* Page Header */}
      <section className="border-b border-white/10 bg-[#0A1D3A]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
                Our Services
              </p>
              <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance">
                Website Design, Custom Engineering & AI Solutions for Growing Businesses.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AAB5C5]">
                Every service is tailored to your business model, customer journey, and international market goals—combining visual polish with dependable engineering and creative digital media.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#E8B84A]/30 bg-[#06132B] shadow-xl">
                <img
                  src="/assets/aistudio/Post1_Services_e3962979.png"
                  alt="DigiNest Services overview graphic"
                  referrerPolicy="no-referrer"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services List */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {DETAILED_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="rounded-xl border border-white/10 bg-[#0A1D3A] p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Details */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="font-mono-data text-xs font-semibold text-[#E8B84A]">
                      {service.number}. Service Capability
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#AAB5C5]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#FFD77A]">
                        What It Offers
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#AAB5C5]">
                        {service.whatItOffers}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#FFD77A]">
                        Who Needs It
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#AAB5C5]">
                        {service.whoNeedsIt}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-white">
                        Key Features
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.keyFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-[#AAB5C5]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B84A]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display text-sm font-semibold text-white">
                        Business Benefits
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {service.businessBenefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#AAB5C5]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD77A]" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right Mockup & CTA */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                  <ServiceMockup type={service.mockupType} />

                  <div className="rounded-xl border border-white/10 bg-[#06132B] p-6">
                    <p className="text-sm font-medium text-white">
                      Ready to scope {service.title.toLowerCase()} for your company?
                    </p>
                    <p className="mt-1 text-xs text-[#AAB5C5]">
                      Direct consultation with founder Vishal Patel.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact', service.ctaServiceValue)}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#E8B84A] px-5 py-2.5 text-sm font-semibold text-[#06132B] hover:bg-[#FFD77A] transition-colors cursor-pointer"
                    >
                      <span>Start {service.title} Project</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
