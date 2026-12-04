export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: 'Cpu' | 'Database' | 'Layout' | 'TrendingUp';
  badgeText: string;
  features: string[];
  problemsSolved: string[];
  methodology: { step: string; title: string; desc: string }[];
  beforeAfter: { before: string; after: string };
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    number: '01',
    title: 'AI Automations',
    shortDescription: 'We automate repetitive customer, sales, and operations work without forcing your team to replace the systems it already relies on.',
    description: 'We engineer end-to-end AI workflows for sales, operations, support, and reporting. Turn repetitive manual data transfers into high-speed autonomous pipelines with full human oversight.',
    iconName: 'Cpu',
    badgeText: 'n8n, OpenAI, WhatsApp bots',
    features: [
      'Instant Lead Capture & AI Qualification',
      'Custom LLM Agents & Internal Knowledge Retrieval',
      'Multi-channel WhatsApp & CRM Workflows',
      'Document Parsing & Automated Data Extraction',
      'Real-time Operational Exception Alerts'
    ],
    problemsSolved: [
      'Slow lead response times causing dropped sales opportunities',
      'Manual copy-pasting between forms, spreadsheets, and messaging apps',
      'Customer support overflow outside business hours',
      'Team knowledge trapped in scattered PDFs and chat logs'
    ],
    methodology: [
      { step: '01', title: 'Workflow Audit', desc: 'Identify bottlenecks, repetitive actions, and revenue-impacting response delays.' },
      { step: '02', title: 'System Architecture', desc: 'Design trigger logic, LLM prompts, human approval gates, and database hooks.' },
      { step: '03', title: 'Build & Integration', desc: 'Connect APIs, webhooks, WhatsApp nodes, and custom AI reasoning modules.' },
      { step: '04', title: 'Rigorous Testing', desc: 'Validate prompt reliability, edge case fallbacks, and security boundaries.' },
      { step: '05', title: 'Data Optimization', desc: 'Continuously refine logic based on live usage telemetry and conversion signals.' }
    ],
    beforeAfter: {
      before: 'Leads arrive from forms and WhatsApp. Team responds hours later, copying data into spreadsheets with zero tracking.',
      after: 'AI Agent replies within 5 seconds, qualifies intent, populates CRM, routes hot leads to sales, and logs full analytics.'
    },
    faqs: [
      {
        question: 'How fast can an AI workflow be deployed?',
        answer: 'Core lead qualification and WhatsApp automation pipelines typically go live within 7 to 14 business days.'
      },
      {
        question: 'Can the AI bot integrate with our existing tools?',
        answer: 'Yes, we integrate with any platform that offers API/webhook support including HubSpot, Salesforce, Custom CRMs, Google Workspace, and WhatsApp Business API.'
      },
      {
        question: 'What happens if the AI encounters an unknown query?',
        answer: 'We implement fallback mechanisms that gracefully route complex exceptions directly to human team members with full contextual summaries.'
      }
    ]
  },
  {
    id: 'crm-erp',
    slug: 'crm-erp',
    number: '02',
    title: 'CRM / ERP',
    shortDescription: 'We give sales and operations teams one dependable system for leads, follow-ups, inventory, workflows, and decision-ready reporting.',
    description: 'Replace clunky generic off-the-shelf software with tailored operational engines. Gain 100% visibility over sales pipelines, inventory, client accounts, and performance metrics.',
    iconName: 'Database',
    badgeText: 'Custom pipelines & dashboards',
    features: [
      'Custom Deal Stages & Lead Routing Pipelines',
      'Role-based Access & Multi-tenant Admin Controls',
      'Live Revenue Tracking & Operational Dashboards',
      'Automated Invoicing & Project Handoff Modules',
      'Seamless Third-party Software Integrations'
    ],
    problemsSolved: [
      'Outgrowing generic SaaS tools with restrictive pricing tiers',
      'Lack of real-time visibility into sales pipeline bottlenecks',
      'Inconsistent team adoption due to overly complex legacy software',
      'Scattered data across separate spreadsheets and tools'
    ],
    methodology: [
      { step: '01', title: 'Process Blueprinting', desc: 'Map complete lead-to-fulfillment lifecycle and team permission matrix.' },
      { step: '02', title: 'Database & UI Design', desc: 'Architect scalable data schemas and ultra-intuitive dashboard interfaces.' },
      { step: '03', title: 'Engine Development', desc: 'Develop high-speed backend APIs, custom reporting views, and automated triggers.' },
      { step: '04', title: 'Data Migration', desc: 'Safely import historical client records, deals, and transactional datasets.' },
      { step: '05', title: 'Team Onboarding', desc: 'Train team members with interactive workflows and role-specific guides.' }
    ],
    beforeAfter: {
      before: 'Leadership relies on outdated weekly spreadsheet reports. Team members update notes inconsistently across multiple tools.',
      after: 'Single unified portal provides real-time pipeline status, automated task assignments, and instant revenue telemetry.'
    },
    faqs: [
      {
        question: 'Why build custom CRM/ERP instead of buying Off-the-Shelf SaaS?',
        answer: 'Custom solutions eliminate per-user monthly SaaS fees, fit your exact operational flow without workarounds, and scale infinitely with complete data ownership.'
      },
      {
        question: 'Is user access secure?',
        answer: 'Yes, we implement enterprise-grade Role-Based Access Control (RBAC), multi-factor authentication, and encrypted database connections.'
      }
    ]
  },
  {
    id: 'web-development',
    slug: 'web-development',
    number: '03',
    title: 'Web & App Dev',
    shortDescription: 'We build fast, accessible, search-ready websites that explain the offer clearly and turn high-intent visits into enquiries.',
    description: 'We construct Lightning-fast, conversion-focused websites and web applications. Engineered with modern tech stacks for maximum speed, SEO dominance, and high visitor-to-lead conversion rates.',
    iconName: 'Layout',
    badgeText: 'React, Next.js, Mobile apps',
    features: [
      'React & Next.js Headless Architecture',
      'Conversion-Focused UI & Fluid Interaction Design',
      'Sub-second Page Loading & Core Web Vitals Optimization',
      'Mobile-First Responsive Layout Engineering',
      'Built-in Analytics & Lead Generation Hooks'
    ],
    problemsSolved: [
      'Slow, outdated websites that lose mobile traffic and ad conversions',
      'Generic WordPress templates with security vulnerabilities and bloat',
      'Poor search engine rankings due to bad technical SEO architecture',
      'Difficulty updating content and managing lead capture forms'
    ],
    methodology: [
      { step: '01', title: 'Conversion Strategy', desc: 'Define target audience personas, value propositions, and conversion paths.' },
      { step: '02', title: 'UX/UI Wireframing', desc: 'Craft high-fidelity wireframes and conversion-focused component systems.' },
      { step: '03', title: 'Frontend Engine', desc: 'Code clean React/Next.js components with strict TypeScript standards.' },
      { step: '04', title: 'Performance Tuning', desc: 'Optimize assets, code-splitting, font loading, and Core Web Vitals.' },
      { step: '05', title: 'SEO & Analytics Launch', desc: 'Implement schema tags, metadata structure, and conversion event tracking.' }
    ],
    beforeAfter: {
      before: 'Clunky 5-second load times, mobile rendering bugs, zero lead tracking, and low conversion rate.',
      after: 'Sub-second load speed, clean responsive UI, automated lead capture, and 3x higher visitor conversion.'
    },
    faqs: [
      {
        question: 'Which technologies do you use for web development?',
        answer: 'We specialize in React, Next.js, TypeScript, modern CSS/Tailwind, Vite, and headless CMS integrations.'
      },
      {
        question: 'Will our website be mobile optimized and fast?',
        answer: 'Every build undergoes rigorous multi-device testing ensuring 95+ Google Lighthouse scores and flawless responsive layouts.'
      }
    ]
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing',
    shortDescription: 'We connect search demand, paid media, landing pages, tracking, and lead follow-up into one measurable acquisition system.',
    description: 'Stop burning budget on unmeasured marketing traffic. We run targeted acquisition campaigns backed by real-time conversion tracking, funnel engineering, and ROI focus.',
    iconName: 'TrendingUp',
    badgeText: 'SEO, Meta & Google Ads',
    features: [
      'Precision Google Search & PPC Campaign Management',
      'High-converting Meta (Facebook/Instagram) Ad Creative Strategy',
      'Technical & Content SEO for Organic Keyword Dominance',
      'Conversion Rate Optimization (CRO) & A/B Testing',
      'End-to-End Attribution & ROAS Dashboard Tracking'
    ],
    problemsSolved: [
      'High Cost Per Lead (CPL) without clear return on ad spend',
      'Unqualified lead spam filling up sales team pipelines',
      'Lack of proper pixel and conversion attribution setup',
      'Stagnant organic search traffic and low keyword visibility'
    ],
    methodology: [
      { step: '01', title: 'Audience & Competitor Audit', desc: 'Analyze high-intent search terms, competitor ads, and target demographics.' },
      { step: '02', title: 'Funnel & Creative Setup', desc: 'Produce high-converting ad copy, landing pages, and campaign structures.' },
      { step: '03', title: 'Campaign Launch', desc: 'Deploy optimized Google & Meta campaigns with strict budget parameters.' },
      { step: '04', title: 'Conversion Tracking', desc: 'Verify API pixels, UTM parameters, and lead attribution accuracy.' },
      { step: '05', title: 'Scaling & Optimization', desc: 'Scale winning ad sets while eliminating low-performing keywords and audiences.' }
    ],
    beforeAfter: {
      before: 'High ad spend with unpredictable lead quality and zero clarity on customer acquisition cost.',
      after: 'Predictable qualified lead flow with transparent ROAS metrics and automated CRM funnel tracking.'
    },
    faqs: [
      {
        question: 'How do you track campaign ROI?',
        answer: 'We set up server-side conversion tracking (Meta CAPI, Google Ads Conversions) linked directly to your CRM lead stages.'
      }
    ]
  }
];

