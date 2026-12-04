import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Bot, ShieldCheck, ChevronDown } from 'lucide-react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export const HeroSection: React.FC = () => {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'calc(var(--navbar-height-desktop) + clamp(2.5rem, 5vw, 4.5rem))',
        paddingBottom: 'clamp(2rem, 4vw, 3.5rem)',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      {/* Background Tech Grid & Radial Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, #000 30%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '450px',
          background: 'radial-gradient(circle at 50% 30%, rgba(5, 5, 5, 0.12) 0%, rgba(5, 5, 5, 0.04) 50%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '920px', margin: '0 auto' }}>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: '1.75rem', display: 'inline-flex' }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.4rem 1rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(5, 5, 5, 0.08)',
                border: '1px solid rgba(119, 119, 119, 0.25)',
                color: 'var(--accent-cyan)',
                fontSize: 'var(--font-eyebrow)',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Sparkles size={14} />
              <span>DIGITAL SYSTEMS • AUTOMATION • TECHNOLOGY</span>
            </div>
          </motion.div>

          {/* Editorial Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-display"
            style={{
              fontSize: 'clamp(2.75rem, 5.5vw + 1rem, 4.75rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
              marginBottom: '1.75rem',
              color: 'var(--foreground-heading)',
            }}
          >
            Build smarter.<br />
            <span className="text-gradient">Automate faster.</span><br />
            Scale further.
          </motion.h1>

          {/* Controlled Supporting Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="font-body-large"
            style={{
              color: 'var(--muted)',
              maxWidth: '640px',
              margin: '0 auto 2.5rem auto',
              lineHeight: 1.65,
            }}
          >
            We design and build digital systems, intelligent automation and high-performance web experiences that help modern businesses operate and grow.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '3.5rem',
            }}
          >
            <Button to="/contact" size="lg" icon={<ArrowRight size={18} />}>
              Start a Project
            </Button>
            <Button to="/services" variant="outline" size="lg">
              Explore Services
            </Button>
          </motion.div>

          {/* Restrained Technology Telemetry Proof Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              maxWidth: '780px',
              padding: '1.25rem 1.75rem',
              borderRadius: 'var(--radius-xl)',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              backdropFilter: 'blur(16px)',
              boxShadow: 'var(--shadow-card), 0 0 30px rgba(5, 5, 5, 0.4)',
            }}
          >
            {/* Telemetry Header */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '0.85rem',
                marginBottom: '1rem',
                borderBottom: '1px solid var(--border-color)',
                fontSize: '0.8rem',
                color: 'var(--muted)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--success)', boxShadow: '0 0 8px var(--success)' }} />
                <span style={{ fontWeight: 600, color: 'var(--foreground-heading)' }}>CircuitWave Architecture Core</span>
              </div>
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.05em', color: 'var(--accent-cyan)' }}>
                SYSTEM OPERATIONAL • 99.98% SLA
              </div>
            </div>

            {/* Metrics Row */}
            <div
              style={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ color: 'var(--accent-cyan)', padding: '0.5rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(5, 5, 5, 0.1)' }}>
                  <Zap size={20} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, color: 'var(--foreground-heading)', fontSize: '1.15rem' }}>Sub-15ms</div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--muted)' }}>API Execution Latency</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ color: 'var(--accent-teal)', padding: '0.5rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(5, 5, 5, 0.1)' }}>
                  <Bot size={20} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, color: 'var(--foreground-heading)', fontSize: '1.15rem' }}>100k+</div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--muted)' }}>Automated Tasks / Mo</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ color: '#777777', padding: '0.5rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(5, 5, 5, 0.1)' }}>
                  <ShieldCheck size={20} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, color: 'var(--foreground-heading)', fontSize: '1.15rem' }}>100% IP</div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--muted)' }}>Source Code Ownership</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll Cue Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.35rem',
          color: 'var(--muted-dark)',
          fontSize: '0.725rem',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginTop: '2rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <span>SCROLL TO EXPLORE</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} style={{ color: 'var(--accent-cyan)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
};
