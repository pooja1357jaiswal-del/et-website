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
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.25rem',
        margin: '2rem 0 0',
      }}
    >
      {/* Before State Card */}
      <div
        style={{
          padding: '1.75rem',
          borderRadius: '20px',
          backgroundColor: '#FFFFFF',
          border: '1px solid #D9D9D9',
          boxShadow: '0 8px 22px rgba(119, 119, 119, 0.04)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#050505',
            fontWeight: 800,
            fontSize: '0.84rem',
            marginBottom: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          <XCircle size={18} aria-hidden="true" />
          Before CircuitWave
        </div>
        <p style={{ color: '#777777', fontSize: '0.96rem', lineHeight: 1.65, margin: 0 }}>
          {beforeText}
        </p>
      </div>

      {/* After State Card */}
      <div
        style={{
          padding: '1.75rem',
          borderRadius: '20px',
          backgroundColor: '#ffffff',
          border: '1px solid #D9D9D9',
          boxShadow: '0 14px 30px rgba(119, 119, 119, 0.09)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: '#777777',
            fontWeight: 800,
            fontSize: '0.84rem',
            marginBottom: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          <CheckCircle2 size={18} color="#777777" aria-hidden="true" />
          After CircuitWave
        </div>
        <p style={{ color: '#050505', fontSize: '0.96rem', lineHeight: 1.65, fontWeight: 550, margin: 0 }}>
          {afterText}
        </p>
      </div>
    </div>
  );
};
