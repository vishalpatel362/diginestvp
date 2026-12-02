export interface SampleTestimonial {
  id: string;
  customerName: string;
  role: string;
  businessName: string;
  projectType: string;
  initials: string;
  feedback: string;
}

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-ecommerce',
    customerName: 'Sample Client — E-commerce Owner',
    role: 'E-commerce Business Owner',
    businessName: 'Illustrative Apparel & Retail Brand',
    projectType: 'E-commerce Website Development',
    initials: 'EC',
    feedback:
      'Placeholder testimonial: Working with DigiNest transformed how customers browse our catalog on mobile. The product filtering and checkout flow feel effortless, and our brand finally looks established to international shoppers.',
  },
  {
    id: 'sample-startup',
    customerName: 'Sample Client — Startup Founder',
    role: 'Startup Founder',
    businessName: 'Illustrative Technology Venture',
    projectType: 'Custom Website & AI Integration',
    initials: 'SF',
    feedback:
      'Placeholder testimonial: DigiNest understood our product positioning right away and translated complex workflows into a crisp, authoritative website. Having direct communication throughout the build kept every milestone on track.',
  },
  {
    id: 'sample-restaurant',
    customerName: 'Sample Client — Restaurant Owner',
    role: 'Restaurant Owner',
    businessName: 'Illustrative Contemporary Dining Venue',
    projectType: 'Digital Menu & Table Reservation Site',
    initials: 'RO',
    feedback:
      'Placeholder testimonial: Guests frequently mention how easy it is to explore our seasonal menu and reserve a table directly from their phone. The design captures the atmosphere of our dining room cleanly.',
  },
  {
    id: 'sample-services',
    customerName: 'Sample Client — Advisory Principal',
    role: 'Professional Services Business Owner',
    businessName: 'Illustrative Consulting Practice',
    projectType: 'Business Website Redesign',
    initials: 'PS',
    feedback:
      'Placeholder testimonial: Our previous site felt outdated compared to the level of clients we serve. DigiNest redesigned our entire structure with clearer service pages and a streamlined project inquiry process.',
  },
];
