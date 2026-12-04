import React from 'react';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Accordion } from '../ui/Accordion';

const defaultFaqs = [
  {
    question: 'How is Emrald Technologies different from traditional web agencies?',
    answer:
      'Traditional agencies build static sites and walk away. Emrald Technologies handles AI automation, CRM/ERP systems, high-converting websites, and digital marketing under one roof so your lead capture and follow-up work together seamlessly.',
  },
  {
    question: 'What is the typical timeframe for a project build?',
    answer:
      'Most AI WhatsApp bots go live within 7 days, conversion-focused landing pages in 48 hours to 2 weeks, and custom CRM/ERP deployments in 2 to 4 weeks depending on workflow complexity.',
  },
  {
    question: 'Do we own the source code and database assets?',
    answer:
      'Yes. You retain full ownership of your website code, CRM database architecture, and project assets with zero vendor lock-in.',
  },
  {
    question: 'How do you handle ongoing support and optimization?',
    answer:
      'We provide ongoing maintenance, technical support, and monthly KPI tracking focused on leads generated, cost per lead, and conversion rate.',
  },
];

interface FAQSectionProps {
  customFaqs?: { question: string; answer: string }[];
  warmBackground?: boolean;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ customFaqs, warmBackground = false }) => {
  return (
    <Section id="faq" warmBackground={warmBackground}>
      <SectionHeading
        eyebrow="Clear Answers"
        title="Frequently Asked"
        gradientTitle="Questions"
        description="Everything you need to know about working with Emrald Technologies on your AI, CRM, Web, and Marketing systems."
      />
      <Accordion items={customFaqs || defaultFaqs} />
    </Section>
  );
};
