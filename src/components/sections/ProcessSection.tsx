import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';

const steps = [
  { step: '01', title: 'Workflow Audit', desc: 'We pinpoint exact operational delays, repetitive manual entry tasks, and dropped sales lead bottlenecks.' },
  { step: '02', title: 'System Architecture', desc: 'We design the complete database schemas, LLM prompts, trigger webhooks, and UI component structures.' },
  { step: '03', title: 'Build & Integration', desc: 'We engineer high-speed APIs, React interfaces, custom CRM nodes, and WhatsApp automation triggers.' },
  { step: '04', title: 'Rigorous Deployment', desc: 'We test all edge case exception paths, role permissions, and performance benchmarks before going live.' },
  { step: '05', title: 'Telemetry Optimization', desc: 'We continuously refine prompts, campaign targeting, and system throughput using live operational data.' },
];

export const ProcessSection: React.FC = () => {
  return (
    <Section id="methodology">
      <SectionHeading
        eyebrow="Our Methodology"
        title="Predictable 5-Step"
        gradientTitle="Execution Architecture"
        description="How we transform complex manual business bottlenecks into dependable, high-speed automated assets."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          position: 'relative',
        }}
      >
        {steps.map((item, idx) => (
          <motion.div
            key={idx}
            className="cw-spotlight-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            style={{
              padding: '1.75rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              position: 'relative',
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: '2rem',
                fontWeight: 800,
                color: 'var(--accent-cyan)',
                marginBottom: '1rem',
                opacity: 0.8,
              }}
            >
              {item.step}
            </div>
            <h3 className="font-h3" style={{ fontSize: '1.15rem', marginBottom: '0.6rem', color: 'var(--foreground-heading)' }}>
              {item.title}
            </h3>
            <p className="font-small" style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
