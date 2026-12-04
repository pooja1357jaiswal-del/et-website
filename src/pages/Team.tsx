import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Code2, Home as HomeIcon, PhoneCall, TrendingUp } from 'lucide-react';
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
  {
    icon: PhoneCall,
    title: 'Voice Calling Agent',
    description:
      'Natural-sounding AI voice agents that answer inbound enquiries, qualify prospects, and book confirmed strategy calls 24/7 with CRM sync.',
    stack: ['Retell AI', 'OpenAI Realtime', 'CRM Sync'],
  },
];

export const Team: React.FC = () => {
  return (
    <div>
      <SEO
        title="Meet the Team | Emrald Technologies"
        description="Meet Emrald Technologies's cross-functional engineering, AI automation, and growth strategy team led by Lead Developer Sandeep Kumar."
        path="/team"
      />
      <section className="cw-page-hero" style={{ backgroundImage: "url('/images/contact/consultation.jpg')" }}>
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
            <p className="font-body-large" style={{ color: '#050505', marginBottom: 28, maxWidth: '750px' }}>
              Emrald Technologies operates as a compact, cross-functional technology company combining designers, full-stack developers, and
              growth strategists with modern AI engineering workflows so you get one unified team instead of 4 vendors.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={SITE_CONFIG.strategyCallUrl} size="lg" icon={<PhoneCall size={18} aria-hidden="true" />} iconPosition="left">
                Talk to Our Team
              </Button>
              <Button to="/about" variant="secondary" size="lg" icon={<ArrowRight size={18} aria-hidden="true" />}>
                About Emrald Technologies
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Section warmBackground>
        <SectionHeading
          eyebrow="Executive &amp; Engineering Leadership"
          title="Engineered for Scale."
          gradientTitle="Built on Trust."
          description="Every Emrald Technologies engagement is led directly by our Founders — combining strategic vision, enterprise engineering, and direct accountability."
          align="left"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '28px' }}>
          <article
            className="cw-surface-card"
            style={{
              padding: '0',
              borderColor: '#D9D9D9',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ position: 'relative', aspectRatio: '4 / 4.1', background: '#070b0a', overflow: 'hidden' }}>
              <img
                src="/images/team/leadership-portrait.png"
                alt="Founder and CEO of Emrald Technologies"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
                loading="lazy"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 'auto 0 0 0',
                  padding: '32px 24px 18px',
                  background: 'linear-gradient(180deg, transparent 0%, rgba(5, 5, 5, 0.94) 72%)',
                }}
              >
                <Badge variant="green">Founder &amp; CEO</Badge>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', marginTop: 8, marginBottom: 2 }}>
                  Founder &amp; Chief Executive Officer
                </h3>
                <p style={{ margin: 0, color: '#45eb9c', fontSize: '0.92rem', fontWeight: 600 }}>
                  Vision, Client Strategy &amp; Luxury Digital Growth
                </p>
              </div>
            </div>
            <div style={{ padding: '24px 26px 28px', flex: 1 }}>
              <p style={{ color: '#050505', fontSize: '0.98rem', lineHeight: 1.7, margin: 0 }}>
                Leads client strategy, executive partnerships, and brand architecture across Emrald Technologies —
                ensuring every website, AI system, and automation workflow builds lasting trust and measurable
                revenue growth.
              </p>
            </div>
          </article>

          <article className="cw-surface-card" style={{ padding: '32px', borderColor: '#D9D9D9', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <div
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #050505, #008f5b)',
                    color: '#ffffff',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  SK
                </div>
                <div>
                  <Badge variant="green">Co-Founder</Badge>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#050505', marginTop: 8 }}>
                    Sandeep Kumar
                  </h3>
                  <p style={{ margin: 0, color: '#008f5b', fontSize: '0.94rem', fontWeight: 700 }}>
                    Co-Founder &amp; Chief Technology Architect
                  </p>
                </div>
              </div>
              <p style={{ color: '#050505', fontSize: '0.98rem', lineHeight: 1.7, margin: 0 }}>
                Architects full-stack web platforms, custom CRM/ERP infrastructure, AI Voice Calling Agents, and
                WhatsApp automation pipelines across React, Next.js, TypeScript, and cloud infrastructure — built for
                speed, security, and long-term scale.
              </p>
            </div>
            <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid #EAEAEA', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', fontSize: '0.88rem', color: '#008f5b', fontWeight: 750 }}>
              <span>52+ Systems Shipped</span>
              <span>99.9% Uptime Architecture</span>
            </div>
          </article>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Capabilities Under One Roof"
          title="Four Specialized"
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
                <p style={{ color: '#050505', fontSize: '0.93rem', lineHeight: 1.65, marginBottom: 16 }}>{pod.description}</p>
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
