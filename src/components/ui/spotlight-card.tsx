import React, { useEffect } from 'react';

type SpotlightStyle = React.CSSProperties & {
  '--cw-spotlight-color': string;
  '--cw-spotlight-size': string;
};

type SpotlightCardOwnProps = {
  glowColor?: string;
  glowSize?: number | string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

export type SpotlightCardProps<T extends React.ElementType = 'div'> = SpotlightCardOwnProps & {
  as?: T;
} & Omit<React.ComponentPropsWithoutRef<T>, keyof SpotlightCardOwnProps | 'as'>;

const spotlightTargetSelector = [
  '[data-spotlight-card]',
  '.cw-spotlight-card',
  '.cw-surface-card',
  '.cw-shared-service-card',
  '.cw-problem-card',
  '.cw-service-card',
  '.cw-service-detail',
  '.cw-difference-card',
  '.cw-project-card',
  '.cw-automation-card',
  '.cw-automation-cta',
  '.cw-waveflow-card',
  '.cw-testimonial-card',
  '.cw-reliability-stat',
  '.cws-core-card',
  '.cws-specialized-card',
  '.cws-market-card',
].join(',');

export function SpotlightCard<T extends React.ElementType = 'div'>({
  as,
  glowColor = '#008f5b',
  glowSize = 280,
  className,
  style,
  children,
  ...props
}: SpotlightCardProps<T>) {
  const Component = as ?? 'div';
  const spotlightStyle: SpotlightStyle = {
    ...style,
    '--cw-spotlight-color': glowColor,
    '--cw-spotlight-size': typeof glowSize === 'number' ? `${glowSize}px` : glowSize,
  };

  return (
    <Component
      {...props}
      className={['cw-spotlight-card', 'cw-spotlight-surface', className].filter(Boolean).join(' ')}
      data-spotlight-card=""
      style={spotlightStyle}
    >
      {children}
    </Component>
  );
}

export type GlowCardColor = 'blue' | 'purple' | 'green' | 'red' | 'orange';
export type GlowCardSize = 'sm' | 'md' | 'lg';

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: GlowCardColor;
  glowSize?: number | string;
  size?: GlowCardSize;
  width?: string | number;
  height?: string | number;
  customSize?: boolean;
  unstyled?: boolean;
};

const glowColors: Record<GlowCardColor, string> = {
  blue: '#4387F5',
  purple: '#8B5CF6',
  green: '#008f5b',
  red: '#E5484D',
  orange: '#E88732',
};

const toCssLength = (value: string | number) => (
  typeof value === 'number' ? `${value}px` : value
);

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className,
  style,
  glowColor = 'green',
  glowSize = 200,
  size = 'md',
  width,
  height,
  customSize = false,
  unstyled = false,
  ...props
}) => {
  const sizeClassName = customSize ? 'cw-glow-card--custom' : `cw-glow-card--${size}`;
  const glowCardStyle: React.CSSProperties = {
    ...style,
    ...(width !== undefined ? { width: toCssLength(width) } : {}),
    ...(height !== undefined ? { height: toCssLength(height) } : {}),
  };

  return (
    <SpotlightCard
      {...props}
      glowColor={glowColors[glowColor]}
      glowSize={glowSize}
      className={[
        'cw-glow-card',
        sizeClassName,
        unstyled ? 'cw-glow-card--unstyled' : '',
        className,
      ].filter(Boolean).join(' ')}
      style={glowCardStyle}
    >
      {children}
    </SpotlightCard>
  );
};

export const SpotlightEffects: React.FC = () => {
  useEffect(() => {
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!hasFinePointer || prefersReducedMotion) return;

    let activeCard: HTMLElement | null = null;
    let pointerX: number | null = null;
    let pointerY: number | null = null;
    let animationFrame: number | null = null;

    const clearActiveCard = () => {
      activeCard?.classList.remove('cw-spotlight-active');
      activeCard = null;
      pointerX = null;
      pointerY = null;
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const updateSpotlightPosition = () => {
      animationFrame = null;
      if (!activeCard?.isConnected || pointerX === null || pointerY === null) return;

      const bounds = activeCard.getBoundingClientRect();
      const pointerIsInside =
        pointerX >= bounds.left &&
        pointerX <= bounds.right &&
        pointerY >= bounds.top &&
        pointerY <= bounds.bottom;

      if (!pointerIsInside) {
        clearActiveCard();
        return;
      }

      activeCard.style.setProperty('--cw-spotlight-x', `${pointerX - bounds.left}px`);
      activeCard.style.setProperty('--cw-spotlight-y', `${pointerY - bounds.top}px`);
    };

    const schedulePositionUpdate = () => {
      if (animationFrame === null) {
        animationFrame = requestAnimationFrame(updateSpotlightPosition);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        clearActiveCard();
        return;
      }

      const nextCard =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(spotlightTargetSelector)
          : null;

      if (nextCard !== activeCard) {
        clearActiveCard();
        activeCard = nextCard;
        activeCard?.classList.add('cw-spotlight-surface', 'cw-spotlight-active');
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!activeCard) return;

      schedulePositionUpdate();
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!activeCard || !(event.target instanceof Element)) return;

      const leavingCard = event.target.closest<HTMLElement>(spotlightTargetSelector);
      if (leavingCard !== activeCard) return;
      if (event.relatedTarget instanceof Node && leavingCard.contains(event.relatedTarget)) return;

      clearActiveCard();
    };

    const handleViewportChange = () => {
      if (activeCard) schedulePositionUpdate();
    };

    const handleWindowBlur = () => clearActiveCard();

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerout', handlePointerOut);
    document.addEventListener('scroll', handleViewportChange, { capture: true, passive: true });
    window.addEventListener('resize', handleViewportChange, { passive: true });
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('scroll', handleViewportChange, true);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('blur', handleWindowBlur);
      clearActiveCard();
    };
  }, []);

  return null;
};
