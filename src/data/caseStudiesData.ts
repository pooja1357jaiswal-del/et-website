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
  outcome: string;
  results: { value: string; label: string }[];
  deliverables: string[];
}

export const verifiedProjects: CaseStudyProject[] = [
  {
    id: 'shreeji-properties',
    slug: 'shreeji-properties',
    image: '/images/case-studies/shreeji-properties.webp',
    imageAlt: 'Shreeji Properties website',
    category: 'Real Estate',
    market: 'Residential & Commercial Listings',
    name: 'Shreeji Properties',
    problem:
      'A premium property business needed a clear digital presence that could showcase residential and commercial opportunities across Mumbai.',
    built:
      'Created a polished property experience with structured listings, strong visual hierarchy, and a responsive browsing journey.',
    outcome:
      'The project delivered a premium, easy-to-browse property website that presents residential and commercial opportunities clearly across devices.',
    results: [
      { value: '100%', label: 'mobile-responsive property browsing' },
      { value: 'Clear', label: 'residential and commercial discovery' },
      { value: 'Premium', label: 'visual presentation for listings' },
    ],
    deliverables: [
      'Property Website',
      'Listing Presentation',
      'Responsive Experience',
      'Lead-Focused Layout',
    ],
  },
  {
    id: 'wedloom',
    slug: 'wedloom',
    image: '/images/case-studies/wedloom.webp',
    imageAlt: 'Wedloom wedding films and events website',
    category: 'Wedding Films & Events',
    market: 'Celebrations & Cinematic Stories',
    name: 'Wedloom',
    problem:
      'A wedding-film brand needed an elegant online showcase that made cinematic work feel immersive and easy to explore.',
    built:
      'Built a cinematic portfolio with expressive imagery, refined storytelling, and an effortless viewing experience.',
    outcome:
      'The result is a polished digital portfolio that presents wedding films and campaigns with a clear, immersive viewing journey.',
    results: [
      { value: 'Premium', label: 'cinematic brand presentation' },
      { value: 'Focused', label: 'portfolio and campaign discovery' },
      { value: 'Responsive', label: 'experience across screen sizes' },
    ],
    deliverables: [
      'Wedding Portfolio',
      'Cinematic Storytelling',
      'Campaign Showcase',
      'Responsive Interface',
    ],
  },
  {
    id: 'canva-port',
    slug: 'canva-port',
    image: '/images/case-studies/canva-port.webp',
    imageAlt: 'CanvaPort Indian art marketplace website',
    category: 'E-Commerce & Art Marketplace',
    market: 'Indian Art & Independent Artists',
    name: 'CanvaPort',
    problem:
      'Independent artists and collectors needed a unified, high-trust marketplace with curated discovery and a seamless buying journey.',
    built:
      'Created a full-stack art marketplace with curated collections, artist storefronts, auction flows, smart search, and mobile-first UX.',
    outcome:
      'The marketplace gives collectors and independent artists a trusted, responsive platform for discovery, engagement, and inquiry.',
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
    id: 'kp-properties',
    slug: 'kp-properties',
    image: '/images/case-studies/kp-properties.webp',
    imageAlt: 'KP Properties premium real estate website',
    category: 'Property Listings',
    market: 'Premium Homes & Villas',
    name: 'KP Properties',
    problem:
      'A premium property brand needed a visual catalogue that could present villas, homes, and investment opportunities with clarity.',
    built:
      'Designed an immersive listing experience with premium imagery, clear property details, and responsive navigation.',
    outcome:
      'The result is a visually focused property catalogue that makes premium homes, villas, and investment opportunities easier to explore.',
    results: [
      { value: 'Visual', label: 'showcase for villas and premium homes' },
      { value: 'Structured', label: 'property and investment discovery' },
      { value: 'Responsive', label: 'browsing across desktop and mobile' },
    ],
    deliverables: [
      'Property Catalogue',
      'Premium Visual Layout',
      'Listing Discovery',
      'Mobile-First Experience',
    ],
  },
  {
    id: 'krishna-furniture',
    slug: 'krishna-furniture',
    image: '/images/case-studies/krishna-furniture.webp',
    imageAlt: 'Krishna Furniture carpentry and home services website',
    category: 'Interior & Custom Carpentry',
    market: 'Bespoke Furniture & Home Services',
    name: 'Krishna Furniture',
    problem:
      'Over 16 years of trusted craftsmanship relied solely on offline referrals with no digital showcase or instant quote and call conversion flow.',
    built:
      'Designed a luxury showcase website with clear service positioning, instant Call Now and Free Quote triggers, and direct WhatsApp consultation capture.',
    outcome:
      'The website turns Krishna Furniture’s established craftsmanship into a clear digital showcase with direct quote and consultation pathways.',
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
  {
    id: 'sanjeevani-dental-clinic',
    slug: 'sanjeevani-dental-clinic',
    image: '/images/case-studies/sanjeevani-dental-clinic.webp',
    imageAlt: 'Sanjeevani Dental Clinic website',
    category: 'Healthcare',
    market: 'Dental Care & Appointments',
    name: 'Sanjeevani Dental Clinic',
    problem:
      'A dental clinic needed a polished digital experience that could explain services clearly and make appointment enquiries simple.',
    built:
      'Created a refined clinic website with accessible service information, reassuring visual design, and clear appointment pathways.',
    outcome:
      'The clinic now has a professional online presence that helps patients understand services and reach appointment enquiries more easily.',
    results: [
      { value: 'Clear', label: 'presentation of dental services' },
      { value: 'Simple', label: 'appointment and enquiry journey' },
      { value: 'Responsive', label: 'patient experience on every screen' },
    ],
    deliverables: [
      'Clinic Website',
      'Service Presentation',
      'Appointment Journey',
      'Responsive Healthcare UI',
    ],
  },
  {
    id: 'vigneshwara-cafe',
    slug: 'vigneshwara-cafe',
    image: '/images/case-studies/vigneshwara-cafe.webp',
    imageAlt: 'Vigneshwara Cafe restaurant website',
    category: 'Restaurant',
    market: 'South Indian Dining',
    name: 'Vigneshwara Cafe',
    problem:
      'A restaurant needed an inviting digital presence that showcased its South Indian menu and encouraged visits and enquiries.',
    built:
      'Designed a warm restaurant experience with premium food imagery, clear menu discovery, and mobile-friendly contact actions.',
    outcome:
      'The cafe receives a polished digital experience that communicates its South Indian dining offering and makes visit enquiries straightforward.',
    results: [
      { value: 'Inviting', label: 'presentation of the cafe experience' },
      { value: 'Clear', label: 'menu and dining discovery' },
      { value: 'Mobile', label: 'friendly enquiry and visit pathways' },
    ],
    deliverables: [
      'Restaurant Website',
      'Menu Presentation',
      'Food-Focused Visual Design',
      'Mobile Contact Journey',
    ],
  },
];
