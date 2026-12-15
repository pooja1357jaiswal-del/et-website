import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Home as HomeIcon, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/seo/SEO';

export const WaveFlowProduct: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address to join the waitlist.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappWaitlistUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(
    `Hi Emrald Technologies, I'd like to join the WaveFlow WhatsApp Bulk Sender launch waitlist (Email: ${email.trim() || 'not provided'}).`,
  )}`;

  return (
    <div>
      <SEO
        title="WaveFlow WhatsApp Bulk Sender — Waitlist | Emrald Technologies"
        description="Join the waitlist for WaveFlow WhatsApp Bulk Sender by Emrald Technologies — local-first, user-controlled WhatsApp Web campaign extension with 1 month free access."
        path="/products/techflow-whatsapp-bulk-sender"
      />
      <section className="cw-page-hero">
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">WaveFlow WhatsApp Bulk Sender</span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '36px',
              alignItems: 'center',
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 14px',
                  borderRadius: 999,
                  background: '#FFFFFF',
                  border: '1px solid #D9D9D9',
                  color: '#050505',
                  fontSize: '0.8rem',
                  fontWeight: 750,
                  marginBottom: 18,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#050505' }} />
                Launching Soon
              </span>

              <h1 className="font-display" style={{ marginBottom: 16 }}>
                WaveFlow WhatsApp <span style={{ color: '#050505' }}>Bulk Sender</span>
              </h1>

              <p className="font-body-large" style={{ color: '#050505', marginBottom: 22 }}>
                Launching soon: get one month of full access with no credit card. Join the waitlist for our local-first,
                user-controlled WhatsApp Web campaign extension.
              </p>

              <ul style={{ listStyle: 'none', display: 'grid', gap: 10, marginBottom: 26 }}>
                {[
                  '1 month full access — free',
                  'No credit card required',
                  'Personalised CSV campaigns',
                  'Local-first, user-controlled WhatsApp Web extension',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#050505', fontWeight: 600 }}>
                    <CheckCircle2 size={18} color="#050505" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cw-surface-card" style={{ padding: '28px', borderColor: '#D9D9D9' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#050505', marginBottom: 8 }}>
                Get Launch Access
              </h2>
              <p style={{ color: '#050505', fontSize: '0.92rem', marginBottom: 18 }}>
                Enter your email to prepare your waitlist request, then confirm via WhatsApp or Email.
              </p>

              {submitted ? (
                <div style={{ display: 'grid', gap: 14 }}>
                  <div style={{ padding: '14px', borderRadius: 12, background: '#FFFFFF', border: '1px solid #D9D9D9', color: '#050505', fontSize: '0.9rem' }}>
                    Waitlist request prepared for <strong>{email}</strong>. Confirm below on WhatsApp to reserve 1 month free access.
                  </div>
                  <Button
                    href={whatsappWaitlistUrl}
                    fullWidth
                    size="lg"
                    icon={<MessageCircle size={18} aria-hidden="true" />}
                    iconPosition="left"
                  >
                    Confirm Waitlist on WhatsApp
                  </Button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    style={{ background: 'none', border: 0, color: '#050505', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    Use a different email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWaitlist} noValidate style={{ display: 'grid', gap: 12 }}>
                  <label htmlFor="wf-email" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#050505' }}>
                    Work or Personal Email *
                  </label>
                  <input
                    id="wf-email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 12,
                      border: '1px solid #D9D9D9',
                      fontSize: '0.95rem',
                      fontFamily: 'inherit',
                    }}
                  />
                  {error && <p style={{ color: '#050505', fontSize: '0.82rem', fontWeight: 600, margin: 0 }}>{error}</p>}
                  <Button type="submit" fullWidth size="lg" icon={<ArrowRight size={17} aria-hidden="true" />}>
                    Request Launch Access
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h2 className="font-h3" style={{ fontSize: '1.35rem', marginBottom: 4 }}>
              Need custom WhatsApp Business API automation today?
            </h2>
            <p style={{ margin: 0, color: '#050505' }}>
              Explore our custom AI chatbot &amp; CRM integration services built on n8n and WhatsApp API.
            </p>
          </div>
          <Button to="/services/ai-automation" variant="secondary">
            Explore AI Automation <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </Section>
    </div>
  );
};
