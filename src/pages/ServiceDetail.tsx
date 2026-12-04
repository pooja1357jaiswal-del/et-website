import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Database,
  Home as HomeIcon,
  Layers,
  MessageCircle,
  Monitor,
  PhoneCall,
  TrendingUp,
  X,
} from 'lucide-react';
import { servicesData } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { BeforeAfterCard } from '../components/cards/BeforeAfterCard';
import { FAQSection } from '../components/sections/FAQSection';
import { CTASection } from '../components/sections/CTASection';
import { SEO } from '../components/seo/SEO';

const iconMap = {
  Cpu: Bot,
  Database: Database,
  Layout: Monitor,
  TrendingUp: TrendingUp,
};

const renderServiceSpecialtyBlock = (slug: string) => {
  if (slug === 'ai-automation') {
    return (
      <Section>
        <SectionHeading
          eyebrow="Automation Channels"
          title="AI Voice & Messaging"
          gradientTitle="Built for 24/7 Conversion"
          description="Deployed on n8n, OpenAI, and WhatsApp Business API — most core bots go live within 7 days."
          align="left"
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '20px',
          }}
        >
          <article className="cw-surface-card" style={{ padding: '28px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', marginBottom: 16 }}>
              <PhoneCall size={22} aria-hidden="true" />
            </div>
            <h3 style={{ fontSize: '1.28rem', fontWeight: 760, color: '#050505', marginBottom: 8 }}>
              AI Live Calling Agent
            </h3>
            <p style={{ color: '#050505', fontSize: '0.95rem', marginBottom: 16 }}>
              Voice agent that answers calls, qualifies leads, and books meetings with natural conversation.
            </p>
            <ul style={{ listStyle: 'none', display: 'grid', gap: 10 }}>
              {[
                'Custom intent flows and knowledge grounding',
                'Call summaries and CRM handoff',
                'Analytics and iteration for higher conversion',
              ].map((pt) => (
                <li key={pt} style={{ display: 'flex', gap: 8, color: '#050505', fontSize: '0.9rem' }}>
                  <Check size={16} color="#050505" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="cw-surface-card" style={{ padding: '28px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', marginBottom: 16 }}>
              <MessageCircle size={22} aria-hidden="true" />
            </div>
            <h3 style={{ fontSize: '1.28rem', fontWeight: 760, color: '#050505', marginBottom: 8 }}>
              Chatbots for WhatsApp &amp; Instagram DM
            </h3>
            <p style={{ color: '#050505', fontSize: '0.95rem', marginBottom: 16 }}>
              Smart chatbots that handle FAQs, capture leads, and route to human support when needed.
            </p>
            <ul style={{ listStyle: 'none', display: 'grid', gap: 10 }}>
              {[
                'WhatsApp Business & Instagram API integrations',
                'Automated flows, templates, and persistent context',
                'Notifications and analytics dashboards',
              ].map((pt) => (
                <li key={pt} style={{ display: 'flex', gap: 8, color: '#050505', fontSize: '0.9rem' }}>
                  <Check size={16} color="#050505" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>
    );
  }

  if (slug === 'crm-erp') {
    const modules = [
      { title: 'Sales Pipeline & Lead Tracking', desc: 'Custom deal stages, instant lead routing, and automated follow-up reminders so no enquiry slips.' },
      { title: 'Inventory & Warehouse Control', desc: 'Track stock levels, raw materials, purchase orders, and dispatch status in real time.' },
      { title: 'Billing, Invoicing & HR', desc: 'Automate recurring invoices, payment status alerts, approvals, and team operational workflows.' },
      { title: 'Executive Reporting Dashboard', desc: 'Live revenue visibility, team conversion metrics, and exception alerts in one unified portal.' },
    ];
    return (
      <Section>
        <SectionHeading
          eyebrow="Unified Operations"
          title="One Dashboard for"
          gradientTitle="Sales, Inventory, Billing & Reporting"
          description="Built around your exact Indian business workflow without recurring per-seat SaaS bloat. Typical deployment in 2–4 weeks."
          align="left"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px' }}>
          {modules.map((mod, idx) => (
            <article key={mod.title} className="cw-surface-card" style={{ padding: '24px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#050505', letterSpacing: '0.08em' }}>
                MODULE 0{idx + 1}
              </span>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 760, color: '#050505', margin: '8px 0 8px' }}>{mod.title}</h3>
              <p style={{ color: '#050505', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{mod.desc}</p>
            </article>
          ))}
        </div>
      </Section>
    );
  }

  if (slug === 'web-development') {
    const deliverables = [
      { label: 'Conversion Landing Pages', timing: 'From 48 hrs • Starting ₹15,000', desc: 'Built for paid campaigns and WhatsApp/consultation lead capture with fast mobile paint.' },
      { label: 'Corporate & B2B Websites', timing: '2–3 Weeks', desc: 'SEO-structured React & Next.js websites built to explain your offer clearly and rank on Google.' },
      { label: 'Custom Web Apps & SaaS Portals', timing: 'Scoped by Architecture', desc: 'Full-stack React, TypeScript, and React Native products with API integrations and clean code ownership.' },
    ];
    return (
      <Section>
        <SectionHeading
          eyebrow="Engineering Deliverables"
          title="Built for Speed, Search &"
          gradientTitle="Lead Conversion"
          description="From rapid landing pages to full SaaS platforms — engineered with React, Next.js, and React Native."
          align="left"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {deliverables.map((item) => (
            <article key={item.label} className="cw-surface-card" style={{ padding: '26px', background: '#FFFFFF', borderColor: '#D9D9D9' }}>
              <Badge variant="green">{item.timing}</Badge>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 760, color: '#050505', margin: '14px 0 8px' }}>{item.label}</h3>
              <p style={{ color: '#050505', fontSize: '0.94rem', lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
            </article>
          ))}
        </div>
      </Section>
    );
  }

  const funnelStages = [
    { step: '01', title: 'Awareness & Search Intent', desc: 'Technical SEO, Google Search Ads, and Meta Ads targeting buyers actively looking for your service.' },
    { step: '02', title: 'Conversion Landing Page', desc: 'Fast-loading pages matched to the exact ad offer, designed for enquiry and booking clarity.' },
    { step: '03', title: 'WhatsApp & CRM Nurture', desc: 'Instant automated acknowledgement and qualification so leads never go cold while waiting for a callback.' },
    { step: '04', title: 'Attribution & Sale', desc: 'Meta CAPI and Google offline conversion tracking feeding real deal quality back into ad optimization.' },
  ];

  return (
    <Section>
      <SectionHeading
        eyebrow="Full-Funnel Strategy"
        title="Awareness → Lead Capture →"
        gradientTitle="WhatsApp Nurture → Sale"
        description="We connect paid acquisition, SEO, landing pages, and automated follow-up into one measurable revenue loop."
        align="left"
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '18px' }}>
        {funnelStages.map((stage) => (
          <article key={stage.step} className="cw-surface-card" style={{ padding: '24px' }}>
            <div style={{ fontSize: '1.35rem', fontWeight: 850, color: '#050505', marginBottom: '8px' }}>{stage.step}</div>
            <h3 style={{ fontSize: '1.12rem', fontWeight: 760, color: '#050505', marginBottom: '8px' }}>{stage.title}</h3>
            <p style={{ color: '#050505', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{stage.desc}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};

export const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const IconComponent = iconMap[service.iconName];
  const relatedServices = servicesData.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <SEO
        title={`${service.title} | Emrald Technologies Services`}
        description={service.description}
        path={`/services/${service.slug}`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.description,
          provider: {
            '@type': 'Organization',
            name: SITE_CONFIG.legalName,
            url: 'https://emraldtechnologies.vercel.app',
          },
          areaServed: 'India',
        }}
      />
      {/* Hero */}
      <section className="cw-page-hero">
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div style={{ maxWidth: '860px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <Badge variant="green">Service {service.number}</Badge>
              <Badge variant="outline">{service.badgeText}</Badge>
            </div>

            <h1 className="font-display" style={{ marginBottom: '18px' }}>
              {service.title}
            </h1>

            <p className="font-body-large" style={{ color: '#050505', marginBottom: '28px', maxWidth: '740px' }}>
              {service.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Button href={SITE_CONFIG.strategyCallUrl} size="lg" icon={<PhoneCall size={18} aria-hidden="true" />} iconPosition="left">
                Book Free Strategy Call
              </Button>
              <Button to="/contact" variant="secondary" size="lg" icon={<ArrowRight size={18} aria-hidden="true" />}>
                Request Custom Scope
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Service Introduction & Problems Solved */}
      <Section warmBackground>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '32px',
            alignItems: 'start',
          }}
        >
          <div className="cw-surface-card" style={{ padding: '30px' }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', marginBottom: 18 }}>
              <IconComponent size={26} aria-hidden="true" />
            </div>
            <p className="font-eyebrow" style={{ marginBottom: 10 }}>Service Overview</p>
            <h2 className="font-h3" style={{ fontSize: '1.5rem', marginBottom: 12 }}>
              Why businesses choose Emrald Technologies for {service.title}
            </h2>
            <p style={{ color: '#050505', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: 16 }}>
              {service.shortDescription}
            </p>
            <Link to="/case-studies" style={{ color: '#050505', fontWeight: 730, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              See real client results <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div>
            <p className="font-eyebrow" style={{ marginBottom: 10 }}>Problems We Solve</p>
            <h2 className="font-h3" style={{ fontSize: '1.55rem', marginBottom: 18 }}>
              Common bottlenecks this system eliminates
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {service.problemsSolved.map((problem) => (
                <div
                  key={problem}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    padding: '16px 18px',
                    borderRadius: '15px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #D9D9D9',
                    boxShadow: '0 6px 18px rgba(119, 119, 119, 0.035)',
                  }}
                >
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      flexShrink: 0,
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      color: '#050505',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <X size={15} aria-hidden="true" />
                  </span>
                  <p style={{ margin: 0, color: '#050505', fontSize: '0.95rem', lineHeight: 1.55 }}>{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Distinct Service Specialty Block */}
      {renderServiceSpecialtyBlock(service.slug)}

      {/* Features & Capabilities */}
      <Section warmBackground>
        <SectionHeading
          eyebrow="Capabilities"
          title="What We Engineer into"
          gradientTitle="Every System"
          align="left"
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '18px',
          }}
        >
          {service.features.map((feature) => (
            <div
              key={feature}
              className="cw-surface-card"
              style={{
                padding: '22px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px',
              }}
            >
              <span
                style={{
                  color: '#050505',
                  padding: '6px',
                  borderRadius: '10px',
                  backgroundColor: '#FFFFFF',
                  flexShrink: 0,
                }}
              >
                <CheckCircle2 size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: '1.02rem', color: '#050505', marginBottom: 4 }}>
                  {feature}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#050505', margin: 0 }}>
                  Custom-configured around your team workflow, tracking, and conversion goals.
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Before / After Operational Transformation */}
      <Section containerSize="narrow">
        <SectionHeading
          eyebrow="Operational Impact"
          title="Before & After"
          gradientTitle="Implementation"
          description="How day-to-day execution changes once your workflow is connected end-to-end."
          align="left"
        />
        <BeforeAfterCard
          beforeText={service.beforeAfter.before}
          afterText={service.beforeAfter.after}
        />
      </Section>

      {/* 5-Step Methodology */}
      <Section warmBackground>
        <SectionHeading
          eyebrow="Our Process"
          title="How We Deliver"
          gradientTitle={service.title}
          align="left"
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '16px',
          }}
        >
          {service.methodology.map((m) => (
            <article
              key={m.step}
              className="cw-surface-card"
              style={{ padding: '22px', borderColor: '#D9D9D9' }}
            >
              <div style={{ fontSize: '1.45rem', fontWeight: 850, color: '#050505', marginBottom: 8 }}>
                {m.step}
              </div>
              <h3 style={{ fontSize: '1.06rem', fontWeight: 750, color: '#050505', marginBottom: 6 }}>
                {m.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#050505', lineHeight: 1.6, margin: 0 }}>
                {m.desc}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* FAQs */}
      <FAQSection customFaqs={service.faqs} />

      {/* Related Services */}
      <Section warmBackground>
        <SectionHeading
          eyebrow="Connected Capabilities"
          title="Explore Related"
          gradientTitle="Services"
          description="Combine services under one roof so your marketing, website, CRM, and AI automation work as one system."
          align="left"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
          {relatedServices.map((rel) => (
            <Link
              key={rel.id}
              to={`/services/${rel.slug}`}
              className="cw-surface-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#050505', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                  <Layers size={15} aria-hidden="true" />
                  <span>{rel.badgeText}</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 760, color: '#050505', marginBottom: 8 }}>{rel.title}</h3>
                <p style={{ color: '#050505', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: 16 }}>
                  {rel.shortDescription}
                </p>
              </div>
              <span style={{ color: '#050505', fontWeight: 730, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Explore {rel.title} <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <CTASection />
    </div>
  );
};
