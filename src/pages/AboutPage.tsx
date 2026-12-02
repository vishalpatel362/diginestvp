import { useState } from 'react';
import { ArrowRight, Globe, Mail, Phone } from 'lucide-react';
import { AGENCY_INFO } from '../data/agency';
import type { AppRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div className="bg-[#06132B]">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#0A1D3A]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
            About DigiNest
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance">
            Building Better Digital Experiences for a Growing World.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AAB5C5]">
            {AGENCY_INFO.officialDescription}
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-white/10 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">Our Vision</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">
              Meaningful Digital Presence Worldwide
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#AAB5C5]">
              {AGENCY_INFO.vision}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">Our Mission</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-white">
              User-Focused & Innovative Delivery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#AAB5C5]">
              {AGENCY_INFO.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 rounded-xl border border-white/10 bg-[#0A1D3A] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#06132B]">
                {!portraitFailed ? (
                  <img
                    src="/src/assets/images/founder_vishal_portrait_1795854136742.jpg"
                    alt="Portrait placeholder for Vishal Patel, Founder & Web Developer at DigiNest"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="aspect-[3/4] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-[#06132B] p-8 text-center">
                    <span className="font-display text-4xl font-bold text-[#FFD77A]">VP</span>
                    <span className="mt-2 text-sm text-[#AAB5C5]">Vishal Patel — Founder</span>
                  </div>
                )}
                <div className="border-t border-white/10 bg-[#06132B] px-4 py-2.5 text-xs text-[#AAB5C5]">
                  Founder Portrait Placeholder — {AGENCY_INFO.founder}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
                  Meet the Founder
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white">
                  {AGENCY_INFO.founder}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#FFD77A]">
                  {AGENCY_INFO.founderRole}
                </p>
              </div>

              <p className="text-base leading-relaxed text-[#AAB5C5]">
                {AGENCY_INFO.founderDescription}
              </p>

              <p className="text-sm leading-relaxed text-[#AAB5C5]">
                Every client engagement is led with direct technical accountability—combining clear business strategy, responsive user interface craft, and emerging AI capabilities to build websites that genuinely serve customers.
              </p>

              <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 text-sm">
                <a
                  href={`mailto:${AGENCY_INFO.email}`}
                  className="flex items-center gap-2.5 text-white hover:text-[#FFD77A] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#E8B84A]" />
                  <span>{AGENCY_INFO.email}</span>
                </a>
                <a
                  href={AGENCY_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-white hover:text-[#FFD77A] transition-colors font-mono-data"
                >
                  <Phone className="h-4 w-4 text-[#E8B84A]" />
                  <span>{AGENCY_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E8B84A] px-6 py-3 text-sm font-semibold text-[#06132B] hover:bg-[#FFD77A] transition-colors cursor-pointer"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Markets & Target Businesses */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-8">
            <div className="flex items-center gap-2.5 text-[#FFD77A]">
              <Globe className="h-5 w-5" />
              <h2 className="font-display text-xl font-bold text-white">International Markets</h2>
            </div>
            <p className="mt-3 text-sm text-[#AAB5C5]">
              DigiNest collaborates remotely with businesses across key global regions:
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white">
              {AGENCY_INFO.markets.map((market) => (
                <div
                  key={market}
                  className="rounded-lg border border-white/10 bg-[#06132B] px-4 py-2.5"
                >
                  {market}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-8">
            <h2 className="font-display text-xl font-bold text-white">Businesses We Serve</h2>
            <p className="mt-3 text-sm text-[#AAB5C5]">
              Tailored web architecture designed for modern commercial sectors:
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-[#AAB5C5] sm:grid-cols-2">
              {AGENCY_INFO.targetCustomers.map((segment) => (
                <li key={segment} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E8B84A] shrink-0" />
                  <span>{segment}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
