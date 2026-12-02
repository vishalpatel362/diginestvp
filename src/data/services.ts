export interface CoreServiceSummary {
  id: string;
  number: string;
  title: string;
  description: string;
  serviceCategory: string;
}

export interface DetailedService {
  id: string;
  number: string;
  title: string;
  summary: string;
  whatItOffers: string;
  whoNeedsIt: string;
  keyFeatures: string[];
  businessBenefits: string[];
  mockupType:
    | 'design-system'
    | 'business-architecture'
    | 'ecommerce-store'
    | 'landing-funnel'
    | 'ai-workflow'
    | 'redesign-comparison'
    | 'responsive-grid'
    | 'maintenance-ops'
    | 'ugc-videos'
    | 'thumbnail-design';
  ctaServiceValue:
    | 'Business Website'
    | 'E-commerce Website'
    | 'Website Redesign'
    | 'AI Solutions'
    | 'Landing Page'
    | 'UGC Videos'
    | 'Thumbnail Design'
    | 'Other';
}

export const CORE_SERVICES: CoreServiceSummary[] = [
  {
    id: 'website-design',
    number: '01',
    title: 'Website Design',
    description: 'Beautiful, modern and user-focused website experiences.',
    serviceCategory: 'Business Website',
  },
  {
    id: 'website-development',
    number: '02',
    title: 'Website Development',
    description: 'Custom, responsive and scalable websites built for business needs.',
    serviceCategory: 'Business Website',
  },
  {
    id: 'ai-powered-solutions',
    number: '03',
    title: 'AI-Powered Solutions',
    description: 'Intelligent digital experiences and AI integrations.',
    serviceCategory: 'AI Solutions',
  },
  {
    id: 'ecommerce-development',
    number: '04',
    title: 'E-commerce Development',
    description: 'Online stores designed to improve shopping experiences and sales.',
    serviceCategory: 'E-commerce Website',
  },
  {
    id: 'business-websites',
    number: '05',
    title: 'Business Websites',
    description: 'Professional websites for companies, startups and service providers.',
    serviceCategory: 'Business Website',
  },
  {
    id: 'website-redesign',
    number: '06',
    title: 'Website Redesign',
    description: 'Transform outdated websites into modern digital experiences.',
    serviceCategory: 'Website Redesign',
  },
];

