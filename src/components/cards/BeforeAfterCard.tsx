import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

interface BeforeAfterCardProps {
  beforeText: string;
  afterText: string;
}

export const BeforeAfterCard: React.FC<BeforeAfterCardProps> = ({ beforeText, afterText }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
        gap: '1.25rem',
        margin: '2rem 0 0',
      }}
    >
      {/* Before State Card */}
      <div
        style={{
          padding: '1.75rem',
          borderRadius: '20px',
          backgroundColor: '#fafafa',
          border: '1px solid #e5e7eb',
          boxShadow: '0 8px 22px rgba(5, 5, 5, 0.04)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#6b7280',
            fontWeight: 800,
            fontSize: '0.84rem',
            marginBottom: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          <XCircle size={18} aria-hidden="true" />
          Before Emrald Technologies
        </div>
        <p style={{ color: '#4b5563', fontSize: '0.96rem', lineHeight: 1.65, margin: 0 }}>
          {beforeText}
        </p>
      </div>

      {/* After State Card */}
      <div
        style={{
          padding: '1.75rem',
          borderRadius: '20px',
          backgroundColor: '#050505',
          border: '1px solid rgba(69, 235, 156, 0.35)',
          boxShadow: '0 14px 32px rgba(0, 143, 91, 0.14)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#45eb9c',
            fontWeight: 800,
            fontSize: '0.84rem',
            marginBottom: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          <CheckCircle2 size={18} color="#45eb9c" aria-hidden="true" />
          After Emrald Technologies
        </div>
        <p style={{ color: '#f3f4f6', fontSize: '0.96rem', lineHeight: 1.65, fontWeight: 550, margin: 0 }}>
          {afterText}
        </p>
      </div>
    </div>
  );
};
