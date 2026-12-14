export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  id: string;
  title: string;
  href: string;
  description: string;
  subServices: string[];
};

export const navItems: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Team', href: '/team' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const services: Service[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    href: '/services/website-development',
    description: 'Designing and building high-performance websites for businesses.',
    subServices: ['Business Websites', 'Landing Pages', 'E-commerce Websites', 'Portfolio Websites', 'Website Redesign', 'Custom Websites'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    href: '/services/digital-marketing',
    description: 'Helping businesses increase visibility, reach the right audience and drive online growth.',
    subServices: ['Social Media Marketing', 'SEO', 'Google Business Profile', 'Google Ads', 'Meta Ads', 'Performance Marketing'],
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    href: '/services/ai-automation',
    description: 'Building AI-powered solutions that automate customer interactions and business tasks.',
    subServices: ['AI Chatbots', 'AI Voice Agents', 'AI Receptionists', 'AI Sales Calling Agents', 'AI Lead Qualification', 'AI Customer Support', 'Instagram Automation', 'AI Agents', 'AI Workflows', 'Custom AI Automation'],
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    href: '/services/whatsapp-automation',
    description: 'Automating customer communication and business conversations through WhatsApp.',
    subServices: ['Automated WhatsApp Replies', 'WhatsApp Appointment Booking', 'WhatsApp Follow-ups', 'WhatsApp Campaigns', 'WhatsApp AI Assistant'],
  },
  {
    id: 'lead-generation-sales-automation',
    title: 'Lead Generation & Sales Automation',
    href: '/services/lead-generation-sales-automation',
    description: 'Helping businesses generate, manage and convert more sales opportunities.',
    subServices: ['Lead Generation', 'CRM Setup', 'Sales Pipeline', 'Automated Sales Follow-ups', 'Appointment Booking'],
  },
  {
    id: 'software-development',
    title: 'Software Development',
    href: '/services/software-development',
    description: 'Building custom software and digital platforms around specific business requirements.',
    subServices: ['CRM Software', 'Business Management Software', 'ERP Systems', 'Customer Portals', 'Employee Portals', 'SaaS Platforms', 'Custom Software'],
  },
  {
    id: 'app-development',
    title: 'App Development',
    href: '/services/app-development',
    description: 'Designing and developing mobile applications for businesses and their customers.',
    subServices: ['Android Apps', 'iOS Apps', 'E-commerce Apps', 'Custom Apps'],
  },
];

export const processSteps = ['Understand', 'Plan', 'Design', 'Build', 'Launch', 'Improve'];

export const insightCategories = ['AI', 'Automation', 'Web Development', 'Digital Marketing', 'Business Growth', 'Technology'];

export const articleCards = [
  { title: 'Insights coming soon', category: 'Technology', href: '/insights/coming-soon', excerpt: 'A practical look at how businesses can align technology decisions with operational growth.' },
  { title: 'Insights coming soon', category: 'AI', href: '/insights/coming-soon-2', excerpt: 'Planning meaningful automation initiatives that improve customer journeys and internal operations.' },
  { title: 'Insights coming soon', category: 'Automation', href: '/insights/coming-soon-3', excerpt: 'Exploring the systems and workflows that make business operations more consistent and scalable.' },
];

export const clientPlaceholderText = 'Our network is growing.';

export const faqItems = [
  { question: 'What kinds of businesses do you work with?', answer: 'Emrald works with businesses that need a stronger digital presence, clearer systems, or more efficient automation across operations and customer experience.' },
  { question: 'Can you support an existing business website or platform?', answer: 'Yes. Emrald can help review, redesign, refine, and extend existing digital products and business systems around real operational needs.' },
  { question: 'Do you only build marketing-focused solutions?', answer: 'No. Emrald is focused on technology that supports business growth, operations, customer experience and systems that can scale.' },
];
