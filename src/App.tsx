import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloat } from './components/layout/WhatsAppFloat';
import { SpotlightEffects } from './components/ui/spotlight-card';
import { Home } from './pages/Home';

const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail').then((m) => ({ default: m.ServiceDetail })));
const CityServiceDetail = lazy(() => import('./pages/CityServiceDetail').then((m) => ({ default: m.CityServiceDetail })));
const CaseStudies = lazy(() => import('./pages/CaseStudies').then((m) => ({ default: m.CaseStudies })));
const Blog = lazy(() => import('./pages/Blog').then((m) => ({ default: m.Blog })));
const BlogPost = lazy(() => import('./pages/BlogPost').then((m) => ({ default: m.BlogPost })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Team = lazy(() => import('./pages/Team').then((m) => ({ default: m.Team })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Terms = lazy(() => import('./pages/Terms').then((m) => ({ default: m.Terms })));
const Privacy = lazy(() => import('./pages/Privacy').then((m) => ({ default: m.Privacy })));
const WaveFlowProduct = lazy(() => import('./pages/WaveFlowProduct').then((m) => ({ default: m.WaveFlowProduct })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const PageLoader: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    style={{
      minHeight: '55vh',
      display: 'grid',
      placeItems: 'center',
      padding: '140px 24px 60px',
      color: '#050505',
      fontWeight: 600,
    }}
  >
    Loading…
  </div>
);

const RoutedApp: React.FC = () => {
  return (
    <>
      <SpotlightEffects />
      <ScrollToTop />
      <a href="#main-content" className="cw-skip-link">
        Skip to main content
      </a>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: 'var(--bg-primary)',
          color: '#050505',
        }}
      >
        <Navbar />
        <main id="main-content" tabIndex={-1} style={{ flex: 1, outline: 'none' }}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/services/:citySlug/:serviceSlug" element={<CityServiceDetail />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<Team />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/products/techflow-whatsapp-bulk-sender" element={<WaveFlowProduct />} />
              <Route path="/products/chatflow-whatsapp-bulk-sender" element={<WaveFlowProduct />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <RoutedApp />
    </BrowserRouter>
  );
};

export default App;
