import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Database,
  MessageCircle,
  Monitor,
  PhoneCall,
  Star,
  TrendingUp,
  Workflow,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { verifiedProjects } from '../data/caseStudiesData';
import { AboutEcosystem } from '../components/sections/AboutEcosystem';
import { PremiumServicesShowcase } from '../components/sections/PremiumServicesShowcase';
import { MediaWithFallback } from '../components/ui/MediaWithFallback';
import { Marquee } from '../components/ui/Marquee';
import { SplineSceneBasic } from '../components/ui/demo';
import { LiquidButton } from '../components/ui/liquid-glass-button';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { TrustGuarantees } from '../components/sections/TrustGuarantees';
import { SEO } from '../components/seo/SEO';
import './Home.css';

const headlines = [
  "360° Digital Presence. One Powerful Strategy.",
  "10× Smarter Business Processes.",
  "One Powerful Ecosystem. Endless Opportunities.",
  "From Digital Presence to Digital Dominance.",
];

const proofSlides = [
  '50+ Projects Delivered',
  "India's Top Technology Company",
  'WhatsApp + AI Bots Live in 7 Days',
  'Avg. 40% Cost Reduction for Clients',
];

const techLogos: { src: string; label: string; wordmark?: boolean }[] = [
  { src: '/technology/n8n.svg', label: 'n8n' },
  { src: '/technology/openai.svg', label: 'OpenAI' },
  { src: '/technology/make.svg', label: 'Make' },
  { src: '/technology/perplexity.svg', label: 'Perplexity' },
  { src: '/technology/zapier.svg', label: 'Zapier' },
  { src: '/technology/claude.svg', label: 'Claude' },
  { src: '/technology/retell-ai.png', label: 'Retell AI' },
  { src: '/technology/highlevel.png', label: 'HighLevel' },
  { src: '/technology/airtable.svg', label: 'Airtable' },
  { src: '/technology/mongodb.svg', label: 'MongoDB' },
  { src: '/technology/react.svg', label: 'React' },
  { src: '/technology/supabase.svg', label: 'Supabase' },
  { src: '/technology/aws.webp', label: 'Powered by AWS', wordmark: true },
];

const serviceDetails = [
  {
    eyebrow: 'Automate & Scale',
    title: 'AI Automations That Work While You Sleep',
    description: 'Stop losing 4+ hours/day to manual tasks — we automate lead follow-ups, invoicing, data entry & reporting.',
    detail: 'Built on n8n, OpenAI, and WhatsApp API. Most bots are live within 7 days.',
    link: 'Explore AI Automation',
    to: '/services/ai-automation',
    icon: <Workflow />,
    image: '/images/services/ai-systems.jpg',
    imageAlt: 'AI Automation Infrastructure by Emrald Technologies',
  },
  {
    eyebrow: 'Track & Manage',
    title: 'CRM / ERP Systems Built for Indian Businesses',
    description: 'Never lose a lead again — custom sales pipelines, customer tracking, and automated follow-up sequences.',
    detail: 'Also build full ERP: inventory, billing, HR, and reporting — all in one dashboard.',
    link: 'Explore CRM / ERP',
    to: '/services/crm-erp',
    icon: <Database />,
    image: '/images/about/about-studio.jpg',
    imageAlt: 'Custom CRM and ERP Engineering by Emrald Technologies',
  },
  {
    eyebrow: 'Build & Convert',
    title: 'Websites & Apps That Generate Real Leads',
    description: 'Fast, SEO-optimized websites that rank on Google and convert visitors into paying customers.',
    detail: 'React, Next.js, React Native — from landing pages (starting ₹15,000) to full SaaS platforms.',
    link: 'Explore Web Development',
    to: '/services/web-development',
    icon: <Monitor />,
    image: '/images/services/web-engineering.jpg',
    imageAlt: 'High-Converting Website & App Engineering by Emrald Technologies',
  },
  {
    eyebrow: 'Rank & Grow',
    title: 'Digital Marketing That Drives Revenue',
    description: 'SEO that gets you on page 1. Google Ads & Meta Ads campaigns that bring qualified leads, not just clicks.',
    detail: 'Full-funnel strategy: awareness → lead capture → WhatsApp nurture → sale.',
    link: 'Explore Digital Marketing',
    to: '/services/digital-marketing',
    icon: <TrendingUp />,
    image: '/images/contact/consultation.jpg',
    imageAlt: 'Revenue-Focused Digital Marketing by Emrald Technologies',
  },
];