export const specializedServices = [
  { title: 'Web App Development', desc: 'Custom SaaS products, portals, and web tools.' },
  { title: 'Creative Branding', desc: 'High-impact brand identity, UI design systems, and guidelines.' },
  { title: 'Data Analytics', desc: 'Custom BI dashboards, telemetry pipelines, and reporting tools.' }
];

export const caseStudiesData = [
  {
    id: '1',
    title: 'Fintech Automation Platform',
    category: 'AI & Automation',
    metric: '4.2x ROAS Increase',
    desc: 'Automated client onboarding and document verification using AI OCR and WhatsApp bots.',
    tags: ['AI Agent', 'WhatsApp API', 'React Portal']
  },
  {
    id: '2',
    title: 'Custom Healthcare ERP',
    category: 'CRM / ERP Systems',
    metric: '65% Time Saved',
    desc: 'Unified clinic management platform handling multi-branch patient queues, appointments, and billing.',
    tags: ['Custom CRM', 'Multi-tenant', 'Real-time Dashboard']
  },
  {
    id: '3',
    title: 'Enterprise Tech Rebrand & Site',
    category: 'Web Development',
    metric: '99 Lighthouse Score',
    desc: 'Sub-second React web platform with conversion-focused UI and dynamic lead routing.',
    tags: ['Next.js', 'Vite', 'TypeScript']
  }
];

