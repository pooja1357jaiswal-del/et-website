import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Database, Monitor, TrendingUp } from 'lucide-react';
import { ServiceItem } from '../../data/services';
import { Badge } from '../ui/Badge';

const iconMap = {
  Cpu: Bot,
  Database: Database,
  Layout: Monitor,
  TrendingUp: TrendingUp,
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const IconComponent = iconMap[service.iconName];

  return (
    <Link
      to={`/services/${service.slug}`}
      className="cw-shared-service-card"
      style={{
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding: '1.75rem',
        borderRadius: '20px',
        backgroundColor: '#ffffff',
        border: '1px solid #d9d9d9',
        boxShadow: '0 12px 28px rgba(5, 5, 5, 0.045)',
        transition: 'transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease',
        position: 'relative',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
          }}
        >
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              backgroundColor: '#eefbf4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#008f5b',
            }}
          >
            <IconComponent size={24} aria-hidden="true" />
          </div>

          <span
            style={{
              fontSize: '1.1rem',
              fontWeight: 800,
              color: '#d1d5db',
            }}
          >
            {service.number}
          </span>
        </div>

        <div style={{ marginBottom: '0.85rem' }}>
          <Badge variant="outline">{service.badgeText}</Badge>
        </div>

        <h3
          style={{
            fontSize: '1.3rem',
            fontWeight: 760,
            marginBottom: '0.65rem',
            color: '#050505',
            lineHeight: 1.3,
          }}
        >
          {service.title}
        </h3>

        <p
          style={{
            color: '#4b5563',
            marginBottom: '1.25rem',
            fontSize: '0.95rem',
            lineHeight: 1.65,
          }}
        >
          {service.shortDescription}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.5rem' }}>
          {service.features.slice(0, 3).map((feat, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                fontSize: '0.86rem',
                color: '#374151',
              }}
            >
              <span style={{ color: '#008f5b', fontWeight: 700 }}>✓</span>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          paddingTop: '1rem',
          borderTop: '1px solid #eef2f0',
          color: '#008f5b',
          fontSize: '0.92rem',
          fontWeight: 750,
        }}
      >
        <span>Learn More</span>
        <ArrowRight size={16} aria-hidden="true" />
      </div>
    </Link>
  );
};
