import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  gradientTitle?: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  gradientTitle,
  description,
  align = 'center',
  className = '',
}) => {
  return (
    <div
      style={{
        textAlign: align,
        maxWidth: align === 'center' ? '780px' : '100%',
        margin: align === 'center' ? '0 auto 3rem auto' : '0 0 2.5rem 0',
      }}
      className={className}
    >
      {eyebrow && (
        <div className="font-eyebrow" style={{ marginBottom: '0.75rem' }}>
          {eyebrow}
        </div>
      )}
      <h2 className="font-h2" style={{ marginBottom: description ? '1rem' : '0' }}>
        {title}{' '}
        {gradientTitle && <span style={{ color: 'var(--accent-green)' }}>{gradientTitle}</span>}
      </h2>
      {description && (
        <p className="font-body-large" style={{ color: 'var(--muted)' }}>
          {description}
        </p>
      )}
    </div>
  );
};
