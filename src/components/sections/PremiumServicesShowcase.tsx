import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Code2,
  MessageCircle,
  Monitor,
  Smartphone,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { LiquidButton } from '../ui/liquid-glass-button';
import './PremiumServicesShowcase.css';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  to: string;
  icon: React.ReactNode;
  mockup: React.ReactNode;
}

const services: ServiceItem[] = [
  {
    number: '01',
    title: 'Website Development',
    description:
      'Create high-performance business websites, landing pages and e-commerce platforms that establish credibility and turn visitors into opportunities.',
    to: '/services/web-development',
    icon: <Monitor size={20} aria-hidden="true" />,
    mockup: (
      <div className="cw-mk-browser" aria-hidden="true">
        <div className="cw-mk-dots">
          <span /><span /><span />
        </div>
        <div className="cw-mk-web-body">
          <div className="cw-mk-web-hero">
            <div className="cw-mk-line cw-mk-line-green" />
            <div className="cw-mk-line cw-mk-line-dark" />
            <div className="cw-mk-pill" />
          </div>
          <div className="cw-mk-phone-mini">
            <div className="cw-mk-line cw-mk-line-green" style={{ width: '70%' }} />
            <div className="cw-mk-line" style={{ width: '90%' }} />
            <div className="cw-mk-line" style={{ width: '65%' }} />
          </div>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    title: 'Digital Marketing',
    description:
      'Strengthen your online visibility through SEO, social media, Google Ads and Meta campaigns built around your business objectives.',
    to: '/services/digital-marketing',
    icon: <TrendingUp size={20} aria-hidden="true" />,
    mockup: (
      <div className="cw-mk-browser" aria-hidden="true">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#050505' }}>Campaign ROI</span>
          <span className="cw-mk-badge">SEO • Ads • Meta</span>
        </div>
        <div className="cw-mk-chart-bars">
          <span style={{ height: '38%' }} />
          <span style={{ height: '54%' }} />
          <span style={{ height: '48%' }} />
          <span className="is-tall" style={{ height: '74%' }} />
          <span className="is-tall" style={{ height: '94%' }} />
        </div>
      </div>
    ),
  },
  {
    number: '03',
    title: 'AI Automation',
    description:
      'Integrate AI chatbots, voice agents and intelligent workflows to manage enquiries, qualify leads and streamline everyday operations.',
    to: '/services/ai-automation',
    icon: <Bot size={20} aria-hidden="true" />,
    mockup: (
      <div className="cw-mk-nodes" aria-hidden="true">
        <div className="cw-mk-node">
          <span>Enquiry Trigger</span>
          <span className="cw-mk-badge">Instant</span>
        </div>
        <div className="cw-mk-node is-active">
          <span>AI Agent &amp; Voice Flow</span>
          <span className="cw-mk-badge">Active</span>
        </div>
        <div className="cw-mk-node">
          <span>CRM Qualification</span>
          <span className="cw-mk-badge">Synced</span>
        </div>
      </div>
    ),
  },
  {
    number: '04',
    title: 'WhatsApp Automation',
    description:
      'Automate customer conversations, instant replies, appointment bookings, reminders and follow-ups through connected WhatsApp workflows.',
    to: '/services/ai-automation',
    icon: <MessageCircle size={20} aria-hidden="true" />,
    mockup: (
      <div className="cw-mk-chat" aria-hidden="true">
        <div className="cw-mk-bubble in">Hi, I&apos;d like to book a consultation.</div>
        <div className="cw-mk-bubble out">Instant slot available today at 4:00 PM — confirmed.</div>
        <div className="cw-mk-bubble in">Reminder &amp; calendar invite received!</div>
      </div>
    ),
  },
  {
    number: '05',
    title: 'Lead Generation & Sales Automation',
    description:
      'Build connected lead capture, CRM, qualification and follow-up systems that bring structure and consistency to your sales process.',
    to: '/services/crm-erp',
    icon: <Workflow size={20} aria-hidden="true" />,
    mockup: (
      <div className="cw-mk-pipeline" aria-hidden="true">
        <div className="cw-mk-col">
          <span className="cw-mk-col-head">Capture</span>
          <div className="cw-mk-card-mini" />
          <div className="cw-mk-card-mini" />
        </div>
        <div className="cw-mk-col">
          <span className="cw-mk-col-head">Qualify</span>
          <div className="cw-mk-card-mini" />
          <div className="cw-mk-card-mini" />
        </div>
        <div className="cw-mk-col">
          <span className="cw-mk-col-head">Follow-Up</span>
          <div className="cw-mk-card-mini" style={{ background: '#008f5b', borderColor: '#008f5b' }} />
          <div className="cw-mk-card-mini" />
        </div>
      </div>
    ),
  },
  {
    number: '06',
    title: 'Software Development',
    description:
      'Develop custom CRM, ERP, management platforms and business applications tailored to your operational requirements.',
    to: '/services/crm-erp',
    icon: <Code2 size={20} aria-hidden="true" />,
    mockup: (
      <div className="cw-mk-erp" aria-hidden="true">
        <div className="cw-mk-erp-side">
          <span /><span /><span /><span />
        </div>
        <div className="cw-mk-erp-main">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#050505' }}>ERP Workspace</span>
            <span className="cw-mk-badge">Custom</span>
          </div>
          <div className="cw-mk-erp-row" />
          <div className="cw-mk-erp-row" />
          <div className="cw-mk-erp-row" />
        </div>
      </div>
    ),
  },
  {
    number: '07',
    title: 'App Development',
    description:
      'Build intuitive Android, iOS and custom applications that connect your services with customers through seamless digital experiences.',
    to: '/services/web-development',
    icon: <Smartphone size={20} aria-hidden="true" />,
    mockup: (
      <div className="cw-mk-phones" aria-hidden="true">
        <div className="cw-mk-phone-device">
          <div className="cw-mk-line cw-mk-line-green" style={{ width: '65%' }} />
          <div className="cw-mk-line" />
          <div style={{ flex: 1, borderRadius: 8, background: '#f4fbf7', border: '1px solid #d1fae5' }} />
        </div>
        <div className="cw-mk-phone-device is-dark">
          <div className="cw-mk-line cw-mk-line-green" style={{ width: '75%' }} />
          <div className="cw-mk-line" style={{ background: 'rgba(255,255,255,0.2)' }} />
          <div style={{ flex: 1, borderRadius: 8, background: 'rgba(69,235,156,0.14)', border: '1px solid rgba(69,235,156,0.3)' }} />
        </div>
      </div>
    ),
  },
];

export const PremiumServicesShowcase: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="cw-ps-section" id="services-showcase" aria-labelledby="services-overview-heading">
      <div className="cw-container">
        <div className="cw-ps-intro">
          <p className="cw-ps-eyebrow">WHAT WE BRING TO YOUR BUSINESS</p>
          <h2 id="services-overview-heading" className="cw-ps-heading">
            One Technology Partner.
            <span>Every Solution Your Business Needs.</span>
          </h2>
          <p className="cw-ps-lead">
            From establishing your digital presence to automating operations and building intelligent business systems,
            Emrald Technologies brings together the technology, expertise and solutions that help businesses operate
            smarter and grow with confidence.
          </p>
        </div>

        <div ref={gridRef} className={`cw-ps-grid${visible ? ' is-visible' : ''}`}>
          {services.map((service, index) => (
            <Link
              key={service.number}
              to={service.to}
              className="cw-ps-card"
              style={{ transitionDelay: visible ? `${index * 60}ms` : '0ms' }}
              onPointerMove={handleCardPointerMove}
            >
              <div className="cw-ps-visual">
                <div className="cw-ps-mockup">{service.mockup}</div>
              </div>
              <div className="cw-ps-meta">
                <span className="cw-ps-icon">{service.icon}</span>
                <span className="cw-ps-num">{service.number}</span>
              </div>
              <h3 className="cw-ps-title">{service.title}</h3>
              <p className="cw-ps-desc">{service.description}</p>
              <span className="cw-ps-explore">
                Explore Service <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="cw-ps-closing">
          <h3>
            More Than Individual Services.
            <span>One Connected Technology Partner.</span>
          </h3>
          <p>
            We bring the right digital solutions together, aligned with your business goals, operational needs and
            future ambitions.
          </p>
          <LiquidButton to="/contact" size="xxl">
            Discuss Your Requirements <ArrowRight size={17} aria-hidden="true" />
          </LiquidButton>
        </div>
      </div>
    </section>
  );
};
