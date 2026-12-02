import { ArrowRight, Info } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/testimonials';
import type { AppRoute } from '../components/Navbar';

interface TestimonialsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  return (
    <div className="bg-[#06132B]">
      {/* Page Header */}
      <section className="border-b border-white/10 bg-[#0A1D3A]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
            Sample Testimonials – Illustrative Only
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance">
            Client Feedback Structure & Illustrative Examples.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AAB5C5]">
            Transparency comes first at DigiNest. The cards below are illustrative placeholder examples showing how genuine customer reviews will be presented as client engagements complete—never fabricated ratings or invented companies.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E8B84A]/35 bg-[#06132B] p-4 text-sm text-[#FFD77A] max-w-3xl">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Notice: These four entries are marked as <strong>Sample Testimonials – Illustrative Only</strong> and will be replaced with verified client feedback as delivered projects publish.
            </span>
          </div>
        </div>
      </section>

      {/* 4 Sample Testimonial Cards */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A1D3A] p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#AAB5C5]">
                    <span className="font-semibold text-[#FFD77A]">Sample Illustration</span>
                    <span>{item.projectType}</span>
                  </div>
                  <blockquote className="mt-5 text-base leading-relaxed text-white/95">
                    &ldquo;{item.feedback}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-5">
                  {/* Customer Photo Placeholder */}
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#E8B84A]/35 bg-[#06132B] font-display text-sm font-bold text-[#FFD77A]"
                    aria-label={`Photo placeholder for ${item.customerName}`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      {item.customerName}
                    </p>
                    <p className="text-xs text-[#AAB5C5]">
                      {item.role} · {item.businessName}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-white/10 bg-[#0A1D3A] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Partner With DigiNest on Your Next Launch
              </h2>
              <p className="mt-2 text-sm text-[#AAB5C5]">
                Work directly with Vishal Patel to bring clarity, speed, and modern design to your website.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E8B84A] px-6 py-3 text-sm font-semibold text-[#06132B] hover:bg-[#FFD77A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
