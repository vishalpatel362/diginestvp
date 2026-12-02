import { useState } from 'react';
import { Calendar, Check, Clock, MapPin, ShoppingBag, Sparkles, UserCheck } from 'lucide-react';
import type { DemoProject } from '../data/portfolio';

interface DemoSitePreviewProps {
  project: DemoProject;
  onRequestSimilar: () => void;
}

export function DemoSitePreview({ project, onRequestSimilar }: DemoSitePreviewProps) {
  if (project.slug === 'luxestay') return <LuxeStaySite project={project} onRequestSimilar={onRequestSimilar} />;
  if (project.slug === 'urbancart') return <UrbanCartSite project={project} onRequestSimilar={onRequestSimilar} />;
  if (project.slug === 'medicare-plus') return <MediCareSite project={project} onRequestSimilar={onRequestSimilar} />;
  if (project.slug === 'estatepro') return <EstateProSite project={project} onRequestSimilar={onRequestSimilar} />;
  if (project.slug === 'foodfusion') return <FoodFusionSite project={project} onRequestSimilar={onRequestSimilar} />;
  if (project.slug === 'fitlife-studio') return <FitLifeSite project={project} onRequestSimilar={onRequestSimilar} />;
  if (project.slug === 'novatech-solutions') return <NovaTechSite project={project} onRequestSimilar={onRequestSimilar} />;
  return <BloomBeautySite project={project} onRequestSimilar={onRequestSimilar} />;
}

