import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: '840px', margin: '0 auto' }}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            style={{
              borderRadius: '18px',
              backgroundColor: '#ffffff',
              border: isOpen ? '1px solid rgba(0, 143, 91, 0.45)' : '1px solid #d9d9d9',
              boxShadow: isOpen ? '0 12px 28px rgba(0, 143, 91, 0.08)' : '0 4px 14px rgba(5, 5, 5, 0.03)',
              overflow: 'hidden',
              transition: 'border-color 180ms ease, box-shadow 180ms ease',
            }}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              style={{
                width: '100%',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'none',
                border: 'none',
                color: isOpen ? '#008f5b' : '#050505',
                fontSize: '1.03rem',
                fontWeight: 700,
                textAlign: 'left',
                cursor: 'pointer',
                fontFamily: 'inherit',
                gap: '1rem',
              }}
            >
              <span>{item.question}</span>
              <ChevronDown
                size={20}
                aria-hidden="true"
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 180ms ease',
                  flexShrink: 0,
                  color: isOpen ? '#008f5b' : '#66736c',
                }}
              />
            </button>

            {isOpen && (
              <div
                style={{
                  padding: '0 1.5rem 1.35rem 1.5rem',
                  color: '#374151',
                  fontSize: '0.96rem',
                  lineHeight: 1.65,
                  borderTop: '1px solid #eef2f0',
                  paddingTop: '1rem',
                }}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
