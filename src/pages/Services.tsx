import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Layers, MapPin } from 'lucide-react';
import { metroMarkets, marketServiceLinks, getCityServicePath } from '../data/marketsData';
import { specializedServices } from '../data/services';
import { SEO } from '../components/seo/SEO';
import './Services.css';

const coreServices = [
  {
    title: 'Digital Marketing Agency',
    description:
      'We connect search demand, paid media, landing pages, tracking, and lead follow-up into one measurable acquisition system.',
    to: '/services/digital-marketing',
  },
  {
    title: 'AI Automation Company',
    description:
      'We automate repetitive customer, sales, and operations work without forcing your team to replace the systems it already relies on.',
    to: '/services/ai-automation',
  },
  {
    title: 'Web Development Company',
    description:
      'We build fast, accessible, search-ready websites that explain the offer clearly and turn high-intent visits into enquiries.',
    to: '/services/web-development',
  },
  {
    title: 'CRM & ERP Development Company',
    description:
      'We give sales and operations teams one dependable system for leads, follow-ups, inventory, workflows, and decision-ready reporting.',
    to: '/services/crm-erp',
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
        title="Business Growth Services in India | CircuitWave"
        description="Explore CircuitWave's core services — Digital Marketing, AI Automation, Web Development, and CRM & ERP Development — plus 25 metro market plans across India."
        path="/services"
      />
      <section className="cws-hero" aria-labelledby="cws-hero-heading">
        <div className="cws-hero-inner">
          <p className="cws-eyebrow">Services</p>
          <h1 id="cws-hero-heading">One connected system for demand, sales, and operations</h1>
          <p className="cws-hero-description">
            Choose a core capability or browse a city page built around the market, industries, and buyer journey in your
            region. CircuitWave delivers remotely across India and does not claim a local office where one is not listed.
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
            <Link className="cws-core-card" to={service.to} key={service.to}>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <span className="cws-core-link">
                Explore the core service <ArrowRight size={17} aria-hidden="true" />
              </span>
              <span className="cws-core-index" aria-hidden="true">0{index + 1}</span>
            </Link>
          ))}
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
    </div>
  );
};

export default Services;