/* 1. LUXESTAY — Luxury Hospitality & Booking Website */
function LuxeStaySite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const suites = [
    { name: 'Horizon Pool Suite', size: '95 m² · Sea View', rate: 520, perk: 'Private plunge deck & breakfast' },
    { name: 'Ocean Cliff Villa', size: '140 m² · Cliffside', rate: 680, perk: 'Infinity edge terrace & butler' },
    { name: 'Royal Sanctuary', size: '220 m² · 2 Bedroom', rate: 940, perk: 'Private dining pavilion & spa' },
  ];
  const [selectedSuite, setSelectedSuite] = useState(suites[1]);
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState('2 Adults');
  const [reserved, setReserved] = useState(false);

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <span className="font-display text-base font-bold tracking-widest" style={{ color: project.palette.accent }}>
          LUXESTAY
        </span>
        <nav className="flex gap-5 text-xs opacity-80">
          <span>Suites</span>
          <span>Coastal Dining</span>
          <span>Wellness</span>
          <span>Concierge</span>
        </nav>
        <span className="text-xs font-medium" style={{ color: project.palette.accent }}>Amalfi · Kyoto · Maldives</span>
      </header>

      {/* Full-bleed Hero */}
      <div className="relative h-64 sm:h-72 overflow-hidden">
        <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16120E] via-[#16120E]/50 to-transparent" />
        <div className="absolute inset-x-6 bottom-6 max-w-xl">
          <p className="text-[11px] uppercase tracking-widest" style={{ color: project.palette.accent }}>Five-Star Coastal Collection</p>
          <h3 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">{project.heroTitle}</h3>
          <p className="mt-1.5 text-xs sm:text-sm opacity-85">Direct reservations with complimentary airport transfers and private coastal dining.</p>
        </div>
      </div>

      {/* Interactive Suites & Booking Bar */}
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: project.palette.accent }}>Select Your Suite</p>
          {suites.map((suite) => {
            const active = selectedSuite.name === suite.name;
            return (
              <button
                key={suite.name}
                type="button"
                onClick={() => {
                  setSelectedSuite(suite);
                  setReserved(false);
                }}
                style={{ backgroundColor: project.palette.surface }}
                className={`flex w-full items-center justify-between rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                  active ? 'border-[#D4AF37]' : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <p className="font-display text-sm font-bold">{suite.name}</p>
                  <p className="mt-0.5 text-xs opacity-75">{suite.size} · {suite.perk}</p>
                </div>
                <span className="font-mono-data text-sm font-bold" style={{ color: project.palette.accent }}>
                  ${suite.rate}/nt
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ backgroundColor: project.palette.surface }} className="lg:col-span-5 rounded-xl border border-white/10 p-5 space-y-4">
          <p className="font-display text-base font-bold">Reservation Summary</p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-white/10 p-3">
              <span className="opacity-65 block">Nights</span>
              <div className="mt-1.5 flex items-center justify-between">
                <button type="button" onClick={() => setNights((n) => Math.max(1, n - 1))} className="h-6 w-6 rounded border border-white/20 cursor-pointer">-</button>
                <span className="font-mono-data font-bold">{nights}</span>
                <button type="button" onClick={() => setNights((n) => Math.min(14, n + 1))} className="h-6 w-6 rounded border border-white/20 cursor-pointer">+</button>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 p-3">
              <span className="opacity-65 block">Guests</span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                aria-label="Guests"
                className="mt-1.5 w-full bg-transparent font-semibold focus:outline-none"
              >
                <option className="bg-[#16120E]">2 Adults</option>
                <option className="bg-[#16120E]">2 Adults, 1 Child</option>
                <option className="bg-[#16120E]">4 Adults</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm">
            <span>{selectedSuite.name} ({nights} nights)</span>
            <span className="font-mono-data font-bold" style={{ color: project.palette.accent }}>
              ${(selectedSuite.rate * nights).toLocaleString()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setReserved(true)}
            style={{ backgroundColor: project.palette.accent, color: project.palette.bg }}
            className="w-full rounded-lg py-2.5 text-xs font-bold cursor-pointer"
          >
            {reserved ? `Concept Booking Previewed — ${selectedSuite.name}` : 'Complete Demo Reservation'}
          </button>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-xs opacity-75">
        <span>LuxeStay Coastal Resorts · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="underline hover:opacity-100 cursor-pointer">
          Build a hospitality site like this with DigiNest
        </button>
      </footer>
    </div>
  );
}

/* 2. URBANCART — Editorial Fashion E-commerce Storefront */
function UrbanCartSite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const catalog = [
    { id: 1, name: 'Camel Double-Faced Wool Overcoat', category: 'Outerwear', price: 420, size: 'M' },
    { id: 2, name: 'Structured Milano Calfskin Tote', category: 'Leather', price: 295, size: 'One Size' },
    { id: 3, name: 'Tailored Charcoal Trench', category: 'Outerwear', price: 510, size: 'L' },
    { id: 4, name: 'Brushed Brass Buckle Belt', category: 'Leather', price: 145, size: '85cm' },
  ];
  const [cat, setCat] = useState<'All' | 'Outerwear' | 'Leather'>('All');
  const [bag, setBag] = useState<{ name: string; price: number }[]>([]);

  const visibleItems = catalog.filter((item) => cat === 'All' || item.category === cat);
  const subtotal = bag.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 bg-white px-6 py-4">
        <span className="font-display text-base font-extrabold tracking-tight">URBANCART</span>
        <nav className="flex gap-5 text-xs font-medium text-neutral-600">
          <span>New Season</span>
          <span>Outerwear</span>
          <span>Leather Goods</span>
          <span>Atelier</span>
        </nav>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
          <ShoppingBag className="h-4 w-4" style={{ color: project.palette.accent }} />
          <span className="font-mono-data">Bag ({bag.length}) · ${subtotal}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-5 overflow-hidden rounded-xl border border-black/10 bg-white">
          <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="aspect-[4/3] w-full object-cover" />
          <div className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: project.palette.accent }}>Autumn / Winter Capsule</p>
            <h3 className="mt-1 font-display text-xl font-bold">{project.heroTitle}</h3>
            <p className="mt-1 text-xs text-neutral-600">Italian wool tailoring paired with vegetable-tanned leather accessories.</p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-base font-bold">Curated Collection</h4>
            <div className="flex gap-1.5">
              {(['All', 'Outerwear', 'Leather'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCat(tab)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    cat === tab ? 'bg-[#111111] text-white' : 'border border-black/15 bg-white text-[#111111]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {visibleItems.map((item) => (
              <div key={item.id} className="flex flex-col justify-between rounded-lg border border-black/10 bg-white p-4">
                <div>
                  <p className="text-[11px] text-neutral-500">{item.category} · Size {item.size}</p>
                  <p className="mt-1 font-display text-sm font-bold">{item.name}</p>
                </div>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-black/5">
                  <span className="font-mono-data text-sm font-bold">${item.price}</span>
                  <button
                    type="button"
                    onClick={() => setBag((prev) => [...prev, { name: item.name, price: item.price }])}
                    style={{ backgroundColor: project.palette.accent }}
                    className="rounded-md px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>

          {bag.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-black/15 bg-white p-4 text-xs">
              <span>
                <strong>{bag.length}</strong> item(s) in demo bag — Total{' '}
                <strong className="font-mono-data">${subtotal}</strong>
              </span>
              <button
                type="button"
                onClick={() => setBag([])}
                className="text-neutral-600 underline cursor-pointer"
              >
                Clear Bag
              </button>
            </div>
          )}
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-white px-6 py-4 text-xs text-neutral-600">
        <span>UrbanCart Fashion Storefront · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="font-semibold text-[#111111] underline cursor-pointer">
          Build an e-commerce store like this with DigiNest
        </button>
      </footer>
    </div>
  );
}

/* 3. MEDICARE PLUS — Healthcare Clinic & Appointment Portal */
function MediCareSite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const doctors = [
    { dept: 'Cardiology', doctor: 'Dr. Maya Lin, MD', mode: 'In-Clinic & Video' },
    { dept: 'Dermatology', doctor: 'Dr. Hannah Patel, MD', mode: 'In-Clinic' },
    { dept: 'General Medicine', doctor: 'Dr. Daniel Brooks, MD', mode: 'Same-Day Telehealth' },
  ];
  const slots = ['09:15 AM', '10:30 AM', '01:45 PM', '04:00 PM'];
  const [selectedDoc, setSelectedDoc] = useState(doctors[0]);
  const [selectedSlot, setSelectedSlot] = useState(slots[1]);
  const [booked, setBooked] = useState(false);

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0D9488] text-xs font-bold text-white">M+</span>
          <span className="font-display text-base font-bold">MediCare Plus</span>
        </div>
        <nav className="flex gap-5 text-xs font-medium text-slate-600">
          <span>Departments</span>
          <span>Specialists</span>
          <span>Telehealth</span>
        </nav>
        <span className="text-xs font-semibold text-[#0D9488]">Mon–Sat · 8:00 AM – 7:00 PM</span>
      </header>

      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-6 space-y-4">
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="aspect-[16/9] w-full object-cover" />
          </div>
          <h3 className="font-display text-2xl font-bold">{project.heroTitle}</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Evidence-based family and specialist care with transparent scheduling and zero waiting-room guesswork.
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <UserCheck className="h-4 w-4 text-[#0D9488]" />
              <p className="mt-1.5 font-semibold">Board-Certified Team</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <Calendar className="h-4 w-4 text-[#0D9488]" />
              <p className="mt-1.5 font-semibold">Direct Online Booking</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <p className="font-display text-base font-bold">Schedule a Consultation</p>
          <div className="space-y-2">
            {doctors.map((doc) => (
              <button
                key={doc.dept}
                type="button"
                onClick={() => {
                  setSelectedDoc(doc);
                  setBooked(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-xs cursor-pointer ${
                  selectedDoc.dept === doc.dept ? 'border-[#0D9488] bg-teal-50' : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <p className="font-bold text-slate-900">{doc.dept}</p>
                  <p className="text-slate-600">{doc.doctor}</p>
                </div>
                <span className="font-medium text-[#0D9488]">{doc.mode}</span>
              </button>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-600">Choose Available Time</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setBooked(false);
                  }}
                  className={`rounded-lg border py-2 font-mono-data text-xs cursor-pointer ${
                    selectedSlot === slot ? 'border-[#0D9488] bg-[#0D9488] text-white font-semibold' : 'border-slate-200 text-slate-700'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBooked(true)}
            className="w-full rounded-lg bg-[#0F172A] py-2.5 text-xs font-semibold text-white cursor-pointer"
          >
            {booked
              ? `Demo Appointment Confirmed: ${selectedDoc.dept} (${selectedSlot})`
              : `Reserve ${selectedSlot} with ${selectedDoc.doctor}`}
          </button>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-4 text-xs text-slate-600">
        <span>MediCare Plus Medical Portal · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="font-semibold text-[#0D9488] underline cursor-pointer">
          Build a healthcare site like this with DigiNest
        </button>
      </footer>
    </div>
  );
}

/* 4. ESTATEPRO — Luxury Real Estate Brokerage */
function EstateProSite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const properties = [
    { id: 1, title: 'Cantilever Limestone Villa', type: 'Villa', location: 'Scottsdale Ridge', specs: '6,400 sq ft · 5 Bed · 6 Bath', price: '$3,450,000' },
    { id: 2, title: 'Skyline Glass Penthouse', type: 'Penthouse', location: 'Downtown Financial District', specs: '4,100 sq ft · 4 Bed · 4.5 Bath', price: '$2,890,000' },
    { id: 3, title: 'Courtyard Horizon Residence', type: 'Villa', location: 'Westside Hills', specs: '5,200 sq ft · 4 Bed · Pool', price: '$2,640,000' },
  ];
  const [filter, setFilter] = useState<'All' | 'Villa' | 'Penthouse'>('All');
  const [tourRequested, setTourRequested] = useState<string | null>(null);

  const visible = properties.filter((p) => filter === 'All' || p.type === filter);

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <span className="font-display text-base font-bold tracking-wider">ESTATEPRO</span>
        <div className="flex gap-2">
          {(['All', 'Villa', 'Penthouse'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                filter === f ? 'bg-[#D97706] text-white' : 'bg-white/5 text-neutral-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <div className="relative h-60 overflow-hidden">
        <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-[#18181B]/40 to-transparent" />
        <div className="absolute inset-x-6 bottom-5">
          <p className="text-[11px] uppercase tracking-wider text-[#F59E0B]">Private Architectural Portfolio</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{project.heroTitle}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
        {visible.map((prop) => (
          <div key={prop.id} style={{ backgroundColor: project.palette.surface }} className="flex flex-col justify-between rounded-xl border border-white/10 p-5">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>{prop.location}</span>
              </div>
              <h4 className="mt-2 font-display text-base font-bold">{prop.title}</h4>
              <p className="mt-1 font-mono-data text-xs text-neutral-400">{prop.specs}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="font-mono-data text-sm font-bold text-[#F59E0B]">{prop.price}</span>
              <button
                type="button"
                onClick={() => setTourRequested(prop.title)}
                className="rounded bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-[#D97706] transition-colors cursor-pointer"
              >
                {tourRequested === prop.title ? 'Tour Previewed' : 'Book Viewing'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-xs text-neutral-400">
        <span>EstatePro Architectural Advisory · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="text-[#F59E0B] underline cursor-pointer">
          Build a real estate site like this with DigiNest
        </button>
      </footer>
    </div>
  );
}

/* 5. FOODFUSION — Contemporary Restaurant & Table Booking */
function FoodFusionSite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const [menuTab, setMenuTab] = useState<'Tasting' | 'A La Carte' | 'Pairings'>('Tasting');
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [party, setParty] = useState('2 Guests');
  const [reserved, setReserved] = useState(false);

  const courses: Record<'Tasting' | 'A La Carte' | 'Pairings', { dish: string; note: string; price: string }[]> = {
    Tasting: [
      { dish: 'Pan-Seared Duck Breast & Blackberry Reduction', note: 'Charred leek, roasted chanterelle', price: '$42' },
      { dish: 'Hokkaido Scallop Crudo', note: 'Yuzu kosho, crispy shallot', price: '$29' },
      { dish: 'Smoked Dark Chocolate Tart', note: 'Cardamom cream, sea salt', price: '$18' },
    ],
    'A La Carte': [
      { dish: 'Wood-Fired Sea Bass', note: 'Saffron fennel broth, fingerling potato', price: '$38' },
      { dish: 'Miso-Glazed Heirloom Aubergine', note: 'Toasted sesame, herb oil (Vegan)', price: '$26' },
      { dish: 'Dry-Aged Ribeye for Two', note: 'Bone marrow jus, blistered greens', price: '$96' },
    ],
    Pairings: [
      { dish: 'Sommelier Reserve Flight (4 Pours)', note: 'Old-world & boutique coastal vintages', price: '$65' },
      { dish: 'Botanical Zero-Proof Pairing', note: 'Smoked rosemary, hibiscus & verjus', price: '$34' },
    ],
  };

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <span className="font-display text-base font-bold tracking-wide text-[#EAB308]">FOODFUSION</span>
        <div className="flex gap-1.5">
          {(['Tasting', 'A La Carte', 'Pairings'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMenuTab(tab)}
              className={`rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                menuTab === tab ? 'bg-[#EAB308] text-[#141210]' : 'bg-white/5 text-neutral-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-5 space-y-4">
          <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="aspect-[4/3] w-full rounded-xl object-cover" />
          <h3 className="font-display text-xl font-bold">{project.heroTitle}</h3>
          <p className="text-xs text-neutral-300">Open Tuesday–Sunday · 5:30 PM to 11:00 PM</p>
        </div>

        <div className="md:col-span-7 space-y-5">
          <div className="space-y-3">
            {courses[menuTab].map((c) => (
              <div key={c.dish} className="flex items-start justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="font-display text-sm font-bold">{c.dish}</p>
                  <p className="mt-0.5 text-xs text-neutral-400">{c.note}</p>
                </div>
                <span className="font-mono-data text-sm font-bold text-[#EAB308]">{c.price}</span>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: project.palette.surface }} className="rounded-xl border border-white/10 p-4 space-y-3">
            <p className="text-xs font-semibold text-[#EAB308]">Table Reservation</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={party}
                onChange={(e) => {
                  setParty(e.target.value);
                  setReserved(false);
                }}
                aria-label="Party size"
                className="rounded-lg border border-white/15 bg-[#141210] px-3 py-2 text-xs"
              >
                <option>2 Guests</option>
                <option>4 Guests</option>
                <option>6 Guests</option>
              </select>
              {['6:30 PM', '7:30 PM', '8:45 PM'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTimeSlot(t);
                    setReserved(false);
                  }}
                  className={`rounded-lg border px-3 py-2 font-mono-data text-xs cursor-pointer ${
                    timeSlot === t ? 'border-[#EAB308] bg-[#EAB308]/20 text-[#EAB308]' : 'border-white/15 text-neutral-300'
                  }`}
                >
                  {t}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setReserved(true)}
                className="ml-auto rounded-lg bg-[#EAB308] px-4 py-2 text-xs font-bold text-[#141210] cursor-pointer"
              >
                {reserved ? `Confirmed (${party}, ${timeSlot})` : 'Reserve Table'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-xs text-neutral-400">
        <span>FoodFusion Contemporary Dining · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="text-[#EAB308] underline cursor-pointer">
          Build a restaurant site like this with DigiNest
        </button>
      </footer>
    </div>
  );
}

/* 6. FITLIFE STUDIO — Athletic Club & Timetable */
function FitLifeSite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const [day, setDay] = useState<'Mon' | 'Wed' | 'Fri'>('Mon');
  const [bookedClass, setBookedClass] = useState<string | null>(null);

  const schedule: Record<'Mon' | 'Wed' | 'Fri', { time: string; name: string; coach: string; duration: string }[]> = {
    Mon: [
      { time: '06:30 AM', name: 'Metabolic Conditioning', coach: 'Coach Arjun', duration: '45 min' },
      { time: '06:00 PM', name: 'Olympic Barbell Strength', coach: 'Coach Maya', duration: '60 min' },
    ],
    Wed: [
      { time: '07:00 AM', name: 'Kettlebell Power Flow', coach: 'Coach Maya', duration: '50 min' },
      { time: '07:00 PM', name: 'Athletic Mobility Lab', coach: 'Coach Liam', duration: '45 min' },
    ],
    Fri: [
      { time: '06:30 AM', name: 'Hybrid Endurance Circuit', coach: 'Coach Arjun', duration: '45 min' },
      { time: '05:30 PM', name: 'Upper Body Hypertrophy', coach: 'Coach Liam', duration: '60 min' },
    ],
  };

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <span className="font-display text-base font-extrabold">
          FITLIFE <span className="text-[#84CC16]">STUDIO</span>
        </span>
        <div className="flex gap-1.5">
          {(['Mon', 'Wed', 'Fri'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDay(d)}
              className={`rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                day === d ? 'bg-[#84CC16] text-[#0F172A]' : 'bg-white/5 text-slate-300'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </header>

      <div className="relative h-56 overflow-hidden">
        <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/45 to-transparent" />
        <div className="absolute inset-x-6 bottom-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#84CC16]">Strength · Conditioning · Recovery</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{project.heroTitle}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-7 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#84CC16]">{day} Class Timetable</p>
          {schedule[day].map((cls) => (
            <div key={cls.name} style={{ backgroundColor: project.palette.surface }} className="flex items-center justify-between rounded-xl border border-white/10 p-4">
              <div>
                <p className="font-display text-sm font-bold">{cls.name}</p>
                <p className="mt-0.5 text-xs text-slate-400">{cls.coach} · <Clock className="inline h-3 w-3" /> {cls.duration}</p>
              </div>
              <button
                type="button"
                onClick={() => setBookedClass(cls.name)}
                className="rounded-lg bg-[#84CC16] px-3.5 py-2 text-xs font-bold text-[#0F172A] cursor-pointer"
              >
                {bookedClass === cls.name ? 'Spot Saved' : cls.time}
              </button>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: project.palette.surface }} className="md:col-span-5 rounded-xl border border-white/10 p-5 space-y-3">
          <p className="font-display text-base font-bold">Unlimited Studio Pass</p>
          <p className="font-mono-data text-2xl font-bold text-[#84CC16]">$149 <span className="text-xs font-normal text-slate-400">/ month</span></p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#84CC16]" /> Unlimited strength & conditioning classes</li>
            <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#84CC16]" /> Quarterly 1-on-1 movement assessment</li>
            <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#84CC16]" /> Open gym recovery lounge access</li>
          </ul>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-xs text-slate-400">
        <span>FitLife Athletic Club · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="text-[#84CC16] underline cursor-pointer">
          Build a fitness website like this with DigiNest
        </button>
      </footer>
    </div>
  );
}

/* 7. NOVATECH SOLUTIONS — Enterprise Technology & AI Consultancy */
function NovaTechSite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const [layer, setLayer] = useState<'Cloud Infrastructure' | 'AI Orchestration' | 'Zero-Trust Security'>('AI Orchestration');
  const layerData: Record<typeof layer, { summary: string; points: string[] }> = {
    'Cloud Infrastructure': {
      summary: 'Multi-region Kubernetes clusters and low-latency edge APIs engineered for continuous enterprise availability.',
      points: ['Automated CI/CD blue-green deployments', 'Observability & structured latency telemetry', 'Regional data residency controls'],
    },
    'AI Orchestration': {
      summary: 'Private enterprise LLM pipelines connecting internal documents, ERP records, and structured decision workflows.',
      points: ['Grounded retrieval with citation verification', 'Strict schema output validation', 'Human-in-the-loop audit trails'],
    },
    'Zero-Trust Security': {
      summary: 'End-to-end encryption, role-based access enforcement, and isolated secret management across environments.',
      points: ['SSO & hardware-key authentication', 'Encrypted data-at-rest & TLS 1.3 transit', 'Continuous dependency & IAM auditing'],
    },
  };

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <span className="font-display text-base font-bold text-white">NovaTech Solutions</span>
        <nav className="flex gap-5 text-xs text-slate-300">
          <span>Architecture</span>
          <span>AI Systems</span>
          <span>Security</span>
        </nav>
        <span className="font-mono-data text-xs text-[#38BDF8]">Enterprise IT</span>
      </header>

      <div className="relative h-56 overflow-hidden">
        <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/50 to-transparent" />
        <div className="absolute inset-x-6 bottom-5">
          <p className="text-[11px] font-mono-data uppercase tracking-wider text-[#38BDF8]">Enterprise Engineering</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">{project.heroTitle}</h3>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="flex flex-wrap gap-2">
          {(['Cloud Infrastructure', 'AI Orchestration', 'Zero-Trust Security'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLayer(item)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer ${
                layer === item ? 'bg-[#38BDF8] text-[#0B1120]' : 'border border-white/10 bg-[#151E32] text-slate-300'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{ backgroundColor: project.palette.surface }} className="rounded-xl border border-sky-400/25 p-5">
          <h4 className="font-display text-lg font-bold text-white">{layer}</h4>
          <p className="mt-2 text-sm text-slate-300">{layerData[layer].summary}</p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {layerData[layer].points.map((pt) => (
              <div key={pt} className="rounded-lg border border-white/10 bg-[#0B1120] p-3 text-xs text-slate-200">
                <Sparkles className="mb-1.5 h-3.5 w-3.5 text-[#38BDF8]" />
                {pt}
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 text-xs text-slate-400">
        <span>NovaTech Solutions Enterprise · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="text-[#38BDF8] underline cursor-pointer">
          Build a technology site like this with DigiNest
        </button>
      </footer>
    </div>
  );
}

/* 8. BLOOMBEAUTY — Botanical Skincare & Spa Sanctuary */
function BloomBeautySite({ project, onRequestSimilar }: DemoSitePreviewProps) {
  const rituals = [
    { name: 'Botanical Renewal Facial', duration: '60 min', price: '$145', notes: 'Cold-pressed rosehip oil, gentle enzymatic polish & lymphatic contour.' },
    { name: 'Sculpting Gua Sha Ritual', duration: '45 min', price: '$120', notes: 'Facial tension release using warm jade tools and neroli hydrosol.' },
    { name: 'Sanctuary Radiance Immersion', duration: '90 min', price: '$210', notes: 'Full botanical facial, LED light therapy & aromatic scalp massage.' },
  ];
  const [selected, setSelected] = useState(rituals[0]);
  const [booked, setBooked] = useState(false);

  return (
    <div style={{ backgroundColor: project.palette.bg, color: project.palette.text }} className="text-left">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7D4CF] bg-white px-6 py-4">
        <span className="font-display text-base font-bold tracking-wide">BLOOMBEAUTY</span>
        <nav className="flex gap-5 text-xs text-[#7D4F58]">
          <span>Treatments</span>
          <span>Botanicals</span>
          <span>Gift Cards</span>
        </nav>
        <span className="text-xs font-medium text-[#9D5C63]">Holistic Skin Sanctuary</span>
      </header>

      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-5 overflow-hidden rounded-xl border border-[#E7D4CF] bg-white">
          <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="aspect-[4/3] w-full object-cover" />
          <div className="p-4">
            <p className="text-[11px] uppercase tracking-wider text-[#9D5C63]">Organic Formulation</p>
            <h3 className="mt-1 font-display text-xl font-bold">{project.heroTitle}</h3>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="space-y-2.5">
            {rituals.map((r) => (
              <button
                key={r.name}
                type="button"
                onClick={() => {
                  setSelected(r);
                  setBooked(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-xs cursor-pointer ${
                  selected.name === r.name ? 'border-[#9D5C63] bg-white font-semibold' : 'border-[#E7D4CF] bg-white/60'
                }`}
              >
                <span>{r.name}</span>
                <span className="font-mono-data text-[#9D5C63]">{r.duration} · {r.price}</span>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[#E7D4CF] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-base font-bold">{selected.name}</h4>
              <span className="font-mono-data text-sm font-bold text-[#9D5C63]">{selected.price}</span>
            </div>
            <p className="text-xs leading-relaxed text-[#7D4F58]">{selected.notes}</p>
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="w-full rounded-lg bg-[#3B1E2E] py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              {booked ? `Demo Treatment Selected: ${selected.name}` : `Reserve ${selected.name}`}
            </button>
          </div>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7D4CF] bg-white px-6 py-4 text-xs text-[#7D4F58]">
        <span>BloomBeauty Sanctuary · Demo Concept Website</span>
        <button type="button" onClick={onRequestSimilar} className="font-semibold text-[#3B1E2E] underline cursor-pointer">
          Build a beauty & wellness site like this with DigiNest
        </button>
      </footer>
    </div>
  );
}
