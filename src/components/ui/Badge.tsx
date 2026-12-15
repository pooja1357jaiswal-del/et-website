import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'cyan' | 'teal' | 'purple' | 'outline' | 'orange' | 'green' | 'dark-green';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  icon,
  variant = 'green',
}) => {
  const getBadgeStyle = (): React.CSSProperties => {
    let bg = '#eefbf4';
    let border = '#a7f3d0';
    let color = '#006b45';

    if (variant === 'dark-green') {
      bg = 'rgba(255, 255, 255, 0.05)';
      border = 'rgba(117, 230, 169, 0.25)';
      color = '#45eb9c';
    } else if (variant === 'outline') {
      bg = '#ffffff';
      border = '#d9d9d9';
      color = '#4b5563';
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
