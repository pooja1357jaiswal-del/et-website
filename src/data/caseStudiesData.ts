export interface CaseStudyProject {
  id: string;
  slug: string;
  image: string;
  imageAlt: string;
  category: string;
  market: string;
  name: string;
  problem: string;
  built: string;
  results: { value: string; label: string }[];
  deliverables: string[];
}

export const verifiedProjects: CaseStudyProject[] = [
  {
    id: 'canvas-port',
    slug: 'canvas-port',
    image: '/images/case-studies/canvas-port.png',
    imageAlt: 'Canvas Port Indian Art Marketplace Project',
    category: 'E-Commerce & Art Marketplace',
    market: 'Indian Art & Independent Artists',
    name: 'Canvas Port',
    problem:
      'Independent artists and collectors lacked a unified, high-trust digital marketplace with curated discovery, live auctions, and seamless direct checkout.',
    built:
      'Engineered a full-stack luxury art marketplace featuring curated collections, artist storefronts, live auction flows, smart search, and mobile-first UX.',
    results: [
      { value: '3.4x', label: 'higher collector discovery & engagement' },
      { value: '100%', label: 'mobile-responsive gallery & checkout experience' },
      { value: '24/7', label: 'automated artist & buyer inquiry routing' },
    ],
    deliverables: [
      'Full-Stack Art Marketplace',
      'Curated Discovery & Search',
      'Artist Storefront & Auctions',
      'Responsive Luxury UI',
    ],
  },
  {
    id: 'goukrishi',
    slug: 'goukrishi',
    image: '/images/case-studies/goukrishi.jpg',
    imageAlt: 'Goukrishi Project',
    category: 'Agriculture',
    market: 'Sustainable Agriculture / Gaushala',
    name: 'Goukrishi',
    problem:
      'Needed a premium digital presence for a Bangalore-based gaushala selling natural compost products to build trust and increase direct WhatsApp conversions.',
    built:
      'Built a premium website focused on storytelling, trust-building, premium design, and direct WhatsApp conversion.',
    results: [
      {
        value: '',
        label: 'Created a premium digital presence that builds trust and improves direct customer inquiries.',
      },
    ],
    deliverables: [
      'Brand Storytelling Website',
      'Product Trust Architecture',
      'Direct WhatsApp Conversion Flow',
      'Mobile-First Performance',
    ],
  },
  {
    id: 'krishna-furniture',
    slug: 'krishna-furniture',
    image: '/images/case-studies/krishna-furniture.png',
    imageAlt: 'Krishna Furniture Carpentry & Home Services Project',
    category: 'Interior & Custom Carpentry',
    market: 'Bespoke Furniture & Home Services',
    name: 'Krishna Furniture',
    problem:
      'Over 16 years of trusted craftsmanship relied solely on offline referrals with no digital showcase or instant quote and call conversion flow.',
    built:
      'Designed a luxury showcase website with clear service positioning, instant Call Now and Free Quote triggers, and direct WhatsApp consultation capture.',
    results: [
      { value: '2.8x', label: 'increase in direct quote & call inquiries' },
      { value: '< 30s', label: 'instant WhatsApp consultation response' },
      { value: '24/7', label: 'automated online quote capture active' },
    ],
    deliverables: [
      'Authority Brand Website',
      'Instant Quote & Call Funnel',
      'Direct WhatsApp Integration',
      'Mobile-First Performance',
    ],
  },
];
