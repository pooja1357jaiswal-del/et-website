import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'cyan' | 'teal' | 'purple' | 'outline' | 'green';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  icon,
  variant = 'green',
}) => {
  const getBadgeStyle = (): React.CSSProperties => {
    let bg = '#ffffff';
    let border = '#D9D9D9';
    let color = '#050505';

    if (variant === 'green') {
      bg = '#ffffff';
      border = '#D9D9D9';
      color = '#050505';
    } else if (variant === 'outline') {
      bg = '#ffffff';
      border = '#D9D9D9';
      color = '#777777';
    }

    return {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.45rem',
      padding: '0.35rem 0.85rem',
      borderRadius: 'var(--radius-full)',
      fontSize: '0.76rem',
      fontWeight: 750,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      backgroundColor: bg,
      border: `1px solid ${border}`,
      color,
    };
  };

  return (
    <span style={getBadgeStyle()}>
      {icon && <span style={{ display: 'inline-flex' }}>{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
