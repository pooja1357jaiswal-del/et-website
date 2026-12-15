import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Home as HomeIcon, MapPin, PhoneCall } from 'lucide-react';
import { metroMarkets, marketServiceLinks, getCityServicePath } from '../data/marketsData';
import { servicesData } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { FAQSection } from '../components/sections/FAQSection';
import { CTASection } from '../components/sections/CTASection';
import { SEO } from '../components/seo/SEO';

export const CityServiceDetail: React.FC = () => {
  const { citySlug, serviceSlug } = useParams<{ citySlug: string; serviceSlug: string }>();

  const market = metroMarkets.find((m) => m.slug === citySlug);
  const service = servicesData.find((s) => s.slug === serviceSlug);
  const marketLinkMeta = marketServiceLinks.find((s) => s.slug === serviceSlug);

  if (!market || !service || !marketLinkMeta) {
    return <Navigate to="/services" replace />;
  }

  const siblingServices = marketServiceLinks.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <SEO
        title={`${marketLinkMeta.title} in ${market.name} | Emrald Technologies`}
        description={`${marketLinkMeta.title} for businesses in ${market.name} (${market.region}). ${market.description}`}
        path={getCityServicePath(market.slug, service.slug)}
      />
      <section className="cw-page-hero">
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{market.name} — {marketLinkMeta.title}</span>
          </nav>

          <div style={{ maxWidth: '880px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <Badge variant="green" icon={<MapPin size={13} aria-hidden="true" />}>
                {market.name} • {market.region}
              </Badge>
              <Badge variant="outline">Remote Delivery Across India</Badge>
            </div>

            <h1 className="font-display" style={{ marginBottom: '18px' }}>
              {marketLinkMeta.title} for Businesses in <span style={{ color: '#050505' }}>{market.name}</span>
            </h1>

            <p className="font-body-large" style={{ color: '#050505', marginBottom: '18px', maxWidth: '760px' }}>
              {market.description}
            </p>

            <p style={{ fontSize: '0.9rem', color: '#050505', marginBottom: '28px', fontWeight: 600 }}>
              Transparency note: Emrald Technologies delivers remotely across {market.name} and {market.region} and does not claim a local branch office where one is not listed.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Button href={SITE_CONFIG.strategyCallUrl} size="lg" icon={<PhoneCall size={18} aria-hidden="true" />} iconPosition="left">
                Book Free Strategy Call
              </Button>
              <Button to={`/services/${service.slug}`} variant="secondary" size="lg" icon={<ArrowRight size={18} aria-hidden="true" />}>
                Explore Core {service.title}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Section warmBackground>
        <SectionHeading
          eyebrow={`${market.name} Delivery Scope`}
          title="What We Build for"
          gradientTitle={`${market.name} Teams`}
          description={service.description}
          align="left"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
          {service.features.map((feat) => (
            <div key={feat} className="cw-surface-card" style={{ padding: '22px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <CheckCircle2 size={18} color="#050505" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#050505', marginBottom: 4 }}>{feat}</h3>
                <p style={{ fontSize: '0.88rem', color: '#050505', margin: 0 }}>
                  Configured for {market.name} buyer journeys, qualification rules, and measurable ROI reporting.
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Practical Delivery Plan"
          title="Step-by-Step"
          gradientTitle="Execution & Measurement"
          align="left"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
          {service.methodology.map((step) => (
            <article key={step.step} className="cw-surface-card" style={{ padding: '22px', background: '#FFFFFF', borderColor: '#D9D9D9' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 850, color: '#050505', marginBottom: 6 }}>{step.step}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 750, color: '#050505', marginBottom: 6 }}>{step.title}</h3>
              <p style={{ fontSize: '0.88rem', color: '#050505', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      <FAQSection customFaqs={service.faqs} warmBackground />

      <Section>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 24 }}>
          <div>
            <p className="font-eyebrow" style={{ marginBottom: 6 }}>More in {market.name}</p>
            <h2 className="font-h3" style={{ fontSize: '1.5rem' }}>Other {market.name} service pages</h2>
          </div>
          <Link to="/services" style={{ color: '#050505', fontWeight: 730, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowLeft size={16} aria-hidden="true" /> All 25 Metro Markets
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          {siblingServices.map((sib) => (
            <Link
              key={sib.slug}
              to={getCityServicePath(market.slug, sib.slug)}
              className="cw-surface-card"
              style={{ padding: '22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#050505', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {market.name}
                </div>
                <strong style={{ fontSize: '1.08rem', color: '#050505' }}>{sib.title}</strong>
              </div>
              <ArrowRight size={18} color="#050505" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>

      <CTASection />
    </div>
  );
};
