import React from 'react';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceCard } from '../cards/ServiceCard';
import { servicesData } from '../../data/services';

export const ServicesOverview: React.FC = () => {
  return (
    <Section id="services-overview" darkBackground>
      <SectionHeading
        eyebrow="Core Capabilities"
        title="Engineering High-Impact"
        gradientTitle="Digital Solutions"
        description="Four core practice pillars designed to optimize operations, capture high-intent leads, and multiply business velocity."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
        }}
      >
        {servicesData.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </Section>
  );
};
