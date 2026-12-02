import { Mail, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_INFO } from '../data/agency';
import { BrandMark } from './BrandMark';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (route: AppRoute) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-white/10 bg-[#040E21] text-[#AAB5C5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <a href="/" onClick={go('/')} className="inline-block">
              <BrandMark />
            </a>
            <p className="text-sm font-medium text-white">
              {AGENCY_INFO.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#AAB5C5]">
              {AGENCY_INFO.positioning} Serving businesses across the US, UK, Canada, Australia, UAE, and India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="/" onClick={go('/')} className="hover:text-[#FFD77A] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={go('/about')} className="hover:text-[#FFD77A] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/services" onClick={go('/services')} className="hover:text-[#FFD77A] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/portfolio" onClick={go('/portfolio')} className="hover:text-[#FFD77A] transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="/testimonials" onClick={go('/testimonials')} className="hover:text-[#FFD77A] transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="/contact" onClick={go('/contact')} className="hover:text-[#FFD77A] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="/services" onClick={go('/services')} className="hover:text-[#FFD77A] transition-colors">
                  Website Design
                </a>
              </li>
              <li>
                <a href="/services" onClick={go('/services')} className="hover:text-[#FFD77A] transition-colors">
                  Development
                </a>
              </li>
              <li>
                <a href="/services" onClick={go('/services')} className="hover:text-[#FFD77A] transition-colors">
                  AI Solutions
                </a>
              </li>
              <li>
                <a href="/services" onClick={go('/services')} className="hover:text-[#FFD77A] transition-colors">
                  E-commerce
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Direct Channels */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Contact</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p className="font-medium text-white">{AGENCY_INFO.founder}</p>
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="flex items-center gap-2 hover:text-[#FFD77A] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#E8B84A] shrink-0" />
                <span>{AGENCY_INFO.email}</span>
              </a>
              <a
                href={AGENCY_INFO.phoneHref}
                className="flex items-center gap-2 hover:text-[#FFD77A] transition-colors font-mono-data"
              >
                <Phone className="h-4 w-4 text-[#E8B84A] shrink-0" />
                <span>{AGENCY_INFO.phoneDisplay}</span>
              </a>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={AGENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8B84A]/35 bg-[#0A1D3A] px-3 py-1.5 text-xs font-semibold text-[#FFD77A] hover:border-[#E8B84A] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href="/contact"
                  onClick={go('/contact')}
                  className="inline-flex items-center rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:border-white/35 transition-colors"
                >
                  Project Inquiry
                </a>
              </div>
              <p className="pt-1 text-xs text-[#AAB5C5]/75">
                Instagram · LinkedIn · Facebook profiles shared upon request.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#AAB5C5] sm:flex-row sm:items-center">
          <p>© 2026 DigiNest. All Rights Reserved.</p>
          <p>{AGENCY_INFO.credibilityStatement}</p>
        </div>
      </div>
    </footer>
  );
}
