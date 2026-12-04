import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'normal' | 'narrow' | 'wide';
  style?: React.CSSProperties;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  size = 'normal',
  style = {},
}) => {
  const getMaxWidth = () => {
    switch (size) {
      case 'narrow':
        return '960px';
      case 'wide':
        return '1280px';
      default:
        return 'var(--container-max-width)';
    }
  };

  return (
    <div
      style={{
        maxWidth: getMaxWidth(),
        width: 'min(100% - 48px, ' + getMaxWidth() + ')',
        marginInline: 'auto',
        boxSizing: 'border-box',
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
};
