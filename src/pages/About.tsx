import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Home as HomeIcon, PhoneCall, ShieldCheck, TrendingUp, Users, Workflow } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { CTASection } from '../components/sections/CTASection';
import { TrustGuarantees } from '../components/sections/TrustGuarantees';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { SEO } from '../components/seo/SEO';

const pillars = [
  {
    icon: Clock3,
    number: '01',
    title: 'Speed That Beats Any Company',
    description:
      'AI chatbots live in 7 days. Landing pages in 48 hours. CRM deployments in 2–3 weeks. We move fast because slow delivery costs you leads.',
  },
  {
    icon: Workflow,
    number: '02',
    title: 'Full-Stack, All Under One Roof',
    description:
      'No juggling 4 different vendors. Emrald Technologies handles AI, CRM, website, and marketing — one team, one strategy, zero gaps.',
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
        title="About Us | Emrald Technologies"
        description="Learn how Emrald Technologies combines AI automation, CRM/ERP software, web engineering, and digital marketing under one roof."
        path="/about"
      />
      <section className="cw-page-hero" style={{ backgroundImage: "url('/images/about/about-studio.jpg')" }}>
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
            <p className="font-body-large" style={{ color: '#050505', marginBottom: 28, maxWidth: '750px' }}>
              Emrald Technologies creates intelligent digital solutions that empower businesses to operate smarter and
              grow stronger. We combine purposeful technology, seamless digital experiences, and intelligent automation
              to streamline operations and support sustainable business growth.
              <br /><br />
              From high-performance websites and applications to AI-powered workflows, WhatsApp automation, Voice Agents,
              digital marketing, and custom software, we bring technology together into a connected digital ecosystem
              designed to enhance efficiency, elevate customer engagement, and drive business growth.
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
                color: '#050505',
                marginBottom: 18,
              }}
            >
              One connected digital operation instead of <span style={{ color: '#050505' }}>4 disconnected vendors</span>
            </h2>
            <p style={{ color: '#050505', fontSize: '1.02rem', lineHeight: 1.72, marginBottom: 16 }}>
              Most Indian businesses struggle because their website developer, ad agency, CRM setup, and WhatsApp follow-up
              do not talk to each other. Leads arrive from ads, wait hours for a manual reply, and fall through the cracks.
            </p>
            <p style={{ color: '#050505', fontSize: '1.02rem', lineHeight: 1.72, marginBottom: 24 }}>
              Emrald Technologies delivers remotely across India&apos;s 25 major metro markets and international clients — uniting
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

          <div style={{ display: 'grid', gap: '18px' }}>
            <div style={{ borderRadius: '22px', overflow: 'hidden', border: '1px solid #D9D9D9', aspectRatio: '16 / 9' }}>
              <img
                src="/images/about/about-studio.jpg"
                alt="Emrald Technologies engineering and digital strategy studio"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                loading="lazy"
              />
            </div>
            <div
              style={{
                padding: '24px',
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
                    padding: '18px',
                    borderRadius: '16px',
                    background: '#ffffff',
                    border: '1px solid #D9D9D9',
                  }}
                >
                  <strong style={{ display: 'block', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#008f5b', lineHeight: 1.1 }}>
                    <AnimatedCounter value={val} />
                  </strong>
                  <span style={{ display: 'block', marginTop: 8, color: '#050505', fontSize: '0.84rem', fontWeight: 600 }}>
                    {lbl}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section warmBackground>
        <SectionHeading
          eyebrow="Why Emrald Technologies"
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
                <p style={{ color: '#050505', fontSize: '0.95rem', lineHeight: 1.65, margin: 0 }}>{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section>
        <div style={{ maxWidth: 980, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#008f5b', fontWeight: 800, fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
              <ShieldCheck size={18} aria-hidden="true" /> Executive Delivery Standard
            </div>
            <h2 className="font-h3" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', color: '#050505', marginBottom: 12 }}>
              Built for Businesses That Demand Measurable Growth
            </h2>
            <p style={{ color: '#050505', fontSize: '1.02rem', maxWidth: 680, margin: '0 auto', lineHeight: 1.68 }}>
              Every engagement with Emrald Technologies is backed by transparent milestones, direct founder
              oversight, and production-grade engineering built to scale with your revenue.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
            {[
              ['7 Days', 'Rapid AI & WhatsApp Bot Launch', 'Move from discovery to live lead-capturing automation in one sprint.'],
              ['100% IP', 'Full Source Code Ownership', 'Every repository, workflow, and design asset belongs strictly to your business.'],
              ['24/7 SLA', 'Dedicated Production Support', 'Continuous uptime monitoring and direct WhatsApp escalation for your team.'],
              ['3x ROI', 'Conversion-Engineered Systems', 'Websites, CRM pipelines, and campaigns unified around qualified revenue.'],
            ].map(([stat, title, desc]) => (
              <article
                key={title}
                className="cw-surface-card"
                style={{
                  padding: '24px',
                  borderColor: 'rgba(0, 143, 91, 0.24)',
                  background: 'linear-gradient(160deg, #ffffff, #f2fbf6)',
                }}
              >
                <strong style={{ display: 'block', fontSize: '1.6rem', fontWeight: 850, color: '#008f5b', marginBottom: 6 }}>
                  {stat}
                </strong>
                <h3 style={{ fontSize: '1.06rem', fontWeight: 800, color: '#050505', marginBottom: 8 }}>{title}</h3>
                <p style={{ margin: 0, color: '#050505', fontSize: '0.92rem', lineHeight: 1.6 }}>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <TrustGuarantees />

      <CTASection />
    </div>
  );
};
