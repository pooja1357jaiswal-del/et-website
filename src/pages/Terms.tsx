import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SEO } from '../components/seo/SEO';

export const Terms: React.FC = () => {
  return (
    <div>
      <SEO
        title="Terms & Conditions | CircuitWave Solutions LLP"
        description="Governing terms and conditions for engaging CircuitWave Solutions LLP across AI automation, CRM/ERP, web development, and digital marketing."
        path="/terms"
      />
      <section className="cw-page-hero">
        <Container size="narrow" style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Terms &amp; Conditions</span>
          </nav>
          <p className="font-eyebrow" style={{ marginBottom: 12 }}>Legal</p>
          <h1 className="font-h1" style={{ marginBottom: 14 }}>Terms &amp; Conditions</h1>
          <p className="font-body-large" style={{ color: '#777777' }}>
            Governing terms for engaging {SITE_CONFIG.legalName} across website, AI automation, CRM/ERP, and digital marketing projects.
          </p>
        </Container>
      </section>

      <Section containerSize="narrow">
        <div style={{ display: 'grid', gap: 26, color: '#777777', lineHeight: 1.75 }}>
          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>1. Scope of Services</h2>
            <p>
              {SITE_CONFIG.legalName} (&ldquo;CircuitWave&rdquo;) provides AI workflow automation, custom CRM/ERP software
              development, web and application development, and digital marketing services. Specific deliverables,
              timelines, milestones, and fees are defined in each client&apos;s written proposal or statement of work.
            </p>
          </section>

          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>2. Client Responsibilities</h2>
            <p>
              Timely delivery depends on prompt access to required brand assets, domain/hosting credentials, API keys,
              WhatsApp Business or ad accounts, and milestone approvals. Delays in inputs may adjust delivery schedules.
            </p>
          </section>

          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>3. Intellectual Property</h2>
            <p>
              Upon full settlement of agreed project fees, clients receive ownership of custom project code and assets
              created specifically for their engagement, excluding pre-existing frameworks, open-source libraries, and
              third-party SaaS subscriptions.
            </p>
          </section>

          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>4. Third-Party Platforms &amp; APIs</h2>
            <p>
              Integrations involving WhatsApp Business API, OpenAI, Meta Ads, Google Ads, n8n, or cloud hosting are
              subject to each provider&apos;s uptime, pricing, and policy terms.
            </p>
          </section>

          <section>
            <h2 className="font-h3" style={{ marginBottom: 8 }}>5. Contact</h2>
            <p>
              Questions regarding these terms may be sent to{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: '#050505', fontWeight: 700 }}>
                {SITE_CONFIG.email}
              </a>{' '}
              or via <Link to="/contact" style={{ color: '#050505', fontWeight: 700 }}>our Contact page</Link>.
            </p>
          </section>
        </div>
      </Section>
    </div>
  );
};
