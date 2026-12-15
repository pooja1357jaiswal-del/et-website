import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Home as HomeIcon, PhoneCall } from 'lucide-react';
import { verifiedProjects } from '../data/caseStudiesData';
import { SITE_CONFIG } from '../data/siteConfig';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MediaWithFallback } from '../components/ui/MediaWithFallback';
import { CTASection } from '../components/sections/CTASection';
import { TrustGuarantees } from '../components/sections/TrustGuarantees';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { SEO } from '../components/seo/SEO';

const categories = ['All', ...verifiedProjects.map((p) => p.category)];

export const CaseStudies: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  const filteredProjects =
    selectedCategory === 'All'
      ? verifiedProjects
      : verifiedProjects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <SEO
        title="Case Studies & Client Results | Emrald Technologies"
        description="Explore verified Emrald Technologies client case studies across InteriorJi, Goukrishi, and ALT Projects Jr — web development, WhatsApp automation, and lead generation."
        path="/case-studies"
      />
      <section className="cw-page-hero" style={{ backgroundImage: "url('/images/case-studies/alt-projects.jpg')" }}>
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Case Studies</span>
          </nav>

          <div style={{ maxWidth: '840px' }}>
            <p className="font-eyebrow" style={{ marginBottom: 14 }}>Proof, Not Promises</p>
            <h1 className="font-display" style={{ marginBottom: 18 }}>
              Real Clients. Real Numbers. <span style={{ color: '#050505' }}>Real Results.</span>
            </h1>
            <p className="font-body-large" style={{ color: '#050505', marginBottom: 28, maxWidth: '720px' }}>
              Every case study below is based on actual client engagements across web development, WhatsApp lead automation,
              and conversion systems — not estimates or projections.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Button href={SITE_CONFIG.strategyCallUrl} size="lg" icon={<PhoneCall size={18} aria-hidden="true" />} iconPosition="left">
                Book Free Strategy Call
              </Button>
              <Button to="/contact" variant="secondary" size="lg" icon={<ArrowRight size={18} aria-hidden="true" />}>
                Discuss Your Project
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Section warmBackground>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div>
            <p className="font-eyebrow" style={{ marginBottom: 6 }}>Selected Work</p>
            <h2 className="font-h3" style={{ fontSize: '1.55rem' }}>Filter by industry &amp; solution</h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Filter case studies">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '9px 16px',
                    borderRadius: '999px',
                    border: active ? '1px solid #171717' : '1px solid #D9D9D9',
                    background: active ? '#050505' : '#ffffff',
                    color: active ? '#ffffff' : '#777777',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gap: '28px' }}>
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              id={project.slug}
              className="cw-surface-card cw-case-study-card"
              style={{
                overflow: 'hidden',
                borderColor: '#D9D9D9',
              }}
            >
              <div className="cw-case-study-media">
                <MediaWithFallback
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackLabel={project.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', background: '#FFFFFF' }}
                  loading="lazy"
                />
              </div>

              <div className="cw-case-study-content">
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <Badge variant="green">{project.category}</Badge>
                    <span style={{ color: '#050505', fontSize: '0.86rem', fontWeight: 600 }}>{project.market}</span>
                  </div>
                  <h2 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.05rem)', fontWeight: 800, color: '#050505', letterSpacing: '-0.03em' }}>
                    {project.name}
                  </h2>
                </div>

                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 850, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#050505', marginBottom: 4 }}>
                    Problem
                  </div>
                  <p style={{ margin: 0, color: '#050505', fontSize: '0.96rem', lineHeight: 1.65 }}>{project.problem}</p>
                </div>

                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 850, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#050505', marginBottom: 4 }}>
                    What We Built
                  </div>
                  <p style={{ margin: 0, color: '#050505', fontSize: '0.96rem', lineHeight: 1.65 }}>{project.built}</p>
                </div>

                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 850, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#050505', marginBottom: 4 }}>
                    Client Outcome
                  </div>
                  <p style={{ margin: 0, color: '#050505', fontSize: '0.96rem', lineHeight: 1.65 }}>{project.outcome}</p>
                </div>

                <div style={{ padding: '16px 18px', borderRadius: 14, background: '#FFFFFF', border: '1px solid #D9D9D9' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 850, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#050505', marginBottom: 8 }}>
                    Verified Results
                  </div>
                  <div style={{ display: 'grid', gap: 8 }}>
                    {project.results.map((res) => (
                      <p key={res.label} style={{ margin: 0, display: 'flex', alignItems: 'baseline', gap: 8, color: '#050505', fontSize: '0.92rem' }}>
                        {res.value && <strong style={{ color: '#050505', fontSize: '1.08rem' }}>{res.value}</strong>}
                        <span>{res.label}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '6px 12px',
                        borderRadius: 999,
                        border: '1px solid #D9D9D9',
                        background: '#ffffff',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: '#050505',
                      }}
                    >
                      <CheckCircle2 size={14} color="#050505" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Company Track Record"
          title="Consistent Execution Across"
          gradientTitle="50+ Projects"
          description="Measured operational impact delivered for businesses across India and abroad."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
          {[
            ['52+', 'Projects Delivered'],
            ['38+', 'Clients Across India & Abroad'],
            ['181+', 'Hrs Automated for Clients (Monthly)'],
            ['148+', 'Support Tickets Resolved'],
          ].map(([value, label]) => (
            <div
              key={label}
              style={{
                padding: '24px',
                borderRadius: 18,
                background: '#FFFFFF',
                border: '1px solid #D9D9D9',
                textAlign: 'center',
              }}
            >
              <strong style={{ display: 'block', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#008f5b', lineHeight: 1.1 }}>
                <AnimatedCounter value={value} />
              </strong>
              <span style={{ display: 'block', marginTop: 8, color: '#050505', fontSize: '0.88rem', fontWeight: 600 }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <TrustGuarantees />

      <CTASection />
    </div>
  );
};
