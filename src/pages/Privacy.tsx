import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SEO } from '../components/seo/SEO';

export const Privacy: React.FC = () => {
  return (
    <div>
      <SEO
        title="Privacy Policy | CircuitWave Solutions LLP"
        description="How CircuitWave Solutions LLP collects, uses, and protects information shared through our website and strategy consultations."
        path="/privacy"
      />
      <section className="cw-page-hero">
        <Container size="narrow" style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Privacy Policy</span>
          </nav>
          <p className="font-eyebrow" style={{ marginBottom: 12 }}>Legal</p>
          <h1 className="font-h1" style={{ marginBottom: 14 }}>Privacy Policy</h1>
          <p className="font-body-large" style={{ color: '#777777' }}>
            How {SITE_CONFIG.legalName} collects, uses, and protects information shared through our website and strategy calls.
          </p>
        </Container>
      </section>

      <Section containerSize="narrow">
        <div style={{ display: 'grid', gap: 26, color: '#777777', lineHeight: 1.75 }}>
          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>1. Information You Share</h2>
            <p>
              When you initiate a strategy call or project inquiry via WhatsApp, email, or our contact workflow, we
              collect only the contact and project details you choose to provide (such as name, email, phone number,
              company, website, and project requirements).
            </p>
          </section>

          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>2. How We Use Information</h2>
            <p>
              Submitted details are used strictly to respond to your inquiry, scope technical proposals, deliver
              contracted services, and provide requested support. We do not sell client contact data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>3. Third-Party Links &amp; Channels</h2>
            <p>
              External links such as WhatsApp, Trustpilot, Crunchbase, BusinessFirms, and social media platforms are
              governed by their respective privacy policies once you leave this website.
            </p>
          </section>

          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>4. Data Requests &amp; Contact</h2>
            <p>
              To request updates or deletion of your contact information, email{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: '#050505', fontWeight: 700 }}>
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </Section>
    </div>
  );
};
