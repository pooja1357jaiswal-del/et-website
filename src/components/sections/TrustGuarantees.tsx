import React from 'react';
import { ArrowRight, CheckCircle2, FileCheck2, LockKeyhole, MessageSquare, PhoneCall, ShieldCheck, Timer } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { LiquidButton } from '../ui/liquid-glass-button';
import './TrustGuarantees.css';

const guarantees = [
  {
    icon: FileCheck2,
    title: '100% IP & Code Ownership',
    description:
      'Every line of source code, automation workflow, and creative asset we engineer belongs exclusively to your company from day one.',
    tag: 'Full GitHub & Asset Handover',
  },
  {
    icon: LockKeyhole,
    title: 'Strict NDA & Data Privacy',
    description:
      'Enterprise confidentiality agreements, role-based access controls, and encrypted API integrations protect your customer data.',
    tag: 'Signed Before Discovery',
  },
  {
    icon: Timer,
    title: 'Milestone-Driven Delivery',
    description:
      'Fixed sprint schedules, live staging links every week, and transparent KPI reporting so you always see measurable progress.',
    tag: 'Zero Hidden Retainers',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Production SLA',
    description:
      'Dedicated post-launch monitoring, WhatsApp escalation channel, and rapid bug-fix SLAs keep your revenue systems running non-stop.',
    tag: '99.9% Uptime Commitment',
  },
];

export const TrustGuarantees: React.FC = () => {
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="et-trust-section" aria-labelledby="trust-guarantees-heading">
      <div className="cw-container">
        <div className="et-trust-header">
          <span className="et-trust-eyebrow">
            <ShieldCheck size={14} aria-hidden="true" />
            Enterprise Trust &amp; Accountability
          </span>
          <h2 id="trust-guarantees-heading">
            Built for High-Stakes Businesses. <span>Backed by Guarantees.</span>
          </h2>
          <p>
            Choosing a technology partner is a strategic decision. Emrald Technologies protects your investment with
            transparent engineering standards, verified client results, and direct leadership accountability.
          </p>
        </div>

        <div className="et-trust-grid">
          {guarantees.map((item) => {
            const Icon = item.icon;
            return (
              <article
                className="et-trust-card"
                key={item.title}
                onPointerMove={handlePointerMove}
              >
                <span className="et-trust-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="et-trust-tag">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {item.tag}
                </span>
              </article>
            );
          })}
        </div>

        <div className="et-trust-action-bar">
          <div className="et-trust-action-copy">
            <strong>Ready to see a tailored roadmap for your business?</strong>
            <span>Speak directly with Emrald Technologies leadership — 30-minute strategy session, zero obligation.</span>
          </div>
          <div className="et-trust-actions">
            <LiquidButton href={SITE_CONFIG.strategyCallUrl} size="lg">
              <PhoneCall size={17} aria-hidden="true" /> Book Free Strategy Call
            </LiquidButton>
            <a
              className="cw-button cw-button-outline-light"
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageSquare size={17} aria-hidden="true" /> Message on WhatsApp <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
