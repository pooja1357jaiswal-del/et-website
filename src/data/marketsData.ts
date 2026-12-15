export interface MetroMarket {
  name: string;
  region: string;
  description: string;
  slug: string;
}

export const metroMarkets: MetroMarket[] = [
  {
    name: 'Delhi',
    region: 'Delhi NCR',
    description:
      'Delhi combines dense local search demand with long B2B buying cycles. Buyers often compare several providers quickly, so proof, mobile speed, and immediate follow-up matter as much as reach.',
    slug: 'delhi',
  },
  {
    name: 'Noida',
    region: 'Uttar Pradesh, Delhi NCR',
    description:
      'Noida has a concentrated technology and services market alongside fast-growing residential corridors. Campaigns must separate enterprise, startup, and local-consumer intent instead of sending every lead into one generic funnel.',
    slug: 'noida',
  },
  {
    name: 'Gurugram (Gurgaon)',
    region: 'Haryana, Delhi NCR',
    description:
      'Gurugram buyers are exposed to polished national competitors and expect fast, credible digital experiences. Strong positioning, sales-system integration, and revenue-level attribution are usually more valuable than raw traffic volume.',
    slug: 'gurgaon',
  },
  {
    name: 'Chandigarh',
    region: 'Chandigarh Tricity',
    description:
      'The Chandigarh Tricity behaves as one connected commercial market. Local discovery should cover Chandigarh, Mohali, and Panchkula while routing each enquiry with clear geography and service context.',
    slug: 'chandigarh',
  },
  {
    name: 'Mumbai',
    region: 'Maharashtra',
    description:
      'Mumbai is expensive and highly competitive across paid and organic channels. Clear qualification, strong proof, and rapid lead handling protect acquisition budgets from being consumed by low-fit enquiries.',
    slug: 'mumbai',
  },
  {
    name: 'Bengaluru',
    region: 'Karnataka',
    description:
      'Bengaluru audiences are digitally sophisticated and quick to compare product experience, technical credibility, and reviews. Pages and workflows need substance, not generic innovation claims.',
    slug: 'bengaluru',
  },
  {
    name: 'Hyderabad',
    region: 'Telangana',
    description:
      'Hyderabad combines enterprise technology demand with rapidly expanding healthcare and real-estate markets. Search intent and follow-up logic should distinguish corporate evaluation from urgent local enquiries.',
    slug: 'hyderabad',
  },
  {
    name: 'Chennai',
    region: 'Tamil Nadu',
    description:
      "Chennai's mix of manufacturing, technology, and local services creates both B2B and consumer demand. Credible technical detail and practical implementation plans tend to outperform broad promotional claims.",
    slug: 'chennai',
  },
  {
    name: 'Kolkata',
    region: 'West Bengal',
    description:
      'Kolkata businesses often serve a wide regional market beyond the city itself. Mobile-first pages, bilingual-ready workflows, and clear territory routing help convert that broader demand without losing local relevance.',
    slug: 'kolkata',
  },
  {
    name: 'Pune',
    region: 'Maharashtra',
    description:
      'Pune spans technology clusters, industrial corridors, and a large education market. The strongest funnels identify the buyer segment early and connect it to the right service, proof, and sales owner.',
    slug: 'pune',
  },
  {
    name: 'Ahmedabad',
    region: 'Gujarat',
    description:
      'Ahmedabad has strong owner-led businesses and industrial demand where commercial clarity matters. Buyers respond to concrete scope, implementation milestones, and measurable outcomes more than abstract branding language.',
    slug: 'ahmedabad',
  },
  {
    name: 'Surat',
    region: 'Gujarat',
    description:
      "Surat's trading and manufacturing businesses move quickly but often rely on fragmented tools and relationship-led sales. Digital systems should make response, catalogue, quotation, and follow-up work easier rather than add administrative friction.",
    slug: 'surat',
  },
  {
    name: 'Jaipur',
    region: 'Rajasthan',
    description:
      'Jaipur serves local customers, national buyers, and tourism-led demand. Content and campaigns need to distinguish discovery searches from high-intent quotation, booking, and wholesale enquiries.',
    slug: 'jaipur',
  },
  {
    name: 'Lucknow',
    region: 'Uttar Pradesh',
    description:
      "Lucknow's expanding service economy creates strong local-search and referral demand. Trust signals, clear service areas, and phone or WhatsApp response workflows are important conversion factors.",
    slug: 'lucknow',
  },
  {
    name: 'Kanpur',
    region: 'Uttar Pradesh',
    description:
      'Kanpur combines established industrial businesses with dense local-service demand. Useful digital work should connect operational efficiency and lead generation to straightforward commercial outcomes.',
    slug: 'kanpur',
  },
  {
    name: 'Nagpur',
    region: 'Maharashtra',
    description:
      "Nagpur's central location supports logistics, regional services, and expanding commercial corridors. Territory coverage and lead ownership should be explicit so regional enquiries do not sit unassigned.",
    slug: 'nagpur',
  },
  {
    name: 'Indore',
    region: 'Madhya Pradesh',
    description:
      'Indore has a fast-growing technology and SME ecosystem alongside the Pithampur industrial belt. Businesses need scalable systems that can support both local acquisition and wider national sales.',
    slug: 'indore',
  },
  {
    name: 'Bhopal',
    region: 'Madhya Pradesh',
    description:
      'Bhopal demand often crosses local services, education, healthcare, and public-sector supply chains. Clear documentation, accessibility, and trust-building content are especially important.',
    slug: 'bhopal',
  },
  {
    name: 'Patna',
    region: 'Bihar',
    description:
      'Patna businesses serve both city customers and a large regional catchment. Mobile performance, simple contact paths, and dependable follow-up are essential when many enquiries arrive from phones.',
    slug: 'patna',
  },
  {
    name: 'Kochi',
    region: 'Kerala',
    description:
      'Kochi connects tourism, logistics, healthcare, and technology demand with domestic and international audiences. Multilingual readiness and clear time-zone or service-area expectations can improve conversion quality.',
    slug: 'kochi',
  },
  {
    name: 'Coimbatore',
    region: 'Tamil Nadu',
    description:
      "Coimbatore's engineering and textile ecosystem values practical expertise and long-term reliability. Detailed service scope, integration planning, and ROI measurement support stronger B2B decisions.",
    slug: 'coimbatore',
  },
  {
    name: 'Vadodara',
    region: 'Gujarat',
    description:
      "Vadodara's industrial economy creates complex B2B journeys involving technical stakeholders and long evaluation cycles. Pages should answer operational questions and capture more than a generic name-and-phone lead.",
    slug: 'vadodara',
  },
  {
    name: 'Visakhapatnam',
    region: 'Andhra Pradesh',
    description:
      "Visakhapatnam's port, industrial, technology, and tourism sectors create distinct search and sales journeys. Segmenting those journeys prevents generic messaging from weakening relevance.",
    slug: 'visakhapatnam',
  },
  {
    name: 'Nashik',
    region: 'Maharashtra',
    description:
      'Nashik combines industrial clusters with consumer, tourism, and agricultural businesses. Flexible lead qualification and service-specific landing experiences are useful across this mixed market.',
    slug: 'nashik',
  },
  {
    name: 'Bhubaneswar',
    region: 'Odisha',
    description:
      "Bhubaneswar's technology, education, and healthcare sectors are growing alongside regional service demand. Strong local relevance should be paired with evidence that the system can scale beyond one campaign or branch.",
    slug: 'bhubaneswar',
  },
];

export const marketServiceLinks = [
  { title: 'Digital Marketing', slug: 'digital-marketing' },
  { title: 'AI Automation', slug: 'ai-automation' },
  { title: 'Web Development', slug: 'web-development' },
  { title: 'CRM & ERP Development', slug: 'crm-erp' },
] as const;

export const getCityServicePath = (citySlug: string, serviceSlug: string) =>
  `/services/${citySlug}/${serviceSlug}`;
