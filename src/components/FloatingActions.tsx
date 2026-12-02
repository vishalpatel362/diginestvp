import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { AGENCY_INFO } from '../data/agency';

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0A1D3A]/95 text-white shadow-lg backdrop-blur-sm transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#E8B84A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B84A] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4 text-[#FFD77A]" />
        </button>
      )}
      <a
        href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent('Hello DigiNest, I would like to discuss a website project.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with DigiNest"
        className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#E8B84A] px-3.5 text-sm font-semibold text-[#06132B] shadow-lg transition-colors duration-150 hover:bg-[#FFD77A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD77A] whitespace-nowrap"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
