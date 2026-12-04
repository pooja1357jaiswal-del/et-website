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
    id: 'interiorji',
    slug: 'interiorji',
    image: 'https://circuitwave.in/port/hariom-960.webp',
    imageAlt: 'InteriorJi Project',
    category: 'Web Development + Lead Gen',
    market: 'Interior Design & Home Renovation',
    name: 'InteriorJi',
    problem:
      'Getting clicks from ads but losing leads — no landing page optimized for consultation bookings, and no follow-up system.',
    built:
      'Rebuilt the site with conversion-focused landing pages, WhatsApp bot for instant lead capture, and automated follow-up sequences.',
    results: [
      { value: '3.2x', label: 'more consultation bookings' },
      { value: '₹18,000', label: 'avg. cost per acquisition (was ₹54,000)' },
      { value: '24/7', label: 'automated lead follow-up active' },
    ],
    deliverables: [
      'Conversion-Focused Landing Pages',
      'WhatsApp Lead Capture Bot',
      'Automated Follow-Up Sequences',
      'SEO & Consultation Funnel',
    ],
  },
  {
    id: 'goukrishi',
    slug: 'goukrishi',
    image: 'https://circuitwave.in/port/goukrishi-960.webp',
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
    id: 'alt-projects-jr',
    slug: 'alt-projects-jr',
    image: 'https://circuitwave.in/port/alt-960.webp',
    imageAlt: 'ALT Projects Jr Project',
    category: 'Construction',
    market: 'Construction Company',
    name: 'ALT Projects Jr',
    problem:
      'Needed a modern construction company website designed to help the company establish authority and generate quote requests online.',
    built:
      'Developed a modern construction company website designed to help the company establish authority and generate quote requests online.',
    results: [
      {
        value: '',
        label: 'Professional online presence designed to improve customer trust and quote generation.',
      },
    ],
    deliverables: [
      'Authority Corporate Website',
      'Project Showcase Structure',
      'Online Quote Request Funnel',
      'Responsive Desktop & Mobile UI',
    ],
  },
];
