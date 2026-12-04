import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Code2, Home as HomeIcon, PhoneCall, TrendingUp, Users } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CTASection } from '../components/sections/CTASection';
import { SEO } from '../components/seo/SEO';

const deliveryPods = [
  {
    icon: Bot,
    title: 'AI Automation & Workflow Engineering',
    description:
      'Designs and ships WhatsApp Business bots, AI live calling agents, n8n pipelines, and OpenAI-powered lead qualification.',
    stack: ['n8n', 'OpenAI', 'WhatsApp Business API'],
  },
  {
    icon: Code2,
    title: 'Full-Stack Web & CRM/ERP Architecture',
    description:
      'Builds conversion-focused React & Next.js sites alongside custom CRM pipelines, inventory tracking, and ERP dashboards.',
    stack: ['React', 'Next.js', 'TypeScript', 'MongoDB', 'AWS'],
  },
  {
    icon: TrendingUp,
    title: 'Performance Marketing & RevOps',
    description:
      'Connects SEO, Google Ads, Meta Ads, server-side conversion tracking, and 30-second lead response workflows.',
    stack: ['SEO', 'Google Ads', 'Meta CAPI'],
  },
];

export const Team: React.FC = () => {
  return (
    <div>
      <SEO
        title="Meet the Team | CircuitWave Solutions LLP"
        description="Meet CircuitWave's cross-functional engineering, AI automation, and growth strategy team led by Lead Developer Sandeep Kumar."
        path="/team"
      />
      <section className="cw-page-hero">
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/about">About</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Team</span>
          </nav>

          <div style={{ maxWidth: '860px' }}>
            <p className="font-eyebrow" style={{ marginBottom: 14 }}>Our Team</p>
            <h1 className="font-display" style={{ marginBottom: 18 }}>
              Human Engineering Paired with <span style={{ color: '#050505' }}>AI-First Speed</span>
            </h1>
            <p className="font-body-large" style={{ color: '#777777', marginBottom: 28, maxWidth: '750px' }}>
              CircuitWave operates as a compact, cross-functional agency combining designers, full-stack developers, and
              growth strategists with modern AI engineering workflows so you get one unified team instead of 4 vendors.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={SITE_CONFIG.strategyCallUrl} size="lg" icon={<PhoneCall size={18} aria-hidden="true" />} iconPosition="left">
                Talk to Our Team
              </Button>
              <Button to="/about" variant="secondary" size="lg" icon={<ArrowRight size={18} aria-hidden="true" />}>
                About CircuitWave
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Section warmBackground>
        <SectionHeading
          eyebrow="Engineering Leadership"
          title="One Point of Contact."
          gradientTitle="Zero Vendor Handoff Gaps."
          description="Every engagement is led directly by our technical and growth leads — never outsourced to anonymous freelancers."
          align="left"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '24px' }}>
          <article className="cw-surface-card" style={{ padding: '30px', borderColor: '#D9D9D9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #050505, #050505)',
                  color: '#ffffff',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                SK
              </div>
              <div>
                <Badge variant="green">Technical Leadership</Badge>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#050505', marginTop: 8 }}>
                  Sandeep Kumar
                </h3>
                <p style={{ margin: 0, color: '#777777', fontSize: '0.92rem', fontWeight: 600 }}>
                  Lead Developer — Full-Stack &amp; Scalable Architecture
                </p>
              </div>
            </div>
            <p style={{ color: '#777777', fontSize: '0.95rem', lineHeight: 1.65, margin: 0 }}>
              Leads full-stack web engineering, custom CRM/ERP architecture, and AI automation pipelines across React,
              Next.js, cloud infrastructure, and API integrations.
            </p>
          </article>

          <article className="cw-surface-card" style={{ padding: '30px', borderColor: '#D9D9D9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  color: '#050505',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                <Users size={26} />
              </div>
              <div>
                <Badge variant="outline">AI-First Model</Badge>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#050505', marginTop: 8 }}>
                  Cross-Functional Delivery Pods
                </h3>
                <p style={{ margin: 0, color: '#777777', fontSize: '0.92rem', fontWeight: 600 }}>
                  Designers, Engineers &amp; Growth Strategists
                </p>
              </div>
            </div>
            <p style={{ color: '#777777', fontSize: '0.95rem', lineHeight: 1.65, margin: 0 }}>
              By pairing senior engineers with AI-assisted development and workflow tooling, our pods ship AI chatbots in
              7 days, landing pages in 48 hours, and custom CRMs in 2–3 weeks.
            </p>
          </article>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Capabilities Under One Roof"
          title="Three Specialized"
          gradientTitle="Practice Pods"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
          {deliveryPods.map((pod) => {
            const Icon = pod.icon;
            return (
              <article key={pod.title} className="cw-surface-card" style={{ padding: '26px' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', marginBottom: 16 }}>
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 style={{ fontSize: '1.18rem', fontWeight: 760, color: '#050505', marginBottom: 8 }}>{pod.title}</h3>
                <p style={{ color: '#777777', fontSize: '0.93rem', lineHeight: 1.65, marginBottom: 16 }}>{pod.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {pod.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: '#FFFFFF',
                        border: '1px solid #D9D9D9',
                        color: '#050505',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <CTASection />
    </div>
  );
};
