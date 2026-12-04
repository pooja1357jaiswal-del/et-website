import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'light' | 'outline-light';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  icon,
  iconPosition = 'right',
  className = '',
  type = 'button',
  fullWidth = false,
  disabled = false,
}) => {
  const getStyles = (): React.CSSProperties => {
    let bg = 'var(--obsidian)';
    let color = '#ffffff';
    let border = '1px solid transparent';
    let shadow = 'var(--shadow-glow)';

    if (variant === 'secondary' || variant === 'outline') {
      bg = 'rgba(255, 255, 255, 0.9)';
      color = '#777777';
      border = '1px solid rgba(119, 119, 119, 0.2)';
      shadow = 'none';
    } else if (variant === 'text') {
      bg = 'transparent';
      color = 'var(--accent-green)';
      border = '1px solid transparent';
      shadow = 'none';
    } else if (variant === 'light') {
      bg = '#ffffff';
      color = '#050505';
      border = '1px solid transparent';
      shadow = '0 10px 24px rgba(5, 5, 5, 0.08)';
    } else if (variant === 'outline-light') {
      bg = 'transparent';
      color = '#ffffff';
      border = '1px solid rgba(255, 255, 255, 0.62)';
      shadow = 'none';
    }

    if (disabled) {
      bg = '#ffffff';
      color = '#777777';
      border = '1px solid #D9D9D9';
      shadow = 'none';
    }

    let padding = '0 22px';
    let fontSize = '0.96rem';
    let height = '50px';

    if (size === 'sm') {
      padding = '0 16px';
      fontSize = '0.86rem';
      height = '40px';
    } else if (size === 'lg') {
      padding = '0 26px';
      fontSize = '0.98rem';
      height = '54px';
    }

    return {
      background: bg,
      color,
      border,
      borderRadius: 'var(--radius-full)',
      padding,
      fontSize,
      fontWeight: 730,
      minHeight: height,
      display: fullWidth ? 'flex' : 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.55rem',
      cursor: disabled ? 'not-allowed' : 'pointer',
      textDecoration: 'none',
      boxShadow: shadow,
      transition: 'transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease, border-color 180ms ease',
      width: fullWidth ? '100%' : 'auto',
      boxSizing: 'border-box',
      opacity: disabled ? 0.65 : 1,
      pointerEvents: disabled ? 'none' : 'auto',
      fontFamily: 'inherit',
    };
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span style={{ display: 'inline-flex' }}>{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span style={{ display: 'inline-flex' }}>{icon}</span>
      )}
    </>
  );

  const buttonClassName = `cw-btn cw-btn-${variant} ${className}`.trim();

  if (to && !disabled) {
    return (
      <Link to={to} style={getStyles()} className={buttonClassName}>
        {content}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={getStyles()} className={buttonClassName}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} style={getStyles()} className={buttonClassName}>
      {content}
    </button>
  );
};
