import { useState } from 'react';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {!logoError ? (
        <img
          src="/assets/aistudio/NewLgoo_40297eb4.png"
          alt="DigiNest logo"
          referrerPolicy="no-referrer"
          onError={() => setLogoError(true)}
          className="h-8 w-8 rounded-full border border-[#E8B84A]/50 object-cover shrink-0"
        />
      ) : (
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E8B84A] bg-[#0A1D3A] font-display text-xs font-bold text-[#FFD77A] shrink-0">
          DN
        </span>
      )}
      <span className="font-display text-lg font-bold tracking-tight text-white">
        Digi<span className="text-[#E8B84A]">Nest</span>
      </span>
    </span>
  );
}
