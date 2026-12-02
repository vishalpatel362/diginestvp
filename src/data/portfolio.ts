export interface DemoProjectPalette {
  bg: string;
  surface: string;
  accent: string;
  text: string;
}

export interface DemoProject {
  slug: string;
  name: string;
  industry: string;
  filterGroup: 'Hospitality & Dining' | 'Commerce & Retail' | 'Healthcare & Wellness' | 'Real Estate & Tech';
  label: 'Demo Project';
  previewDomain: string;
  heroTitle: string;
  heroCta: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  designApproach: string;
  features: string[];
  techStack: string[];
  palette: DemoProjectPalette;
  imageUrl: string;
  imageAlt: string;
  featuredOnHome: boolean;
  hasLiveDemo: boolean;
}

export const DEMO_PROJECTS: DemoProject[] = [
  {
    slug: 'luxestay',
    name: 'LuxeStay',
    industry: 'Hotel & Hospitality',
    filterGroup: 'Hospitality & Dining',
    label: 'Demo Project',
    previewDomain: 'luxestay-resorts.demo',
    heroTitle: 'Coastal Sanctuaries Above the Horizon.',
    heroCta: 'Reserve Suite',
    tagline: 'Bespoke coastal resort booking & concierge web experience.',
    shortDescription:
      'Luxury hotel booking website featuring suite availability previews, editorial photography, and direct reservation flows.',
    overview:
      'LuxeStay is a concept digital flagship designed for boutique five-star resorts seeking to drive direct suite bookings rather than paying third-party aggregator commissions.',
    designApproach:
      'Paired deep espresso and warm champagne gold tones with serene full-bleed architectural twilight photography and an effortless suite comparison experience.',
    features: [
      'Interactive suite & villa tier selector with transparent nightly rates',
      'Seamless check-in, nights & guest count reservation planner',
      'Curated dining, spa & private excursion highlights',
      'Mobile-first concierge inquiry experience',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    palette: {
      bg: '#16120E',
      surface: '#231D17',
      accent: '#D4AF37',
      text: '#FAF7F2',
    },
    imageUrl: '/src/assets/images/demo_luxestay_hotel_1795854136336.jpg',
    imageAlt: 'LuxeStay luxury cliffside infinity pool resort at twilight',
    featuredOnHome: true,
    hasLiveDemo: true,
  },
  {
    slug: 'urbancart',
    name: 'UrbanCart',
    industry: 'E-commerce',
    filterGroup: 'Commerce & Retail',
    label: 'Demo Project',
    previewDomain: 'urbancart-atelier.demo',
    heroTitle: 'Architectural Tailoring for Modern Wardrobes.',
    heroCta: 'Shop Collection',
    tagline: 'Editorial modern fashion storefront built for seamless mobile shopping.',
    shortDescription:
      'Modern fashion shopping website with curated lookbooks, instant category filtering, and interactive shopping bag preview.',
    overview:
      'UrbanCart demonstrates how a contemporary apparel label can balance high-fashion editorial storytelling with crisp, conversion-focused e-commerce merchandising.',
    designApproach:
      'Built on a gallery-inspired travertine stone and obsidian palette so garment silhouettes, wool textures, and leather accessories remain the visual focal point.',
    features: [
      'Instant collection & category filtering without page reloads',
      'Interactive quick-add shopping bag drawer with live subtotal',
      'Clean lookbook grid with fabric & sizing clarity',
      'Streamlined mobile product browsing',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    palette: {
      bg: '#F4F1EC',
      surface: '#FFFFFF',
      accent: '#B45309',
      text: '#111111',
    },
    imageUrl: '/src/assets/images/demo_urbancart_fashion_1795854137480.jpg',
    imageAlt: 'UrbanCart tailored camel wool overcoat and leather accessories on travertine plinth',
    featuredOnHome: true,
    hasLiveDemo: true,
  },
  {
    slug: 'medicare-plus',
    name: 'MediCare Plus',
    industry: 'Healthcare',
    filterGroup: 'Healthcare & Wellness',
    label: 'Demo Project',
    previewDomain: 'medicare-clinic.demo',
    heroTitle: 'Calm, Specialist Care On Your Schedule.',
    heroCta: 'Book Visit',
    tagline: 'Trusted clinic portal & friction-free patient appointment scheduling.',
    shortDescription:
      'Professional clinic and appointment booking website prioritizing calm clarity, specialist directories, and slot scheduling.',
    overview:
      'MediCare Plus is a concept healthcare web platform designed to replace confusing clinic websites with calm typography, clear department routing, and fast booking.',
    designApproach:
      'Chose crisp ice-white surfaces, high-contrast slate typography, and calming medical teal accents to reassure patients and simplify appointment selection.',
    features: [
      'Department & specialist directory with clean availability slots',
      'Interactive consultation time-slot picker',
      'Patient-friendly visit preparation & telehealth guidance',
      'Accessible WCAG AA contrast and generous tap targets',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    palette: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      accent: '#0D9488',
      text: '#0F172A',
    },
    imageUrl: '/src/assets/images/demo_medicare_clinic_1795856634597.jpg',
    imageAlt: 'MediCare Plus modern Scandinavian private medical clinic reception',
    featuredOnHome: true,
    hasLiveDemo: true,
  },
  {
    slug: 'estatepro',
    name: 'EstatePro',
    industry: 'Real Estate',
    filterGroup: 'Real Estate & Tech',
    label: 'Demo Project',
    previewDomain: 'estatepro-residences.demo',
    heroTitle: 'Curated Architectural Residences & Estates.',
    heroCta: 'View Listings',
    tagline: 'Architectural property showcase & private viewing scheduler.',
    shortDescription:
      'Premium property listing website built for luxury residential brokerages and modern architectural developments.',
    overview:
      'EstatePro showcases how high-value real estate portfolios can present architectural photography, floor specs, and private viewing inquiries in one cohesive platform.',
    designApproach:
      'Combined warm limestone and charcoal tones with structured tabular property specifications (sq ft, bedrooms, pricing) and architectural framing.',
    features: [
      'Filterable luxury property portfolio by residence type',
      'Clean architectural specs with tabular numeric alignment',
      'Neighborhood & lifestyle highlights per listing',
      'Direct private tour scheduling form inside listing',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    palette: {
      bg: '#18181B',
      surface: '#27272A',
      accent: '#D97706',
      text: '#EAE6DF',
    },
    imageUrl: '/src/assets/images/demo_estatepro_villa_1795854137568.jpg',
    imageAlt: 'EstatePro modern cantilevered limestone and glass luxury residence at dusk',
    featuredOnHome: true,
    hasLiveDemo: true,
  },
  {
    slug: 'foodfusion',
    name: 'FoodFusion',
    industry: 'Restaurant',
    filterGroup: 'Hospitality & Dining',
    label: 'Demo Project',
    previewDomain: 'foodfusion-dining.demo',
    heroTitle: 'Seasonal Fire-Cooked Tasting & Bistro.',
    heroCta: 'Reserve Table',
    tagline: 'Contemporary dining showcase with interactive menu & table reservation.',
    shortDescription:
      'Restaurant website with digital menu exploration, chef tasting highlights, and seamless table reservation UX.',
    overview:
      'FoodFusion is a demonstration hospitality site built to help independent restaurants turn search and social visitors into booked evening covers.',
    designApproach:
      'Anchored in dark charcoal stonework and warm saffron candlelight accents, spotlighting plated culinary artistry alongside a clean digital menu.',
    features: [
      'Interactive Tasting Menu vs. A La Carte course switcher',
      'Dietary markers and chef pairing notes in clean prose',
      'Party size & seating time table reservation selector',
      'Direct location, hours, and private dining inquiry details',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Express'],
    palette: {
      bg: '#141210',
      surface: '#1F1B18',
      accent: '#EAB308',
      text: '#FEFCE8',
    },
    imageUrl: '/src/assets/images/demo_foodfusion_dining_1795854138550.jpg',
    imageAlt: 'FoodFusion fine dining dish plated on handmade charcoal stoneware',
    featuredOnHome: true,
    hasLiveDemo: true,
  },
  {
    slug: 'fitlife-studio',
    name: 'FitLife Studio',
    industry: 'Fitness',
    filterGroup: 'Healthcare & Wellness',
    label: 'Demo Project',
    previewDomain: 'fitlife-club.demo',
    heroTitle: 'Precision Strength & Conditioning Club.',
    heroCta: 'Book Trial Pass',
    tagline: 'High-energy athletic club & live class timetable platform.',
    shortDescription:
      'Modern gym and fitness website featuring structured training programs, weekly class filtering, and trial pass sign-ups.',
    overview:
      'FitLife Studio demonstrates a bold athletic digital identity designed to convert local fitness seekers into studio members with clear class schedules and coaching profiles.',
    designApproach:
      'Used disciplined geometric contrast, kinetic slate surfaces, and crisp signal-lime accents strictly on active schedule controls and primary booking CTAs.',
    features: [
      'Interactive day-by-day & discipline class schedule filter',
      'Transparent membership tier comparison without hidden clutter',
      'Coaching methodology & strength/mobility track breakdowns',
      'One-tap trial session booking experience',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    palette: {
      bg: '#0F172A',
      surface: '#1E293B',
      accent: '#84CC16',
      text: '#F8FAFC',
    },
    imageUrl: '/src/assets/images/demo_fitlife_studio_1795856635166.jpg',
    imageAlt: 'FitLife Studio boutique strength and conditioning gym interior',
    featuredOnHome: false,
    hasLiveDemo: true,
  },
  {
    slug: 'novatech-solutions',
    name: 'NovaTech Solutions',
    industry: 'Technology',
    filterGroup: 'Real Estate & Tech',
    label: 'Demo Project',
    previewDomain: 'novatech-cloud.demo',
    heroTitle: 'Resilient Cloud & Enterprise AI Systems.',
    heroCta: 'Explore Architecture',
    tagline: 'Enterprise IT consultancy & AI infrastructure presentation.',
    shortDescription:
      'Corporate IT and technology company website structured for enterprise buyers evaluating cloud, security, and AI engineering.',
    overview:
      'NovaTech Solutions is a B2B technology concept site focused on communicating complex cloud architecture and AI delivery capabilities with executive clarity.',
    designApproach:
      'Deep cobalt canvas paired with crisp silver typography, modern engineering briefing imagery, and interactive capability layers tailored for CTO and procurement review.',
    features: [
      'Interactive technology stack & architecture layer explorer',
      'Clear enterprise engagement models and delivery phases',
      'Structured security & compliance posture presentation',
      'Technical consultation lead capture flow',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    palette: {
      bg: '#0B1120',
      surface: '#151E32',
      accent: '#38BDF8',
      text: '#E2E8F0',
    },
    imageUrl: '/src/assets/images/demo_novatech_enterprise_1795856634137.jpg',
    imageAlt: 'NovaTech Solutions contemporary technology briefing center overlooking skyline',
    featuredOnHome: true,
    hasLiveDemo: true,
  },
  {
    slug: 'bloombeauty',
    name: 'BloomBeauty',
    industry: 'Beauty & Wellness',
    filterGroup: 'Healthcare & Wellness',
    label: 'Demo Project',
    previewDomain: 'bloombeauty-spa.demo',
    heroTitle: 'Botanical Skin Care & Restorative Rituals.',
    heroCta: 'Reserve Ritual',
    tagline: 'Serene botanical skincare & spa ritual booking experience.',
    shortDescription:
      'Elegant beauty and wellness business website crafted for holistic salons, skincare studios, and wellness sanctuaries.',
    overview:
      'BloomBeauty showcases a calm, sensory-driven web design tailored to salons and skincare brands where aesthetic poise directly shapes client booking confidence.',
    designApproach:
      'Soft rose-quartz and deep plum contrast paired with warm apothecary photography, editorial spacing, and an intuitive treatment ritual selector.',
    features: [
      'Curated facial, skin & wellness treatment menu with durations',
      'Interactive ritual selector with transparent treatment pricing',
      'Ingredient & holistic care philosophy storytelling',
      'Appointment reservation preview flow',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    palette: {
      bg: '#F9F2F0',
      surface: '#FFFFFF',
      accent: '#9D5C63',
      text: '#3B1E2E',
    },
    imageUrl: '/src/assets/images/demo_bloombeauty_spa_1795856635529.jpg',
    imageAlt: 'BloomBeauty serene botanical skincare spa room and apothecary bottles',
    featuredOnHome: false,
    hasLiveDemo: true,
  },
];
