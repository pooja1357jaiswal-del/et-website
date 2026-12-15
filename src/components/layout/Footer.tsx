import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { Container } from './Container';
import { SITE_CONFIG } from '../../data/siteConfig';
import './Chrome.css';

const quickLinks = [
  {
    heading: 'Core Services',
    links: [
      ['AI Automation', '/services/ai-automation'],
      ['CRM / ERP Development', '/services/crm-erp'],
      ['Web Development', '/services/web-development'],
      ['Digital Marketing', '/services/digital-marketing'],
    ],
  },
  {
    heading: 'Specialized Solutions',
    links: [
      ['Web App Development', '/services/web-development'],
      ['Creative Branding', '/services'],
      ['Data Analytics', '/services/crm-erp'],
      ['WaveFlow Bulk Sender', '/products/techflow-whatsapp-bulk-sender'],
    ],
  },
  {
    heading: 'Resources & Company',
    links: [
      ['About Us', '/about'],
      ['Meet the Team', '/team'],
      ['Success Stories', '/case-studies'],
      ['Contact Us', '/contact'],
    ],
  },
  {
    heading: 'Expert Insights (Blog)',
    links: [
      ['Website Cost India 2026', '/blog/website-cost-india-2026'],
      ['CRM for Clinics Guide', '/blog/crm-for-clinics-india'],
      ['AI Lead Gen Chatbots', '/blog/ai-chatbot-lead-generation-india'],
      ['ERP for Manufacturers', '/blog/erp-for-manufacturers-india'],
      ['Vapi & Silvassa Web Design', '/blog/best-website-design-company-silvassa-vapi'],
    ],
  },
];

const socialIcons: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin />,
  Instagram: <Instagram />,
  Facebook: <Facebook />,
  'X (Twitter)': <Twitter />,
  YouTube: <Youtube />,
};

export const Footer: React.FC = () => {
  return (
    <>
      <section className="cw-site-quick-nav" aria-labelledby="quick-nav-heading">
        <Container>
          <div className="cw-site-quick-intro">
            <h2 id="quick-nav-heading">Quick Navigation</h2>
            <p>Explore our full range of services and expert articles.</p>
          </div>
          <div className="cw-site-quick-grid">
            {quickLinks.map((column) => (
              <div className="cw-site-quick-column" key={column.heading}>
                <h3>{column.heading}</h3>
                <ul>
                  {column.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to}>
                        <ArrowUpRight size={15} aria-hidden="true" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <footer className="cw-site-footer">
        <Container>
          <div className="cw-site-footer-main">
            <Link className="cw-site-footer-logo" to="/" aria-label="Emrald Technologies home">
              <img
                src={SITE_CONFIG.logoUrl}
                alt="Emrald Technologies official logo"
                width="212"
                height="212"
              />
            </Link>

            <nav className="cw-site-footer-nav" aria-label="Footer navigation">
              <Link to="/services">Services</Link>
              <Link to="/terms">Terms &amp; Conditions</Link>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/contact">Contact Us</Link>
            </nav>

            <div className="cw-site-social-links">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {socialIcons[social.label]}
                </a>
              ))}
            </div>
          </div>

          <div className="cw-site-copyright">
            © 2026 {SITE_CONFIG.legalName}. All rights reserved.
          </div>
        </Container>
      </footer>
    </>
  );
};
