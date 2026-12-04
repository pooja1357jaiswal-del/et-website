import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Code2,
  Globe2,
  MessageCircle,
  PhoneCall,
  RotateCcw,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { GlowCard } from '../ui/spotlight-card';
import './AboutEcosystem.css';

type ServiceId =
  | 'web-apps'
  | 'ai-automation'
  | 'whatsapp-automation'
  | 'voice-agents'
  | 'digital-marketing'
  | 'custom-software';

type ServicePosition = 'north' | 'north-east' | 'south-east' | 'south' | 'south-west' | 'north-west';

type EcosystemService = {
  id: ServiceId;
  title: string;
  description: string;
  businessValue: string;
  position: ServicePosition;
  icon: LucideIcon;
  path: string;
  anchor: { x: number; y: number };
};

const services: EcosystemService[] = [
  {
    id: 'web-apps',
    title: 'Website & App Development',
    description: 'Responsive websites and applications shaped around the customer journey and business needs.',
    businessValue: 'Creates a clear, accessible digital touchpoint for customers.',
    position: 'north',
    icon: Globe2,
    path: 'M500 260 C500 205 500 130 500 58',
    anchor: { x: 500, y: 58 },
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'AI-supported workflows for routine tasks, information handling, and business processes.',
    businessValue: 'Helps teams reduce repetitive steps and keep work moving.',
    position: 'north-east',
    icon: Bot,
    path: 'M565 350 C645 312 720 235 825 202',
    anchor: { x: 825, y: 202 },
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    description: 'Automated WhatsApp conversations, responses, and follow-up journeys connected to business workflows.',
    businessValue: 'Keeps customer conversations connected to useful next steps.',
    position: 'south-east',
    icon: MessageCircle,
    path: 'M565 450 C645 488 720 565 825 586',
    anchor: { x: 825, y: 586 },
  },
  {
    id: 'voice-agents',
    title: 'Voice Agents',
    description: 'Voice-based agents for conversational handling of common enquiries and interactions.',
    businessValue: 'Adds a consistent voice channel for routine customer interactions.',
    position: 'south',
    icon: PhoneCall,
    path: 'M500 540 C500 596 500 676 500 742',
    anchor: { x: 500, y: 742 },
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Digital marketing across search, paid media, and other relevant channels.',
    businessValue: 'Connects business messaging with audience discovery and engagement.',
    position: 'south-west',
    icon: TrendingUp,
    path: 'M435 450 C355 488 280 565 175 586',
    anchor: { x: 175, y: 586 },
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description: 'Purpose-built software that connects tools and workflows around specific business needs.',
    businessValue: 'Brings processes together in systems tailored to the organization.',
    position: 'north-west',
    icon: Code2,
    path: 'M435 350 C355 312 280 235 175 202',
    anchor: { x: 175, y: 202 },
  },
];

export const AboutEcosystem: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ServiceId | null>(null);
  const selectedService = services.find((service) => service.id === selectedId);

  return (
    <GlowCard
      className="cw-about-ecosystem"
      customSize
      unstyled
      glowColor="green"
      glowSize={260}
      role="region"
      aria-label="Interactive Emrald Technologies digital ecosystem"
    >
      <div className="cw-ecosystem-content">
        <header className="cw-ecosystem-header">
          <div>
            <p className="cw-ecosystem-eyebrow">Connected digital capabilities</p>
            <p className="cw-ecosystem-intro">Explore how our services work together.</p>
          </div>
          <span className="cw-ecosystem-powered">
            <span aria-hidden="true" />
            Powered by Intelligent Technology
          </span>
        </header>

        <div className="cw-ecosystem-stage">
          <svg
            className="cw-ecosystem-connections"
            viewBox="0 0 1000 800"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            {services.map((service) => (
              <g key={service.id}>
                <path
                  className="cw-ecosystem-path"
                  d={service.path}
                  data-selected={selectedId === service.id}
                />
                <circle
                  className="cw-ecosystem-junction"
                  cx={service.anchor.x}
                  cy={service.anchor.y}
                  r="7"
                  data-selected={selectedId === service.id}
                />
              </g>
            ))}
          </svg>

          <div className="cw-ecosystem-hub">
            <img src={SITE_CONFIG.logoUrl} alt="Emrald Technologies emblem" decoding="async" />
            <span>EMRALD</span>
            <small>TECHNOLOGIES</small>
            <span className="cw-ecosystem-hub-caption">One connected ecosystem</span>
          </div>

          <div className="cw-ecosystem-services">
            {services.map((service) => {
              const Icon = service.icon;
              const isSelected = selectedId === service.id;

              return (
                <button
                  className={`cw-ecosystem-node cw-ecosystem-node--${service.position}${isSelected ? ' is-selected' : ''}`}
                  type="button"
                  key={service.id}
                  aria-pressed={isSelected}
                  aria-controls="cw-ecosystem-details"
                  onClick={() => setSelectedId(isSelected ? null : service.id)}
                >
                  <span className="cw-ecosystem-node-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="cw-ecosystem-node-label">{service.title}</span>
                  <ArrowUpRight className="cw-ecosystem-node-arrow" size={14} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="cw-ecosystem-details"
          id="cw-ecosystem-details"
          aria-live="polite"
          aria-atomic="true"
        >
          {selectedService ? (
            <div className="cw-ecosystem-detail" key={selectedService.id}>
              <div className="cw-ecosystem-detail-icon">
                <selectedService.icon size={20} aria-hidden="true" />
              </div>
              <div className="cw-ecosystem-detail-copy">
                <p className="cw-ecosystem-detail-eyebrow">Selected capability</p>
                <h3>{selectedService.title}</h3>
                <p>{selectedService.description}</p>
                <div className="cw-ecosystem-value">
                  <strong>Business value</strong>
                  <span>{selectedService.businessValue}</span>
                </div>
              </div>
              <button
                className="cw-ecosystem-reset"
                type="button"
                onClick={() => setSelectedId(null)}
              >
                <RotateCcw size={15} aria-hidden="true" />
                View all services
              </button>
            </div>
          ) : (
            <div className="cw-ecosystem-empty">
              <span className="cw-ecosystem-empty-mark" aria-hidden="true">+</span>
              <div>
                <strong>Explore the ecosystem</strong>
                <p>Select any service to see its role and business value.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </GlowCard>
  );
};