const differentiators = [
  {
    number: '01',
    title: 'Speed That Beats Any Company',
    description: 'AI chatbots live in 7 days. Landing pages in 48 hours. CRM deployments in 2–3 weeks. We move fast because slow delivery costs you leads.',
    stats: [
      ['7 Days', 'Average bot deployment'],
      ['48 hrs', 'Landing page turnaround'],
    ],
    icon: <Clock3 />,
  },
  {
    number: '02',
    title: 'Full-Stack, All Under One Roof',
    description: 'No juggling 4 different vendors. Emrald Technologies handles AI, CRM, website, and marketing — one team, one strategy, zero gaps. Your left hand always knows what the right hand is doing.',
    stats: [
      ['4 Services', 'One unified strategy'],
      ['1 Point', 'Of contact for everything'],
    ],
    icon: <Workflow />,
  },
  {
    number: '03',
    title: 'ROI-First, Not Vanity-First',
    description: "We don't sell you a pretty website. We build revenue machines. Every project is tracked with KPIs: leads generated, cost per lead, conversion rate, and ROI — reported monthly.",
    stats: [
      ['40%', 'Avg. cost reduction for clients'],
      ['3×', 'Average lead increase in 90 days'],
    ],
    icon: <TrendingUp />,
  },
];

const testimonials = [
  {
    initials: 'RG',
    name: 'Rajat Gupta',
    role: 'Director, Panoramic Exports',
    industry: 'Fashion Manufacturing & B2B Export',
    quote: 'Emrald Technologies built our export website in 3 weeks. Within 60 days we were getting 4× more buyer inquiries from the US and Middle East. The SEO work alone paid for the entire project.',
  },
  {
    initials: 'KS',
    name: 'Kartikay Sharma',
    role: 'Founder, InteriorJi',
    industry: 'Interior Design',
    quote: "We went from zero online presence to page 1 on Google for our key keywords in under 2 months. Our consultation bookings doubled and we haven't increased our ad budget by a rupee.",
  },
  {
    initials: 'AV',
    name: 'Amit Verma',
    role: 'Managing Director, GD Enterprise',
    industry: 'B2B Industrial Manufacturing',
    quote: 'The WhatsApp automation bot alone is saving my team 3 hours every day. Leads get qualified automatically and we only talk to people who are actually ready to buy.',
  },
  {
    initials: 'DP',
    name: 'Dr. Priya Mehta',
    role: 'Founder, SmileCare Dental',
    industry: 'Healthcare — Multi-branch Dental Clinic',
    quote: "Our missed appointment rate dropped from 28% to 8% after Emrald Technologies set up the WhatsApp reminder system. That's lakhs of rupees recovered per year at 4 branches.",
  },
  {
    initials: 'SB',
    name: 'Sunil Bhatia',
    role: 'VP Sales, Nexgen Solutions',
    industry: 'B2B Software & SaaS',
    quote: 'They built a custom CRM for our sales team in 4 weeks. Our pipeline visibility went from zero to complete — every lead tracked, every follow-up automated. Conversion rate up 35%.',
  },
  {
    initials: 'NO',
    name: 'Nikhil Oberoi',
    role: 'Head of Marketing, Skyline Realty',
    industry: 'Real Estate Development',
    quote: 'Most agencies overpromise and underdeliver. Emrald Technologies gave us a realistic roadmap, delivered on time, and our real estate leads are now ₹2,100 per qualified lead vs ₹10,000 before.',
  },
];

const ArrowLink: React.FC<{
  to: string;
  children: React.ReactNode;
  className?: string;
}> = ({ to, children, className = '' }) => (
  <Link className={`cw-arrow-link ${className}`} to={to}>
    {children}
    <ArrowRight size={17} aria-hidden="true" />
  </Link>
);

