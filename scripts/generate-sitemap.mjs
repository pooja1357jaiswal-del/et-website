import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://emraldtechnologies.vercel.app';

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'weekly' },
  { path: '/services/ai-automation', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/crm-erp', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/web-development', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/digital-marketing', priority: '0.9', changefreq: 'monthly' },
  { path: '/case-studies', priority: '0.8', changefreq: 'monthly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/team', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog', priority: '0.8', changefreq: 'weekly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/products/techflow-whatsapp-bulk-sender', priority: '0.7', changefreq: 'monthly' },
  { path: '/terms', priority: '0.4', changefreq: 'yearly' },
  { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
];

const cities = [
  'delhi', 'noida', 'gurgaon', 'chandigarh', 'mumbai', 'bengaluru', 'hyderabad',
  'chennai', 'kolkata', 'pune', 'ahmedabad', 'surat', 'jaipur', 'lucknow',
  'kanpur', 'nagpur', 'indore', 'bhopal', 'patna', 'kochi', 'coimbatore',
  'vadodara', 'visakhapatnam', 'nashik', 'bhubaneswar',
];

const cityServices = ['digital-marketing', 'ai-automation', 'web-development', 'crm-erp'];

const blogSlugs = [
  'speed-to-lead-guide-30-second-response',
  'meta-ads-speed-to-lead-instant-forms-crm',
  'google-ads-speed-to-lead-webhook-enhanced-conversions',
  'presell-paid-leads-before-sales-call',
  '30-second-lead-response-sop-template',
  'website-cost-india-2026',
  'crm-for-clinics-india',
  'ai-chatbot-lead-generation-india',
  'erp-for-manufacturers-india',
  'best-website-design-company-silvassa-vapi',
  'ai-chatbot-lead-qualification-circuitwave',
  'ai-automation-business-transformation-2026',
  'modern-web-development-trends-2026',
  'digital-transformation-guide-small-businesses',
];

const entries = [
  ...staticRoutes,
  ...blogSlugs.map((slug) => ({ path: `/blog/${slug}`, priority: '0.7', changefreq: 'monthly' })),
  ...cities.flatMap((city) =>
    cityServices.map((svc) => ({
      path: `/services/${city}/${svc}`,
      priority: '0.6',
      changefreq: 'monthly',
    })),
  ),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(
    (entry) =>
      `  <url>\n    <loc>${ORIGIN}${entry.path}</loc>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
  ),
  '</urlset>',
  '',
].join('\n');

const target = path.resolve(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(target, xml, 'utf8');
console.log(`Generated ${entries.length} URLs in ${target}`);
