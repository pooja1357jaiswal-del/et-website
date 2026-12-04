import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Home as HomeIcon, PhoneCall, ShieldCheck, TrendingUp, Users, Workflow } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { MediaWithFallback } from '../components/ui/MediaWithFallback';
import { CTASection } from '../components/sections/CTASection';
import { SEO } from '../components/seo/SEO';

const pillars = [
  {
    icon: Clock3,
    number: '01',
    title: 'Speed That Beats Any Agency',
    description:
      'AI chatbots live in 7 days. Landing pages in 48 hours. CRM deployments in 2–3 weeks. We move fast because slow delivery costs you leads.',
  },
  {
    icon: Workflow,
    number: '02',
    title: 'Full-Stack, All Under One Roof',
    description:
      'No juggling 4 different vendors. CircuitWave handles AI, CRM, website, and marketing — one team, one strategy, zero gaps.',
  },
  {
    icon: TrendingUp,
    number: '03',
    title: 'ROI-First, Not Vanity-First',
    description:
      "We don't sell you a pretty website. We build revenue machines tracked by leads generated, cost per lead, conversion rate, and ROI.",
  },
];

export const About: React.FC = () => {
  return (
    <div>
      <SEO
        title="About Us | CircuitWave Solutions LLP"
        description="Learn how CircuitWave Solutions LLP combines AI automation, CRM/ERP software, web engineering, and digital marketing under one roof."
        path="/about"
      />
      <section className="cw-page-hero">
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Us</span>
          </nav>

          <div style={{ maxWidth: '860px' }}>
            <p className="font-eyebrow" style={{ marginBottom: 14 }}>Who We Are</p>
            <h1 className="font-display" style={{ marginBottom: 18 }}>
              We Build Systems That <span style={{ color: '#050505' }}>Generate Revenue</span> — Not Just Websites
            </h1>
            <p className="font-body-large" style={{ color: '#777777', marginBottom: 28, maxWidth: '750px' }}>
              CircuitWave Solutions LLP is India&apos;s AI-first business growth agency. Every project we take on is
              engineered with one goal: more leads, more revenue, and less manual work.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button to="/team" size="lg" icon={<Users size={18} aria-hidden="true" />} iconPosition="left">
                Meet the Team
              </Button>
              <Button href={SITE_CONFIG.strategyCallUrl} variant="secondary" size="lg" icon={<PhoneCall size={18} aria-hidden="true" />} iconPosition="left">
                Book Free Strategy Call
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          <div>
            <p className="font-eyebrow" style={{ marginBottom: 12 }}>Our Story &amp; Operating Model</p>
            <h2
              style={{
                fontFamily: 'var(--font-family-serif)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 500,
                lineHeight: 1.16,
                letterSpacing: '-0.03em',
                color: '#777777',
                marginBottom: 18,
              }}
            >
              One connected digital operation instead of <span style={{ color: '#050505' }}>4 disconnected vendors</span>
            </h2>
            <p style={{ color: '#777777', fontSize: '1.02rem', lineHeight: 1.72, marginBottom: 16 }}>
              Most Indian businesses struggle because their website developer, ad agency, CRM setup, and WhatsApp follow-up
              do not talk to each other. Leads arrive from ads, wait hours for a manual reply, and fall through the cracks.
            </p>
            <p style={{ color: '#777777', fontSize: '1.02rem', lineHeight: 1.72, marginBottom: 24 }}>
              CircuitWave delivers remotely across India&apos;s 25 major metro markets and international clients — uniting
              AI automation, custom CRM/ERP software, high-converting web platforms, and performance marketing into one
              accountable engineering system.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
              <Link to="/services" style={{ color: '#050505', fontWeight: 740, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Explore Services &amp; 25 Metro Markets <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/team" style={{ color: '#050505', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                How Our Team Works <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            style={{
              padding: '30px',
              borderRadius: '24px',
              background: '#FFFFFF',
              border: '1px solid #D9D9D9',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '14px',
            }}
          >
            {[
              ['52+', 'Projects Delivered'],
              ['38+', 'Clients Across India & Abroad'],
              ['181+', 'Hrs Automated Monthly'],
              ['148+', 'Support Tickets Resolved'],
            ].map(([val, lbl]) => (
              <div
                key={lbl}
                style={{
                  padding: '20px',
                  borderRadius: '16px',
                  background: '#ffffff',
                  border: '1px solid #D9D9D9',
                }}
              >
                <strong style={{ display: 'block', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#050505', lineHeight: 1.1 }}>
                  {val}
                </strong>
                <span style={{ display: 'block', marginTop: 8, color: '#777777', fontSize: '0.84rem', fontWeight: 600 }}>
                  {lbl}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section warmBackground>
        <SectionHeading
          eyebrow="Why CircuitWave"
          title="Three Principles Behind"
          gradientTitle="Every Engagement"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.number} className="cw-surface-card" style={{ padding: '28px', position: 'relative' }}>
                <span style={{ position: 'absolute', top: 24, right: 24, color: '#D9D9D9', fontWeight: 850, fontSize: '1.1rem' }}>
                  {pillar.number}
                </span>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', marginBottom: 18 }}>
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 style={{ fontSize: '1.22rem', fontWeight: 760, color: '#050505', marginBottom: 10 }}>{pillar.title}</h3>
                <p style={{ color: '#777777', fontSize: '0.95rem', lineHeight: 1.65, margin: 0 }}>{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section>
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#777777', fontWeight: 750, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
            <ShieldCheck size={18} aria-hidden="true" /> Verified &amp; Recognized
          </div>
          <h2 className="font-h3" style={{ fontSize: '1.55rem', marginBottom: 24 }}>
            Trusted across BusinessFirms, Trustpilot &amp; Crunchbase
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 28 }}>
            <a href={SITE_CONFIG.businessFirmsUrl} target="_blank" rel="noreferrer">
              <MediaWithFallback
                src={SITE_CONFIG.businessFirmsBadgeUrl}
                alt="BusinessFirms certification badge"
                fallbackLabel="BusinessFirms Certified"
                style={{ width: 148, height: 'auto', display: 'block' }}
                loading="lazy"
              />
            </a>
            <a
              href={SITE_CONFIG.trustpilotUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '12px 22px',
                borderRadius: 14,
                background: '#050505',
                color: '#ffffff',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              <MediaWithFallback
                src={SITE_CONFIG.trustpilotLogoUrl}
                alt="Trustpilot"
                fallbackLabel="Trustpilot Reviews"
                fallbackVariant="dark-inline"
                style={{ height: 24, width: 'auto' }}
              />
            </a>
            <a
              href={SITE_CONFIG.crunchbaseUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '12px 22px',
                borderRadius: 14,
                background: '#FFFFFF',
                border: '1px solid #D9D9D9',
                color: '#050505',
                fontWeight: 750,
              }}
            >
              Crunchbase Profile →
            </a>
          </div>
        </div>
      </Section>

      <CTASection />
    </div>
  );
};
