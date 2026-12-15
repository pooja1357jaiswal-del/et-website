import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Layers, MapPin } from 'lucide-react';
import { metroMarkets, marketServiceLinks, getCityServicePath } from '../data/marketsData';
import { specializedServices } from '../data/services';
import { SEO } from '../components/seo/SEO';
import { SpotlightCard } from '../components/ui/spotlight-card';
import { TrustGuarantees } from '../components/sections/TrustGuarantees';
import './Services.css';

const coreServices = [
  {
    title: 'Website Development',
    tag: 'High-Converting Web',
    description:
      'Luxury, lightning-fast React & Next.js websites, landing pages, and e-commerce platforms engineered to establish instant credibility and convert visitors.',
    to: '/services/web-development',
  },
  {
    title: 'Digital Marketing',
    tag: 'Performance Growth',
    description:
      'Full-funnel SEO, Google Ads, and Meta Ads campaigns connected to server-side conversion tracking and instant lead follow-up.',
    to: '/services/digital-marketing',
  },
  {
    title: 'AI Automation',
    tag: 'Intelligent Systems',
    description:
      'Autonomous AI chatbots, voice calling agents, and n8n workflow pipelines that qualify leads and eliminate repetitive manual work 24/7.',
    to: '/services/ai-automation',
  },
  {
    title: 'WhatsApp Automation',
    tag: 'Instant Engagement',
    description:
      'Official WhatsApp Business API bots for instant replies, appointment booking, automated reminders, and drip follow-up sequences.',
    to: '/services/ai-automation',
  },
  {
    title: 'Lead Generation & Sales Automation',
    tag: 'Pipeline Velocity',
    description:
      'End-to-end capture, qualification, and automated CRM nurturing systems that respond in under 30 seconds so zero leads go cold.',
    to: '/services/ai-automation',
  },
  {
    title: 'Software Development',
    tag: 'Custom CRM & ERP',
    description:
      'Bespoke CRM pipelines, inventory management, billing, and enterprise operations dashboards tailored to your exact workflows.',
    to: '/services/crm-erp',
  },
  {
    title: 'App Development',
    tag: 'iOS, Android & SaaS',
    description:
      'Scalable cross-platform mobile apps and cloud-native SaaS portals designed for smooth UX, speed, and enterprise reliability.',
    to: '/services/web-development',
  },
];

const specializedLinks: Record<string, string> = {
  'Web App Development': '/services/web-development',
  'Creative Branding': '/contact',
  'Data Analytics': '/services/crm-erp',
};

export const Services: React.FC = () => {
  return (
    <div className="cws-page">
      <SEO
        title="Business Growth Services in India | Emrald Technologies"
        description="Explore Emrald Technologies's core services — Digital Marketing, AI Automation, Web Development, and CRM & ERP Development — plus 25 metro market plans across India."
        path="/services"
      />
      <section className="cws-hero" aria-labelledby="cws-hero-heading">
        <div className="cws-hero-inner">
          <p className="cws-eyebrow">Services</p>
          <h1 id="cws-hero-heading">One connected system for demand, sales, and operations</h1>
          <p className="cws-hero-description">
            Choose a core capability or browse a city page built around the market, industries, and buyer journey in your
            region. Emrald Technologies delivers remotely across India and does not claim a local office where one is not listed.
          </p>
        </div>
      </section>

      <main className="cws-main">
        <nav className="cws-breadcrumb" aria-label="Breadcrumb">
          <Link to="/"><Home size={15} aria-hidden="true" />Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Services</span>
        </nav>

        <section className="cws-core-grid" aria-label="Core services">
          {coreServices.map((service, index) => (
            <SpotlightCard
              as={Link}
              className="cws-core-card"
              to={service.to}
              key={service.to}
              glowSize={260}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  background: 'rgba(0, 143, 91, 0.14)',
                  border: '1px solid rgba(0, 143, 91, 0.35)',
                  color: '#008f5b',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                {service.tag}
              </span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <span className="cws-core-link">
                Explore service <ArrowRight size={17} aria-hidden="true" />
              </span>
              <span className="cws-core-index" aria-hidden="true">0{index + 1}</span>
            </SpotlightCard>
          ))}
        </section>

        <section
          aria-label="Engineering & AI visual showcase"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '20px',
            margin: '36px 0',
          }}
        >
          <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', position: 'relative', aspectRatio: '16 / 9' }}>
            <img
              src="/images/services/ai-systems.jpg"
              alt="Emrald Technologies AI automation and cloud architecture"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              loading="lazy"
            />
            <div style={{ position: 'absolute', inset: 'auto 0 0 0', padding: '18px 20px', background: 'linear-gradient(180deg, transparent, rgba(5,5,5,0.88))' }}>
              <strong style={{ color: '#45eb9c', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>AI Infrastructure</strong>
              <p style={{ color: '#ffffff', margin: '4px 0 0', fontWeight: 700, fontSize: '1rem' }}>24/7 WhatsApp, Voice &amp; Lead Workflows</p>
            </div>
          </div>
          <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', position: 'relative', aspectRatio: '16 / 9' }}>
            <img
              src="/images/services/web-engineering.jpg"
              alt="Emrald Technologies full-stack web and CRM engineering"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              loading="lazy"
            />
            <div style={{ position: 'absolute', inset: 'auto 0 0 0', padding: '18px 20px', background: 'linear-gradient(180deg, transparent, rgba(5,5,5,0.88))' }}>
              <strong style={{ color: '#45eb9c', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Full-Stack Delivery</strong>
              <p style={{ color: '#ffffff', margin: '4px 0 0', fontWeight: 700, fontSize: '1rem' }}>High-Converting Websites &amp; Custom CRM/ERP</p>
            </div>
          </div>
        </section>

        <section className="cws-specialized" id="specialized" aria-labelledby="cws-specialized-heading">
          <div className="cws-markets-intro">
            <p className="cws-eyebrow">Specialized Solutions</p>
            <h2 id="cws-specialized-heading">Focused capabilities for product, brand, and data teams</h2>
            <p>
              Alongside our four core pillars, we deliver tailored web applications, brand design systems, and
              operational analytics dashboards that plug directly into your growth stack.
            </p>
          </div>
          <div className="cws-specialized-grid">
            {specializedServices.map((item) => (
              <Link className="cws-specialized-card" to={specializedLinks[item.title] || '/contact'} key={item.title}>
                <span className="cws-specialized-icon"><Layers size={20} aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="cws-core-link">
                  Discuss scope <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="cws-markets" aria-labelledby="cws-markets-heading">
          <div className="cws-markets-intro">
            <p className="cws-eyebrow">25 Metro Markets</p>
            <h2 id="cws-markets-heading">City-specific service planning without fake local-office claims</h2>
            <p>
              Each page includes market-specific context, relevant industry priorities, a practical delivery plan,
              measurement criteria, and links back to the main service. This gives buyers useful local context while
              keeping the service scope transparent.
            </p>
          </div>
          <div className="cws-market-list">
            {metroMarkets.map((market) => (
              <article className="cws-market-card" key={market.slug}>
                <div className="cws-market-title">
                  <MapPin size={27} aria-hidden="true" />
                  <div>
                    <h3>{market.name}</h3>
                    <p>{market.region}</p>
                  </div>
                </div>
                <p className="cws-market-description">{market.description}</p>
                <div className="cws-market-links">
                  {marketServiceLinks.map((service) => (
                    <Link key={service.slug} to={getCityServicePath(market.slug, service.slug)}>
                      {service.title} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <TrustGuarantees />
    </div>
  );
};

export default Services;
