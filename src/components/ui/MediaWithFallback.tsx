import React, { useEffect, useState } from 'react';

interface MediaWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fallbackLabel?: string;
  fallbackVariant?: 'card' | 'pill' | 'dark-inline';
}

export const MediaWithFallback: React.FC<MediaWithFallbackProps> = ({
  src,
  fallbackSrc,
  fallbackLabel,
  fallbackVariant = 'card',
  alt = '',
  className,
  style,
  ...rest
}) => {
  const [errored, setErrored] = useState(false);
  const [fallbackErrored, setFallbackErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
    setFallbackErrored(false);
  }, [src]);

  if (errored && fallbackSrc && !fallbackErrored) {
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        className={className}
        style={style}
        onError={() => setFallbackErrored(true)}
        {...rest}
      />
    );
  }

  if (errored) {
    const variantStyle: React.CSSProperties =
      fallbackVariant === 'dark-inline'
        ? {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: '0.95rem',
            padding: '0 4px',
            whiteSpace: 'nowrap',
          }
        : fallbackVariant === 'pill'
          ? {
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '38px',
              padding: '0 16px',
              borderRadius: '999px',
              background: '#FFFFFF',
              border: '1px solid #D9D9D9',
              color: '#050505',
              fontWeight: 700,
              fontSize: '0.86rem',
              whiteSpace: 'nowrap',
            }
          : {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FFFFFF 100%)',
              color: '#050505',
              fontWeight: 700,
              fontSize: '0.9rem',
              padding: '1rem',
              textAlign: 'center',
            };

    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Emrald Technologies visual'}
        className={className}
        style={{
          ...variantStyle,
          ...style,
        }}
      >
        {fallbackLabel || alt || 'Emrald Technologies'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setErrored(true)}
      {...rest}
    />
  );
};