export const Home: React.FC = () => {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [proofIndex, setProofIndex] = useState(0);
  const aboutSectionRef = useRef<HTMLElement>(null);
  const [selectedProblems, setSelectedProblems] = useState<number[]>([]);

  const toggleProblem = (index: number) => {
    setSelectedProblems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const headlineTimer = window.setInterval(
      () => setHeadlineIndex((index) => (index + 1) % headlines.length),
      3200,
    );
    const proofTimer = window.setInterval(
      () => setProofIndex((index) => (index + 1) % proofSlides.length),
      4200,
    );
    return () => {
      window.clearInterval(headlineTimer);
      window.clearInterval(proofTimer);
    };
  }, []);

  useEffect(() => {
    const section = aboutSectionRef.current;
    if (!section) return undefined;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      section.classList.add('cw-about-visible');
      return undefined;
    }

    section.classList.add('cw-about-reveal-pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.remove('cw-about-reveal-pending');
      section.classList.add('cw-about-visible');
      observer.disconnect();
    }, { threshold: 0.14 });

    observer.observe(section);
    return () => {
      observer.disconnect();
      section.classList.remove('cw-about-reveal-pending');
    };
  }, []);

  return (
    <div className="cw-home">
      <SEO
        title="AI Automation & Web Development Company India | Emrald Technologies"
        description="Emrald Technologies builds AI automations, custom CRM / ERP systems, high-converting websites, and digital marketing campaigns for Indian businesses."
        path="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE_CONFIG.legalName,
          alternateName: SITE_CONFIG.brandName,
          url: 'https://emraldtechnologies.vercel.app',
          logo: SITE_CONFIG.logoUrl,
          email: SITE_CONFIG.email,
          sameAs: SITE_CONFIG.socialLinks.map((s) => s.href),
        }}
      />
      <section className="cw-hero" aria-labelledby="hero-heading">
        <div className="cw-hero-glow cw-hero-glow-top" aria-hidden="true" />
        <div className="cw-hero-glow cw-hero-glow-bottom" aria-hidden="true" />
        <div className="cw-hero-shape cw-hero-shape-left" aria-hidden="true" />
        <div className="cw-hero-shape cw-hero-shape-top" aria-hidden="true" />
        <div className="cw-hero-shape cw-hero-shape-right" aria-hidden="true" />
        <div className="cw-hero-shape cw-hero-shape-bottom-left" aria-hidden="true" />
        <div className="cw-hero-shape cw-hero-shape-bottom-right" aria-hidden="true" />
        <div className="cw-container cw-hero-content">
          <div className="cw-hero-copy">
            <div className="cw-eyebrow cw-hero-eyebrow">
              <span className="cw-live-dot" />
              India&apos;s Intelligent Technology &amp; Digital Transformation Company
            </div>
            <h1 id="hero-heading">
              Your Business Should
              <span key={headlineIndex} className="cw-hero-highlight">
                {headlines[headlineIndex]}
              </span>
            </h1>
            <p className="cw-hero-description">
              Emrald Technologies helps businesses <strong>build, automate, and scale</strong> through powerful digital
              experiences and AI-driven systems.{' '}
              <span className="cw-hero-desc-extended">
                From <strong>websites and apps</strong> to{' '}
                <strong>WhatsApp automation, Voice agent, Digital marketing,</strong> and <strong>custom software</strong>,
                we deliver end-to-end technology solutions designed to improve efficiency, strengthen customer engagement
                and accelerate business growth.
              </span>
            </p>
            <div className="cw-hero-actions">
              <LiquidButton href={SITE_CONFIG.strategyCallUrl} size="xxl">
                <PhoneCall size={18} aria-hidden="true" />
                Book Free Strategy Call
              </LiquidButton>
              <Link className="cw-button cw-button-secondary" to="/case-studies">
                View Our Work
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="cw-hero-proof">
              <div className="cw-avatar-stack" aria-hidden="true">
                {['RG', 'PS', 'AV', 'MT'].map((initials) => <span key={initials}>{initials}</span>)}
              </div>
              <div className="cw-proof-label">
                <CheckCircle2 size={19} aria-hidden="true" />
                <span key={proofIndex}>{proofSlides[proofIndex]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cw-hero-message" aria-labelledby="cw-hero-message-heading">
        <div className="cw-container">
          <h2 id="cw-hero-message-heading">
            WE DON&apos;T FOLLOW THE FUTURE. <span>WE BUILD IT.</span>
          </h2>
        </div>
      </section>

      <section className="cw-tech-strip" aria-label="Technology brands">
        <div className="cw-container">
          <Marquee className="cw-tech-marquee" aria-label="First row of technology brands" speed={30} gap={24}>
            {techLogos.slice(0, 7).map((logo) => (
              <span
                className={`cw-tech-pill${logo.wordmark ? ' cw-tech-pill-wordmark' : ''}`}
                key={logo.label}
              >
                <img
                  src={logo.src}
                  alt={logo.wordmark ? `${logo.label} logo` : ''}
                  decoding="async"
                />
                {!logo.wordmark && <span>{logo.label}</span>}
              </span>
            ))}
          </Marquee>
          <Marquee
            className="cw-tech-marquee cw-tech-marquee-second"
            aria-label="Second row of technology brands"
            speed={30}
            gap={24}
            reverse
          >
            {techLogos.slice(7).map((logo) => (
              <span
                className={`cw-tech-pill${logo.wordmark ? ' cw-tech-pill-wordmark' : ''}`}
                key={logo.label}
              >
                <img
                  src={logo.src}
                  alt={logo.wordmark ? `${logo.label} logo` : ''}
                  decoding="async"
                />
                {!logo.wordmark && <span>{logo.label}</span>}
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      <section
        ref={aboutSectionRef}
        className="cw-about cw-section"
        id="who-we-are"
        aria-labelledby="about-heading"
      >
        <div className="cw-container cw-about-grid">
          <div className="cw-about-copy">
            <p className="cw-eyebrow">Who We Are</p>
            <h2 id="about-heading">
              We Build Digital Ecosystems That <span>Empower Businesses To Scale</span>
            </h2>
            <p>
              Emrald Technologies creates intelligent digital solutions that empower businesses to operate smarter and
              grow stronger. We combine purposeful technology, seamless digital experiences, and intelligent automation
              to streamline operations and support sustainable business growth.
              <br /><br />
              From high-performance websites and applications to AI-powered workflows, WhatsApp automation, Voice Agents,
              digital marketing, and custom software, we bring technology together into a connected digital ecosystem
              designed to enhance efficiency, elevate customer engagement, and drive business growth.
            </p>
            <div className="cw-about-actions">
              <LiquidButton to="/team" size="xxl">
                Meet the Team <ArrowRight size={17} aria-hidden="true" />
              </LiquidButton>
              <Link className="cw-text-link" to="/contact">Start a Project</Link>
            </div>
          </div>
          <div className="cw-about-media">
            <AboutEcosystem />
          </div>
        </div>
        <div style={{ width: 'min(100% - 32px, 1400px)', margin: '52px auto 0' }}>
          <SplineSceneBasic />
        </div>
      </section>

      <section className="cw-problems cw-section" aria-labelledby="problems-heading">
        <div className="cw-container">
          <div className="cw-section-heading cw-section-heading-light">
            <p className="cw-eyebrow">Does This Sound Like You?</p>
            <h2 id="problems-heading">Most Indian Businesses Are Stuck <span>In the Same Loop</span></h2>
            <p>Tap any challenge below that hits home — if even two sound familiar, you&apos;re leaving serious revenue on the table every month.</p>
          </div>
          <div className="cw-problem-grid">
            {[
              {
                text: 'Your team wastes hours on manual data entry, follow-ups, and repetitive tasks every day',
                accent: 'emerald',
                tag: 'Time Drain',
              },
              {
                text: 'Leads come in but never convert — no system to nurture, follow up, or close them',
                accent: 'cyan',
                tag: 'Lost Revenue',
              },
              {
                text: 'No CRM or ERP — deals fall through the cracks, inventory is a mess, reports take days',
                accent: 'gold',
                tag: 'Zero Visibility',
              },
              {
                text: "Your website looks old, loads slow, and customers can't figure out how to contact you",
                accent: 'mint',
                tag: 'Weak First Impression',
              },
              {
                text: "Competitors are ranking on Google and running ads — you're invisible online",
                accent: 'teal',
                tag: 'Missed Demand',
              },
              {
                text: "You've hired freelancers before — late delivery, poor quality, zero accountability",
                accent: 'coral',
                tag: 'Vendor Friction',
              },
            ].map((problem, index) => {
              const isSelected = selectedProblems.includes(index);
              return (
                <button
                  type="button"
                  onClick={() => toggleProblem(index)}
                  className={`cw-problem-card cw-problem-${problem.accent} ${isSelected ? 'is-selected' : ''}`}
                  key={problem.text}
                  aria-pressed={isSelected}
                >
                  <div className="cw-problem-top">
                    <span className="cw-problem-badge">{problem.tag}</span>
                    <span className="cw-problem-icon">
                      {isSelected ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
                    </span>
                  </div>
                  <p>{problem.text}</p>
                </button>
              );
            })}
          </div>
          {selectedProblems.length > 0 && (
            <div className="cw-problem-banner" role="status">
              <span>
                You selected <strong>{selectedProblems.length}</strong> growth bottleneck{selectedProblems.length > 1 ? 's' : ''} — Emrald Technologies fixes all of them under one roof.
              </span>
              <LiquidButton href={SITE_CONFIG.strategyCallUrl} size="md">
                Solve This on a Free Call <ArrowRight size={16} aria-hidden="true" />
              </LiquidButton>
            </div>
          )}
        </div>
      </section>

      <PremiumServicesShowcase />

      <section className="cw-service-details cw-section" aria-labelledby="service-details-heading">
        <div className="cw-container">
          <div className="cw-section-heading">
            <p className="cw-eyebrow">What We Build</p>
            <h2 id="service-details-heading">Four Services. One Goal:<br /><span>Your Business Growth.</span></h2>
            <p>We don&apos;t offer generic solutions. Every engagement is custom-built for your industry, your goal, and your budget.</p>
          </div>
          <div className="cw-service-detail-list">
            {serviceDetails.map((service, index) => (
              <article className={`cw-service-detail ${index % 2 === 1 ? 'cw-detail-reversed' : ''}`} key={service.title}>
                <div className="cw-detail-visual">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="cw-detail-image"
                    loading="lazy"
                  />
                  <div className="cw-detail-scrim" aria-hidden="true" />
                  <span className="cw-detail-number">0{index + 1}</span>
                  <div className="cw-detail-icon">{service.icon}</div>
                </div>
                <div className="cw-detail-copy">
                  <p className="cw-eyebrow">{service.eyebrow}</p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <p>{service.detail}</p>
                  <ArrowLink to={service.to}>{service.link}</ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cw-differentiators cw-section" aria-labelledby="difference-heading">
        <div className="cw-container">
          <div className="cw-section-heading">
            <p className="cw-eyebrow">Why Emrald Technologies</p>
            <h2 id="difference-heading">We&apos;re Not a Generic Technology Company.<br /><span>Here&apos;s the Difference.</span></h2>
          </div>
          <div className="cw-difference-grid">
            {differentiators.map((item) => (
              <article className="cw-difference-card" key={item.number}>
                <span className="cw-difference-number">{item.number}</span>
                <span className="cw-difference-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="cw-difference-stats">
                  {item.stats.map(([value, label]) => (
                    <div key={value}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cw-case-studies cw-section" id="homepage-case-studies" aria-labelledby="case-studies-heading">
        <div className="cw-container">
          <div className="cw-section-heading">
            <p className="cw-eyebrow">Proof, Not Promises</p>
            <h2 id="case-studies-heading">Real Clients. Real Numbers.<br /><span>Real Results.</span></h2>
            <p>Every number below is from actual client projects — not estimates, not projections.</p>
          </div>
          <div className="cw-project-grid">
            {verifiedProjects.slice(0, 3).map((project) => (
              <article className="cw-project-card cw-case-study-card" key={project.name}>
                <div className="cw-case-study-media">
                  <MediaWithFallback
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={project.name}
                    loading="lazy"
                  />
                </div>
                <div className="cw-case-study-content">
                  <p className="cw-project-category">{project.category}</p>
                  <p className="cw-project-market">{project.market}</p>
                  <h3>{project.name}</h3>
                  <div className="cw-project-detail">
                    <span>Problem</span>
                    <p>{project.problem}</p>
                  </div>
                  <div className="cw-project-detail">
                    <span>What We Built</span>
                    <p>{project.built}</p>
                  </div>
                  <div className="cw-project-detail">
                    <span>Client Outcome</span>
                    <p>{project.outcome}</p>
                  </div>
                  <Link className="cw-project-view" to={`/case-studies#${project.slug}`}>
                    View Project <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <div className="cw-project-results">
                    <span>Results</span>
                    {project.results.map((item) => (
                      <p key={`${project.name}-${item.label}`}>
                        {item.value && <strong>{item.value}</strong>}
                        {item.label}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="cw-case-actions">
            <Link className="cw-button cw-button-secondary" to="/case-studies">
              View All Case Studies <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="cw-text-link" to="/contact">
              Get Results Like These <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="cw-automation cw-section" aria-labelledby="automation-heading">
        <div className="cw-container">
          <div className="cw-section-heading cw-automation-heading">
            <p className="cw-eyebrow">Built for better business</p>
            <h2 id="automation-heading">Our Automation...</h2>
            <p>We integrate AI and messaging to automate customer engagement and operations.</p>
          </div>
          <div className="cw-automation-grid">
            <article className="cw-automation-card">
              <span className="cw-icon-tile"><PhoneCall /></span>
              <h3>AI Live Calling Agent</h3>
              <p>Voice agent that answers calls, qualifies leads, and books meetings with natural conversation.</p>
              <ul>
                <li><Check size={16} aria-hidden="true" />Custom intent flows and knowledge grounding</li>
                <li><Check size={16} aria-hidden="true" />Call summaries and CRM handoff</li>
                <li><Check size={16} aria-hidden="true" />Analytics and iteration for higher conversion</li>
              </ul>
            </article>
            <article className="cw-automation-card">
              <span className="cw-icon-tile"><MessageCircle /></span>
              <h3>Chatbots for WhatsApp &amp; Instagram DM</h3>
              <p>Smart chatbots that handle FAQs, capture leads, and route to human support when needed.</p>
              <ul>
                <li><Check size={16} aria-hidden="true" />WhatsApp Business &amp; Instagram API integrations</li>
                <li><Check size={16} aria-hidden="true" />Automated flows, templates, and persistent context</li>
                <li><Check size={16} aria-hidden="true" />Notifications and analytics dashboards</li>
              </ul>
            </article>
          </div>
          <div className="cw-automation-cta">
            <div>
              <h3>Have a project in mind?</h3>
              <p>Let&apos;s build a fast, beautiful product and automate what matters.</p>
            </div>
            <div className="cw-automation-actions">
              <LiquidButton to="/services/ai-automation" size="md">
                Explore AI Automation <ArrowRight size={17} aria-hidden="true" />
              </LiquidButton>
              <a
                className="cw-button cw-button-demo-black"
                href={`${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent('Hi, I would like to discuss an AI automation project')}`}
                target="_blank"
                rel="noreferrer"
              >
                Get a Demo <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="cw-products cw-section" aria-labelledby="products-heading">
        <div className="cw-container">
          <div className="cw-section-heading">
            <p className="cw-eyebrow">Coming Soon</p>
            <h2 id="products-heading">Our Products...</h2>
            <p>Discover our premium range of products crafted with quality, innovation, and customer satisfaction in mind.</p>
          </div>
          <article className="cw-waveflow-card">
            <div className="cw-waveflow-copy">
              <span className="cw-launch-badge"><span /> Launching soon</span>
              <h3>WaveFlow WhatsApp Bulk Sender</h3>
              <p>Launching soon: get one month of full access with no credit card. Join the waitlist for our local-first, user-controlled WhatsApp Web campaign extension.</p>
              <ul>
                <li><CheckCircle2 size={18} aria-hidden="true" />1 month full access — free</li>
                <li><CheckCircle2 size={18} aria-hidden="true" />No credit card required</li>
                <li><CheckCircle2 size={18} aria-hidden="true" />Personalised CSV campaigns</li>
              </ul>
              <LiquidButton to="/products/techflow-whatsapp-bulk-sender" size="md">
                Get launch access <ArrowRight size={17} aria-hidden="true" />
              </LiquidButton>
            </div>
            <div className="cw-waveflow-art" aria-label="WaveFlow WhatsApp Bulk Sender preview">
              <div className="cw-waveflow-window">
                <span className="cw-window-dots"><i /><i /><i /></span>
                <div className="cw-wave-logo">W</div>
                <p>WaveFlow</p>
                <strong>WhatsApp Bulk Sender</strong>
                <span>Get one month of full access — no card required.</span>
                <div className="cw-waveflow-bottom">
                  <span>Launch offer</span>
                  <span>Join the list <ArrowRight size={14} aria-hidden="true" /></span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="cw-testimonials cw-section" aria-labelledby="testimonials-heading">
        <div className="cw-container">
          <div className="cw-section-heading">
            <p className="cw-eyebrow">Client stories</p>
            <h2 id="testimonials-heading">What clients say...</h2>
            <p>Straight from recent partners who shipped with us.</p>
          </div>
          <div className="cw-testimonial-grid">
            {testimonials.map((testimonial) => (
              <blockquote className="cw-testimonial-card" key={testimonial.initials}>
                <div className="cw-testimonial-top">
                  <span className="cw-testimonial-avatar">{testimonial.initials}</span>
                  <div className="cw-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
                    <span>5 out of 5 stars</span>
                  </div>
                </div>
                <p className="cw-testimonial-quote">“{testimonial.quote}”</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                  <span>{testimonial.industry}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="cw-reliability cw-section" aria-labelledby="reliability-heading">
        <div className="cw-container cw-reliability-inner">
          <div>
            <p className="cw-eyebrow">Reliable by design</p>
            <h2 id="reliability-heading">Our Reliability...</h2>
            <p>
              Emrald Technologies is built on a foundation of trust and technical excellence. We are trusted by hundreds of
              global clients for delivering high-impact projects on time, providing 24/7 maintenance, and offering
              exceptional technical support that ensures your digital infrastructure remains resilient and scalable.
            </p>
          </div>
          <div className="cw-reliability-stats">
            {[
              ['52+', 'Projects Delivered'],
              ['38+', 'Clients Across India & Abroad'],
              ['181+', 'Hrs Automated for Clients (Monthly)'],
              ['148+', 'Support Tickets Resolved'],
            ].map(([value, label]) => (
              <div className="cw-reliability-stat" key={label}>
                <strong><AnimatedCounter value={value} /></strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustGuarantees />

      <section className="cw-certifications" aria-labelledby="certifications-heading">
        <div className="cw-container">
          <h2 id="certifications-heading">Recognized &amp; Certified By</h2>
          <a
            href={SITE_CONFIG.businessFirmsUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '14px',
              padding: '16px 28px',
              borderRadius: '18px',
              background: '#050505',
              border: '1px solid rgba(69, 235, 156, 0.35)',
              color: '#ffffff',
              boxShadow: '0 16px 36px rgba(0, 143, 91, 0.16)',
            }}
          >
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: '12px',
                background: 'rgba(0, 143, 91, 0.2)',
                border: '1px solid rgba(69, 235, 156, 0.45)',
                color: '#45eb9c',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 900,
                fontSize: '1.1rem',
              }}
              aria-hidden="true"
            >
              BF
            </span>
            <span style={{ textAlign: 'left' }}>
              <strong style={{ display: 'block', fontSize: '1rem', color: '#ffffff' }}>BusinessFirms Certified</strong>
              <span style={{ display: 'block', fontSize: '0.82rem', color: '#45eb9c', fontWeight: 600 }}>
                Verified Top AI &amp; Software Engineering Company
              </span>
            </span>
          </a>
        </div>
      </section>

      <section className="cw-final-cta" aria-labelledby="final-cta-heading">
        <div className="cw-container">
          <p className="cw-eyebrow">Your next step</p>
          <h2 id="final-cta-heading">Let&apos;s Build a System That Generates <span>Leads for You 24/7</span></h2>
          <p>Stop relying on referrals and word of mouth. Emrald Technologies builds AI-powered lead generation machines — automated, always-on, and revenue-focused. First call is free.</p>
          <div className="cw-final-actions">
            <LiquidButton href={SITE_CONFIG.strategyCallUrl} size="xxl">
              <PhoneCall size={17} aria-hidden="true" /> Book Free Strategy Call
            </LiquidButton>
            <Link className="cw-button cw-button-outline-light" to="/contact">
              Get Free AI Audit <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <p className="cw-no-pressure">No commitment. No credit card. Just a conversation about your growth.</p>
        </div>
      </section>
    </div>
  );
};
