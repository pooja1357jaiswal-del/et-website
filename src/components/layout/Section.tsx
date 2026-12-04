import React from 'react';
import { Container } from './Container';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  containerSize?: 'normal' | 'narrow' | 'wide';
  darkBackground?: boolean;
  warmBackground?: boolean;
  style?: React.CSSProperties;
}

export const Section: React.FC<SectionProps> = ({
  children,
  id,
  className = '',
  containerSize = 'normal',
  darkBackground = false,
  warmBackground = false,
  style = {},
}) => {
  const useWarm = warmBackground || darkBackground;
  return (
    <section
      id={id}
      style={{
        paddingTop: 'var(--section-spacing-desktop)',
        paddingBottom: 'var(--section-spacing-desktop)',
        backgroundColor: useWarm ? 'var(--bg-secondary)' : 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      className={className}
    >
      <Container size={containerSize}>
        {children}
      </Container>
    </section>
  );
};
