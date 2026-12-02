import type { DetailedService } from '../data/services';

interface ServiceMockupProps {
  type: DetailedService['mockupType'];
}

export function ServiceMockup({ type }: ServiceMockupProps) {
  switch (type) {
    case 'design-system':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Typography & Color System</span>
            <span className="font-mono-data text-[#FFD77A]">WCAG AA</span>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-md bg-[#06132B] border border-white/20" />
              <div className="h-8 w-8 rounded-md bg-[#0A1D3A] border border-white/20" />
              <div className="h-8 w-8 rounded-md bg-[#E8B84A]" />
              <div className="h-8 w-8 rounded-md bg-[#FFD77A]" />
              <span className="ml-auto font-mono-data text-xs text-[#AAB5C5]">60 · 30 · 10</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0A1D3A] p-3">
              <p className="font-display text-base font-bold text-white">Display Heading Hierarchy</p>
              <p className="mt-1 text-xs text-[#AAB5C5]">Balanced measure with crisp contrast and breathing room.</p>
            </div>
          </div>
        </div>
      );
    case 'business-architecture':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Full-Stack Architecture</span>
            <span className="font-mono-data text-[#FFD77A]">React · Node</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5 text-center text-xs">
            <div className="rounded-lg border border-white/10 bg-[#0A1D3A] p-3">
              <p className="font-semibold text-white">Semantic UI</p>
              <p className="mt-1 text-[11px] text-[#AAB5C5]">SEO Ready</p>
            </div>
            <div className="rounded-lg border border-[#E8B84A]/40 bg-[#0A1D3A] p-3">
              <p className="font-semibold text-[#FFD77A]">API Layer</p>
              <p className="mt-1 text-[11px] text-[#AAB5C5]">Validated</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0A1D3A] p-3">
              <p className="font-semibold text-white">Data Store</p>
              <p className="mt-1 text-[11px] text-[#AAB5C5]">Persistent</p>
            </div>
          </div>
        </div>
      );
    case 'ecommerce-store':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Storefront Checkout Flow</span>
            <span className="font-mono-data text-[#FFD77A]">Cart Ready</span>
          </div>
          <div className="mt-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0A1D3A] px-3 py-2.5">
              <span className="text-white font-medium">Filterable Catalog & Variant Picker</span>
              <span className="text-[#FFD77A]">Step 1</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0A1D3A] px-3 py-2.5">
              <span className="text-white font-medium">Slide-Out Bag & Express Checkout</span>
              <span className="text-[#FFD77A]">Step 2</span>
            </div>
          </div>
        </div>
      );
    case 'landing-funnel':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Conversion Sequence</span>
            <span className="font-mono-data text-[#FFD77A]">Focused CTA</span>
          </div>
          <div className="mt-4 space-y-2 text-xs">
            <div className="rounded bg-[#0A1D3A] px-3 py-2 text-white">01. Clear Headline & Offer</div>
            <div className="rounded bg-[#0A1D3A] px-3 py-2 text-[#AAB5C5]">02. Capabilities & Proof</div>
            <div className="rounded bg-[#E8B84A]/20 border border-[#E8B84A]/40 px-3 py-2 text-[#FFD77A] font-medium">
              03. Direct Inquiry Capture
            </div>
          </div>
        </div>
      );
    case 'ai-workflow':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Intelligent Assistant Flow</span>
            <span className="font-mono-data text-[#FFD77A]">Server-Side</span>
          </div>
          <div className="mt-4 space-y-2.5 text-xs">
            <div className="rounded-lg border border-white/10 bg-[#0A1D3A] p-3 text-[#AAB5C5]">
              Visitor Question → Grounded Business Context → Structured Recommendation & Handoff
            </div>
          </div>
        </div>
      );
    case 'redesign-comparison':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Modernization Blueprint</span>
            <span className="font-mono-data text-[#FFD77A]">Before → After</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-[#AAB5C5]">
              <p className="font-semibold text-white/70">Legacy Site</p>
              <p className="mt-1">Cluttered menus, slow mobile layout, unclear CTAs.</p>
            </div>
            <div className="rounded-lg border border-[#E8B84A]/40 bg-[#0A1D3A] p-3">
              <p className="font-semibold text-[#FFD77A]">DigiNest Redesign</p>
              <p className="mt-1 text-white">Clean hierarchy, fast mobile UX, clear conversion.</p>
            </div>
          </div>
        </div>
      );
    case 'responsive-grid':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Multi-Viewport Layout</span>
            <span className="font-mono-data text-[#FFD77A]">375px · 1440px</span>
          </div>
          <div className="mt-4 flex items-end gap-3">
            <div className="h-16 flex-1 rounded-md border border-white/15 bg-[#0A1D3A] p-2 text-[11px] text-[#AAB5C5]">
              Desktop 12-Col
            </div>
            <div className="h-16 w-20 rounded-md border border-white/15 bg-[#0A1D3A] p-2 text-[11px] text-[#AAB5C5]">
              Tablet
            </div>
            <div className="h-16 w-12 rounded-md border border-[#E8B84A]/50 bg-[#0A1D3A] p-1.5 text-[10px] text-[#FFD77A]">
              Mobile
            </div>
          </div>
        </div>
      );
    case 'maintenance-ops':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Ongoing Stewardship</span>
            <span className="font-mono-data text-[#FFD77A]">Care Plan</span>
          </div>
          <div className="mt-4 space-y-2 text-xs text-[#AAB5C5]">
            <div className="flex justify-between rounded bg-[#0A1D3A] px-3 py-2">
              <span>Security & Dependency Checks</span>
              <span className="text-white">Scheduled</span>
            </div>
            <div className="flex justify-between rounded bg-[#0A1D3A] px-3 py-2">
              <span>Content & Section Updates</span>
              <span className="text-[#FFD77A]">On Request</span>
            </div>
          </div>
        </div>
      );
    case 'ugc-videos':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>Short-Form UGC Production</span>
            <span className="font-mono-data text-[#FFD77A]">9:16 · 1:1</span>
          </div>
          <div className="mt-4 space-y-2 text-xs">
            <div className="flex justify-between rounded bg-[#0A1D3A] px-3 py-2 text-white">
              <span>01. Opening Hook & Story</span>
              <span className="text-[#FFD77A]">0:00 – 0:03</span>
            </div>
            <div className="flex justify-between rounded bg-[#0A1D3A] px-3 py-2 text-[#AAB5C5]">
              <span>02. Product Walkthrough & CTA</span>
              <span className="text-white">0:03 – 0:30</span>
            </div>
          </div>
        </div>
      );
    case 'thumbnail-design':
      return (
        <div className="rounded-xl border border-white/10 bg-[#06132B] p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#AAB5C5]">
            <span>YouTube CTR Composition</span>
            <span className="font-mono-data text-[#FFD77A]">1280 × 720</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-[#E8B84A]/40 bg-[#0A1D3A] p-3">
              <p className="font-semibold text-[#FFD77A]">Focal Subject</p>
              <p className="mt-1 text-[#AAB5C5]">Sharp contrast & depth separation</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0A1D3A] p-3">
              <p className="font-semibold text-white">Feed Typography</p>
              <p className="mt-1 text-[#AAB5C5]">3–4 high-impact words</p>
            </div>
          </div>
        </div>
      );
  }
}