export const DETAILED_SERVICES: DetailedService[] = [
  {
    id: 'custom-website-design',
    number: '01',
    title: 'Custom Website Design',
    summary:
      'Bespoke brand-first visual architecture crafted to position your business with international credibility from the first screen.',
    whatItOffers:
      'End-to-end UI/UX design systems, custom color and typographic palettes, wireframes, and high-fidelity responsive screen compositions without generic templates.',
    whoNeedsIt:
      'Founders, growing brands, and established companies seeking a distinctive visual identity that reflects the true quality of their service.',
    keyFeatures: [
      'Bespoke design systems & component libraries',
      'Conversion-oriented page hierarchy & visual storytelling',
      'Brand-aligned typography, color contrast & imagery direction',
      'Interactive prototypes reviewed prior to engineering',
    ],
    businessBenefits: [
      'Builds immediate trust with international buyers',
      'Differentiates your brand from competitors using templates',
      'Clarifies your value proposition within seconds of arrival',
    ],
    mockupType: 'design-system',
    ctaServiceValue: 'Business Website',
  },
  {
    id: 'business-website-development',
    number: '02',
    title: 'Business Website Development',
    summary:
      'Custom, scalable web applications and corporate sites engineered for speed, accessibility, and search visibility.',
    whatItOffers:
      'Full-stack React, Next.js, and Node.js engineering with semantic HTML, structured SEO metadata, custom lead capture workflows, and clean modular codebases.',
    whoNeedsIt:
      'Consultancies, B2B firms, healthcare practices, real estate agencies, hospitality venues, and startups ready for reliable web infrastructure.',
    keyFeatures: [
      'Clean React, TypeScript & modern server-side API architecture',
      'Technical SEO, OpenGraph cards & Schema.org structured data',
      'Validated inquiry & appointment capture endpoints',
      'Fast page load performance & cross-browser compatibility',
    ],
    businessBenefits: [
      'Turns website traffic into qualified inbound inquiries',
      'Eliminates slow, bloated page-builder maintenance headaches',
      'Provides a stable foundation that scales as your team grows',
    ],
    mockupType: 'business-architecture',
    ctaServiceValue: 'Business Website',
  },
  {
    id: 'ecommerce-website-development',
    number: '03',
    title: 'E-commerce Website Development',
    summary:
      'Modern digital storefronts designed to make product discovery effortless and guide shoppers smoothly through checkout.',
    whatItOffers:
      'Custom storefronts featuring intuitive product filtering, high-resolution lookbook layouts, persistent shopping bags, and streamlined checkout architecture.',
    whoNeedsIt:
      'Direct-to-consumer brands, fashion & beauty retailers, specialty goods makers, and multi-product merchants selling domestically or globally.',
    keyFeatures: [
      'Editorial product merchandising & variant selection',
      'Fast category filtering, search & interactive cart drawer',
      'Mobile-first checkout flows built for thumb navigation',
      'Structured product metadata for rich search appearance',
    ],
    businessBenefits: [
      'Reduces friction between product discovery and purchase',
      'Elevates perceived product value through refined visual presentation',
      'Supports international currencies, regions, and mobile shoppers',
    ],
    mockupType: 'ecommerce-store',
    ctaServiceValue: 'E-commerce Website',
  },
  {
    id: 'landing-page-development',
    number: '04',
    title: 'Landing Page Development',
    summary:
      'Focused single-purpose pages built around one clear offer, campaign, or product launch to maximize visitor conversion.',
    whatItOffers:
      'Structured persuasive layouts combining strong above-the-fold positioning, capability proof, objection handling, and friction-free lead forms.',
    whoNeedsIt:
      'Startups launching new products, coaches, consultants, and service businesses running targeted marketing campaigns.',
    keyFeatures: [
      'Clear proposition-to-action narrative sequencing',
      'Focused single-CTA decision architecture',
      'Lightweight performance for paid traffic destinations',
      'Integrated lead capture with real backend confirmation',
    ],
    businessBenefits: [
      'Improves return on advertising and outreach campaigns',
      'Gets new offers to market rapidly without full-site delays',
      'Keeps visitor attention anchored on one measurable action',
    ],
    mockupType: 'landing-funnel',
    ctaServiceValue: 'Landing Page',
  },
  {
    id: 'ai-website-solutions',
    number: '05',
    title: 'AI Website Solutions',
    summary:
      'Practical artificial intelligence integrations that help visitors find answers faster and automate repetitive business workflows.',
    whatItOffers:
      'Custom AI-powered product advisors, intelligent inquiry routing, interactive knowledge assistants, and server-side LLM API integrations tailored to your business data.',
    whoNeedsIt:
      'Forward-thinking companies, SaaS teams, service providers, and e-commerce brands wanting smarter customer experiences.',
    keyFeatures: [
      'Server-side AI integrations with protected API boundaries',
      'Guided recommendation & intelligent intake workflows',
      'Structured outputs & grounded business context',
      'Human-in-the-loop handoff to email or WhatsApp',
    ],
    businessBenefits: [
      'Engages international visitors across time zones 24/7',
      'Qualifies project inquiries before they reach your inbox',
      'Positions your company as an innovative category leader',
    ],
    mockupType: 'ai-workflow',
    ctaServiceValue: 'AI Solutions',
  },
  {
    id: 'website-redesign',
    number: '06',
    title: 'Website Redesign',
    summary:
      'Comprehensive transformation of dated, cluttered, or underperforming websites into modern, authoritative digital flagships.',
    whatItOffers:
      'UX audit of your existing site, modernized brand presentation, mobile usability overhaul, speed optimization, and SEO URL preservation.',
    whoNeedsIt:
      'Established businesses whose current website no longer matches the caliber of their work or loses mobile visitors.',
    keyFeatures: [
      'Full visual, structural & content hierarchy refresh',
      'Mobile usability and contrast accessibility remediation',
      'Modernized forms, navigation & trust architecture',
      'Careful preservation of existing search rankings',
    ],
    businessBenefits: [
      'Stops losing high-value prospects to outdated first impressions',
      'Brings desktop and mobile experiences up to current standards',
      'Aligns your online presence with your current pricing and positioning',
    ],
    mockupType: 'redesign-comparison',
    ctaServiceValue: 'Website Redesign',
  },
  {
    id: 'responsive-web-development',
    number: '07',
    title: 'Responsive Web Development',
    summary:
      'Fluid, device-agnostic interfaces engineered to adapt gracefully from compact smartphones to widescreen desktop monitors.',
    whatItOffers:
      'Mobile-first CSS grid architecture, touch-friendly navigation controls, fluid typography scaling, and layout testing across standard viewports.',
    whoNeedsIt:
      'Any customer-facing business whose audience discovers them via mobile search, social links, or desktop research.',
    keyFeatures: [
      'Fluid clamp() typography and zero horizontal overflow',
      'Minimum 44px touch targets for mobile interactions',
      'Consistent layout rhythm across mobile, tablet & 1440px+ screens',
      'Optimized media sizing for cellular and broadband connections',
    ],
    businessBenefits: [
      'Captures mobile visitors who abandon pinched or broken layouts',
      'Supports search rankings with mobile-friendly page structure',
      'Delivers a unified brand impression on every screen',
    ],
    mockupType: 'responsive-grid',
    ctaServiceValue: 'Business Website',
  },
  {
    id: 'website-maintenance',
    number: '08',
    title: 'Website Maintenance',
    summary:
      'Ongoing technical stewardship, content updates, security patching, and performance care so your site stays dependable year-round.',
    whatItOffers:
      'Scheduled dependency updates, uptime & form verification, layout refinements, new landing sections, and technical support.',
    whoNeedsIt:
      'Busy founders and teams who want peace of mind without hiring an in-house web developer.',
    keyFeatures: [
      'Routine security & package updates',
      'Rapid content, imagery & service page updates',
      'Form delivery & broken-link health checks',
      'Direct communication channel with DigiNest for ongoing requests',
    ],
    businessBenefits: [
      'Protects your digital storefront from silent technical drift',
      'Frees your internal team to focus on customers and operations',
      'Keeps your brand messaging current as your business evolves',
    ],
    mockupType: 'maintenance-ops',
    ctaServiceValue: 'Other',
  },
  {
    id: 'ugc-videos',
    number: '09',
    title: 'UGC Videos',
    summary:
      'Authentic, engaging user-generated style video content crafted to build brand trust and drive social conversion.',
    whatItOffers:
      'Scripted product showcases, authentic brand storytelling reels, testimonial-style walkthroughs, and short-form social video edits formatted for Instagram, TikTok, and YouTube Shorts.',
    whoNeedsIt:
      'E-commerce brands, digital products, hospitality businesses, and modern consumer startups looking to build immediate social proof.',
    keyFeatures: [
      'Hook-first short-form pacing tailored for retention',
      'Clean product demonstration & feature highlights',
      'Captions, sound balance & vertical/square formats',
      'Aligned visually with your website and brand kit',
    ],
    businessBenefits: [
      'Builds authentic human credibility around your brand',
      'Improves ad and landing page engagement rates',
      'Supplies ready-to-publish creative for social campaigns',
    ],
    mockupType: 'ugc-videos',
    ctaServiceValue: 'UGC Videos',
  },
  {
    id: 'thumbnail-design',
    number: '10',
    title: 'Thumbnail Design (for YouTube)',
    summary:
      'Eye-catching, high-clarity YouTube thumbnails engineered to maximize click-through rates and channel growth.',
    whatItOffers:
      'Custom high-contrast composition, clean focal subject framing, readable bold typography, and consistent visual branding across episodes.',
    whoNeedsIt:
      'Founders, educators, podcasters, coaches, and business YouTube channels wanting stronger organic discovery.',
    keyFeatures: [
      'Mobile-legible typography tested at small feed sizes',
      'Expressive lighting, contrast & focal separation',
      'Consistent channel identity across playlists',
      'Fast turnaround aligned with your publishing schedule',
    ],
    businessBenefits: [
      'Captures viewer attention in crowded home and search feeds',
      'Strengthens brand recognition across your video library',
      'Turns existing video content into higher-performing assets',
    ],
    mockupType: 'thumbnail-design',
    ctaServiceValue: 'Thumbnail Design',
  },
];
