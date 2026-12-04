import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Globe,
  Home as HomeIcon,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/seo/SEO';

const serviceOptions = [
  'AI Automation',
  'CRM / ERP Systems',
  'Website & App Development',
  'Digital Marketing',
];

const budgetOptions = [
  '₹15,000 – ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000+',
  'Not sure yet — help me scope',
];

const countryCodes = ['+91', '+1', '+44', '+971', '+65', '+61'];

interface FormState {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  company: string;
  website: string;
  budget: string;
  services: string[];
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    company: '',
    website: '',
    budget: budgetOptions[1],
    services: ['AI Automation'],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyToSend, setReadyToSend] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      const next = exists
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service];
      return { ...prev, services: next };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number (7–15 digits).';
    }
    if (formData.website.trim()) {
      const normalized = formData.website.trim().startsWith('http')
        ? formData.website.trim()
        : `https://${formData.website.trim()}`;
      try {
        new URL(normalized);
      } catch {
        nextErrors.website = 'Please enter a valid website URL (e.g. https://yourcompany.com).';
      }
    }
    if (formData.services.length === 0) {
      nextErrors.services = 'Please select at least one service area.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief description of your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const buildInquirySummary = () => {
    const lines = [
      `Hi Emrald Technologies Team,`,
      ``,
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone / WhatsApp: ${formData.countryCode} ${formData.phone.trim()}`,
      formData.company.trim() ? `Company: ${formData.company.trim()}` : null,
      formData.website.trim() ? `Website: ${formData.website.trim()}` : null,
      `Estimated Budget: ${formData.budget}`,
      `Services Interested In: ${formData.services.join(', ')}`,
      ``,
      `Project Details:`,
      formData.message.trim(),
    ].filter((line): line is string => line !== null);
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setReadyToSend(true);
      setCopied(false);
    }
  };

  const inquirySummary = buildInquirySummary();
  const whatsappHandoffUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(inquirySummary)}`;
  const mailtoHandoffUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Strategy Call Request — ${formData.company.trim() || formData.name.trim()}`,
  )}&body=${encodeURIComponent(inquirySummary)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquirySummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '12px',
    border: '1px solid #D9D9D9',
    backgroundColor: '#ffffff',
    color: '#050505',
    fontFamily: 'inherit',
    fontSize: '0.95rem',
    boxSizing: 'border-box',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.84rem',
    fontWeight: 700,
    color: '#050505',
    marginBottom: '6px',
  };

  const errorStyle: React.CSSProperties = {
    marginTop: '5px',
    color: '#050505',
    fontSize: '0.8rem',
    fontWeight: 600,
  };

  return (
    <div>
      <SEO
        title="Contact & Book Free Strategy Call | Emrald Technologies"
        description="Book a free strategy call and AI audit with Emrald Technologies. Reach us via WhatsApp (+91 83693 45458), email (emraldtechnologies.official@gmail.com), or our validated inquiry builder."
        path="/contact"
      />
      <section className="cw-page-hero" style={{ backgroundImage: "url('/images/contact/consultation.jpg')" }}>
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>

          <div style={{ maxWidth: '840px' }}>
            <p className="font-eyebrow" style={{ marginBottom: 14 }}>Your Next Step</p>
            <h1 className="font-display" style={{ marginBottom: 18 }}>
              Book Your Free <span style={{ color: '#45eb9c' }}>Strategy Call &amp; AI Audit</span>
            </h1>
            <p className="font-body-large" style={{ color: '#ffffff', maxWidth: '720px' }}>
              Tell us where leads or manual operations are slowing you down. We&apos;ll map out a practical plan across
              AI automation, CRM/ERP, web development, or digital marketing. No commitment, no credit card.
            </p>
          </div>
        </Container>
      </section>

      <Section warmBackground>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
            gap: '36px',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Direct Channels */}
          <div>
            <p className="font-eyebrow" style={{ marginBottom: 8 }}>Direct Channels</p>
            <h2 className="font-h3" style={{ fontSize: '1.6rem', marginBottom: 12 }}>
              Reach Emrald Technologies Directly
            </h2>
            <p style={{ color: '#050505', fontSize: '0.96rem', lineHeight: 1.68, marginBottom: 24 }}>
              Prefer starting directly on WhatsApp or email? Use any verified channel below. Emrald Technologies delivers remotely
              across India and for international teams.
            </p>

            <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid #D9D9D9', marginBottom: 22, aspectRatio: '16 / 9' }}>
              <img
                src="/images/contact/consultation.jpg"
                alt="Emrald Technologies executive strategy consultation"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                loading="lazy"
              />
            </div>

            <div style={{ display: 'grid', gap: 14, marginBottom: 28 }}>
              <a
                href={SITE_CONFIG.strategyCallUrl}
                target="_blank"
                rel="noreferrer"
                className="cw-surface-card"
                style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}
              >
                <span style={{ width: 44, height: 44, borderRadius: 12, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <MessageCircle size={22} aria-hidden="true" />
                </span>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#050505' }}>
                    WhatsApp Strategy Desk
                  </div>
                  <div style={{ fontWeight: 750, color: '#050505', fontSize: '1rem' }}>{SITE_CONFIG.phoneDisplay}</div>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="cw-surface-card"
                style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}
              >
                <span style={{ width: 44, height: 44, borderRadius: 12, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Mail size={22} aria-hidden="true" />
                </span>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#050505' }}>
                    Email
                  </div>
                  <div style={{ fontWeight: 750, color: '#050505', fontSize: '1rem' }}>{SITE_CONFIG.email}</div>
                </div>
              </a>

              <a
                href={`tel:+${SITE_CONFIG.phoneRaw}`}
                className="cw-surface-card"
                style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}
              >
                <span style={{ width: 44, height: 44, borderRadius: 12, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Phone size={22} aria-hidden="true" />
                </span>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#050505' }}>
                    Phone
                  </div>
                  <div style={{ fontWeight: 750, color: '#050505', fontSize: '1rem' }}>{SITE_CONFIG.phoneDisplay}</div>
                </div>
              </a>

              <div className="cw-surface-card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ width: 44, height: 44, borderRadius: 12, background: '#FFFFFF', color: '#050505', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Globe size={22} aria-hidden="true" />
                </span>
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#050505' }}>
                    Service Coverage
                  </div>
                  <div style={{ fontWeight: 750, color: '#050505', fontSize: '0.96rem' }}>
                    Remote Delivery Across India &amp; Global Clients
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form + Transparent Handoff */}
          <div className="cw-surface-card" style={{ padding: 'clamp(22px, 4vw, 34px)', borderColor: '#D9D9D9' }}>
            {readyToSend ? (
              <div style={{ display: 'grid', gap: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <CheckCircle2 size={34} color="#050505" aria-hidden="true" />
                  <div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#050505', margin: 0 }}>
                      Your Inquiry Is Ready to Send
                    </h3>
                    <p style={{ margin: '4px 0 0', color: '#050505', fontSize: '0.9rem' }}>
                      This static site formats your request directly for WhatsApp or Email so nothing is lost.
                    </p>
                  </div>
                </div>

                <pre
                  style={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    padding: '16px',
                    borderRadius: 14,
                    background: '#FFFFFF',
                    border: '1px solid #D9D9D9',
                    fontFamily: 'inherit',
                    fontSize: '0.88rem',
                    lineHeight: 1.6,
                    color: '#050505',
                    margin: 0,
                  }}
                >
                  {inquirySummary}
                </pre>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <Button
                    href={whatsappHandoffUrl}
                    size="md"
                    icon={<MessageCircle size={17} aria-hidden="true" />}
                    iconPosition="left"
                  >
                    Send via WhatsApp
                  </Button>
                  <a
                    href={mailtoHandoffUrl}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      minHeight: 50,
                      padding: '0 20px',
                      borderRadius: 999,
                      border: '1px solid rgba(119, 119, 119, 0.2)',
                      background: '#ffffff',
                      color: '#050505',
                      fontWeight: 730,
                      fontSize: '0.95rem',
                    }}
                  >
                    <Mail size={17} aria-hidden="true" /> Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      minHeight: 50,
                      padding: '0 16px',
                      borderRadius: 999,
                      border: '1px solid #D9D9D9',
                      background: '#FFFFFF',
                      color: '#050505',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    <Copy size={15} aria-hidden="true" />
                    {copied ? 'Copied!' : 'Copy Summary'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setReadyToSend(false)}
                  style={{
                    justifySelf: 'start',
                    background: 'none',
                    border: 0,
                    color: '#050505',
                    fontWeight: 730,
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontFamily: 'inherit',
                  }}
                >
                  ← Edit details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: 16 }}>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 780, color: '#050505', marginBottom: 4 }}>
                    Request Free Strategy Call
                  </h3>
                  <p style={{ margin: 0, color: '#050505', fontSize: '0.88rem' }}>
                    Validated details are handed off directly to WhatsApp or Email.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
                  <div>
                    <label htmlFor="cw-name" style={labelStyle}>Full Name *</label>
                    <input
                      id="cw-name"
                      type="text"
                      aria-invalid={Boolean(errors.name)}
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={inputStyle}
                    />
                    {errors.name && <p style={errorStyle}>{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="cw-email" style={labelStyle}>Work Email *</label>
                    <input
                      id="cw-email"
                      type="email"
                      aria-invalid={Boolean(errors.email)}
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={inputStyle}
                    />
                    {errors.email && <p style={errorStyle}>{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="cw-phone" style={labelStyle}>Phone / WhatsApp *</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: 10 }}>
                    <select
                      aria-label="Country code"
                      value={formData.countryCode}
                      onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                      style={inputStyle}
                    >
                      {countryCodes.map((code) => (
                        <option key={code} value={code}>{code}</option>
                      ))}
                    </select>
                    <input
                      id="cw-phone"
                      type="tel"
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
                  <div>
                    <label htmlFor="cw-company" style={labelStyle}>Company Name</label>
                    <input
                      id="cw-company"
                      type="text"
                      placeholder="Your business name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="cw-website" style={labelStyle}>Current Website (Optional)</label>
                    <input
                      id="cw-website"
                      type="url"
                      placeholder="https://example.com"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      style={inputStyle}
                    />
                    {errors.website && <p style={errorStyle}>{errors.website}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="cw-budget" style={labelStyle}>Estimated Budget</label>
                  <select
                    id="cw-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    style={inputStyle}
                  >
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <span style={labelStyle}>Services Needed *</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {serviceOptions.map((service) => {
                      const selected = formData.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={selected}
                          style={{
                            padding: '8px 14px',
                            borderRadius: '999px',
                            border: selected ? '1px solid #171717' : '1px solid #D9D9D9',
                            background: selected ? '#FFFFFF' : '#ffffff',
                            color: selected ? '#050505' : '#777777',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                          }}
                        >
                          {selected ? '✓ ' : ''}{service}
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && <p style={errorStyle}>{errors.services}</p>}
                </div>

                <div>
                  <label htmlFor="cw-message" style={labelStyle}>Project Goals &amp; Operational Bottlenecks *</label>
                  <textarea
                    id="cw-message"
                    rows={4}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Tell us what you want to automate, build, or scale..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                  {errors.message && <p style={errorStyle}>{errors.message}</p>}
                </div>

                <Button type="submit" fullWidth size="lg" icon={<Send size={17} aria-hidden="true" />}>
                  Prepare Inquiry for WhatsApp / Email
                </Button>
              </form>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
};
