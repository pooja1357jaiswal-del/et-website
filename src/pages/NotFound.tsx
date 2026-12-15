import React from 'react';
import { ArrowRight, Home as HomeIcon } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/seo/SEO';

export const NotFound: React.FC = () => {
  return (
    <section className="cw-page-hero" style={{ minHeight: '68vh', display: 'flex', alignItems: 'center' }}>
      <SEO
        title="Page Not Found | Emrald Technologies"
        description="The requested page could not be found on Emrald Technologies."
        path="/404"
        noIndex
      />
      <Container style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <p className="font-eyebrow" style={{ marginBottom: 12 }}>404 — Page Not Found</p>
        <h1 className="font-display" style={{ marginBottom: 16 }}>
          We couldn&apos;t find that <span style={{ color: '#050505' }}>page</span>
        </h1>
        <p className="font-body-large" style={{ maxWidth: 600, margin: '0 auto 28px', color: '#050505' }}>
          The link may have moved or the URL may be mistyped. Jump back to the homepage or explore our services below.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
          <Button to="/" size="lg" icon={<HomeIcon size={17} aria-hidden="true" />} iconPosition="left">
            Back to Homepage
          </Button>
          <Button to="/services" variant="secondary" size="lg" icon={<ArrowRight size={17} aria-hidden="true" />}>
            Explore Services
          </Button>
        </div>
      </Container>
    </section>
  );
};
