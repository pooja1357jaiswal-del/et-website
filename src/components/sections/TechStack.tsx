import React from 'react';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';

const techCategories = [
  { category: 'AI & Automation', tools: ['OpenAI GPT-4o', 'n8n Workflows', 'WhatsApp Business API', 'LangChain', 'Python'] },
  { category: 'Frontend & Web', tools: ['React 18', 'Next.js', 'Vite', 'TypeScript', 'Framer Motion', 'Modern Vanilla CSS'] },
  { category: 'Backend & Data', tools: ['Node.js', 'PostgreSQL', 'Supabase', 'REST & GraphQL APIs', 'Docker'] },
  { category: 'Growth & Ads', tools: ['Google Ads', 'Meta Pixel & CAPI', 'Google Analytics 4', 'Hotjar', 'SEMrush'] },
];

export const TechStack: React.FC = () => {
  return (
    <Section darkBackground>
      <SectionHeading
        eyebrow="Modern Stack"
        title="Battle-Tested Technologies"
        gradientTitle="We Build With"
        description="We implement high-speed, enterprise-secure frameworks designed for scale, maintainability, and sub-second performance."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem',
        }}
      >
        {techCategories.map((cat, idx) => (
          <div
            key={idx}
            style={{
              padding: '1.75rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-color)',
            }}
          >
            <h3
              style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                color: 'var(--foreground-heading)',
                marginBottom: '1.25rem',
              }}
            >
              {cat.category}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {cat.tools.map((tool, tIdx) => (
                <Badge key={tIdx} variant={tIdx % 2 === 0 ? 'cyan' : 'teal'}>
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
