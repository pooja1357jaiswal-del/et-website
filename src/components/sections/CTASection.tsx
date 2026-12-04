import React from 'react';
import { PhoneCall, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../layout/Container';
import { SITE_CONFIG } from '../../data/siteConfig';

export const CTASection: React.FC = () => {
  return (
    <section
      style={{
        position: 'relative',
        padding: 'clamp(72px, 9vw, 118px) 0',
        overflow: 'hidden',
        background: 'linear-gradient(115deg, #050505 0%, #050505 47%, #050505 100%)',
        color: '#ffffff',
        textAlign: 'center',
      }}
    >
      <Container style={{ position: 'relative', zIndex: 1 }}>
        <p
          style={{
            margin: '0 0 14px',
            color: '#ffffff',
            fontSize: '0.76rem',
            fontWeight: 800,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          Your next step
        </p>

        <h2
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            color: '#ffffff',
            fontSize: 'clamp(2.15rem, 5vw, 3.85rem)',
            fontWeight: 780,
            letterSpacing: '-0.04em',
            lineHeight: 1.12,
          }}
        >
          Let&apos;s Build a System That Generates <span style={{ color: '#ffffff' }}>Leads for You 24/7</span>
        </h2>

        <p
          style={{
            maxWidth: '780px',
            margin: '20px auto 0',
            color: 'rgba(255, 255, 255, 0.92)',
            fontSize: 'clamp(1rem, 1.45vw, 1.2rem)',
            lineHeight: 1.65,
          }}
        >
          Stop relying on referrals and word of mouth. CircuitWave builds AI-powered lead generation machines —
          automated, always-on, and revenue-focused. First call is free.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '13px',
            marginTop: '28px',
          }}
        >
          <a
            href={SITE_CONFIG.strategyCallUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              minHeight: '54px',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '0 24px',
              borderRadius: '999px',
              background: '#ffffff',
              color: '#050505',
              fontSize: '0.96rem',
              fontWeight: 730,
              boxShadow: '0 10px 24px rgba(5, 5, 5, 0.12)',
            }}
          >
            <PhoneCall size={17} aria-hidden="true" />
            Book Free Strategy Call
          </a>
          <Link
            to="/contact"
            style={{
              display: 'inline-flex',
              minHeight: '54px',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '0 24px',
              border: '1px solid rgba(255, 255, 255, 0.65)',
              borderRadius: '999px',
              color: '#ffffff',
              fontSize: '0.96rem',
              fontWeight: 730,
            }}
          >
            Get Free AI Audit <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <p style={{ margin: '18px 0 0', color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.82rem' }}>
          No commitment. No credit card. Just a conversation about your growth.
        </p>
      </Container>
    </section>
  );
};