export const blogPostsData = [
  {
    id: '1',
    slug: 'website-cost-india-2026',
    title: 'Website Cost India 2026',
    category: 'Web Development',
    date: 'Oct 2026',
    readTime: '5 min read',
    excerpt: 'Comprehensive breakdown of web design and application development pricing for Indian businesses in 2026.'
  },
  {
    id: '2',
    slug: 'crm-for-clinics-guide',
    title: 'CRM for Clinics Guide',
    category: 'CRM / ERP',
    date: 'Oct 2026',
    readTime: '6 min read',
    excerpt: 'How healthcare clinics streamline patient scheduling, consultations, and follow-ups with tailored CRM software.'
  },
  {
    id: '3',
    slug: 'ai-lead-gen-chatbots',
    title: 'AI Lead Gen Chatbots',
    category: 'AI Automation',
    date: 'Sep 2026',
    readTime: '4 min read',
    excerpt: 'Deploying autonomous WhatsApp and web chatbots to capture, qualify, and convert lead traffic 24/7.'
  },
  {
    id: '4',
    slug: 'erp-for-manufacturers',
    title: 'ERP for Manufacturers',
    category: 'CRM / ERP',
    date: 'Sep 2026',
    readTime: '7 min read',
    excerpt: 'Optimizing inventory, supply chain logistics, and production reporting for manufacturing enterprises.'
  },
  {
    id: '5',
    slug: 'vapi-silvassa-web-design',
    title: 'Vapi & Silvassa Web Design',
    category: 'Web Development',
    date: 'Aug 2026',
    readTime: '5 min read',
    excerpt: 'Regional digital strategy and high-converting web solutions for industrial hubs in Vapi and Silvassa.'
  }
];
