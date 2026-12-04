import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';

export interface MarqueeProps extends React.ComponentPropsWithoutRef<'div'> {
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  fade?: boolean;
  gap?: number;
  repeat?: number;
  itemClassName?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  speed = 42,
  reverse = false,
  pauseOnHover = true,
  fade = true,
  gap = 48,
  repeat = 3,
  itemClassName,
  className,
  children,
  style,
  onPointerEnter,
  onPointerLeave,
  ...props
}) => {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const copyRef = useRef<HTMLDivElement>(null);
  const spanRef = useRef(0);
  const measuredRef = useRef(false);
  const x = useMotionValue(0);
  const direction = reverse ? 1 : -1;
  const copies = Math.max(2, Math.round(repeat));

  useLayoutEffect(() => {
    const node = copyRef.current;
    if (!node) return;

    const measure = () => {
      const width = node.scrollWidth + gap;
      if (!width) return;

      const previousWidth = spanRef.current;
      if (measuredRef.current && previousWidth !== width) {
        const previousOffset = x.get();
        const progress = reverse
          ? (((previousOffset + previousWidth) % previousWidth) + previousWidth) % previousWidth / previousWidth
          : (((-previousOffset) % previousWidth) + previousWidth) % previousWidth / previousWidth;
        x.set(reverse ? -width + progress * width : -progress * width);
      } else if (!measuredRef.current) {
        x.set(reverse ? -width : 0);
        measuredRef.current = true;
      }

      spanRef.current = width;
      setReady(true);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [gap, reverse, x]);

  useAnimationFrame((_, delta) => {
    const span = spanRef.current;
    if (reduceMotion || paused || !ready || speed <= 0 || span <= 0) return;

    let next = x.get() + (direction * speed * Math.min(delta, 64)) / 1000;
    if (!reverse && next <= -span) next += span;
    if (reverse && next >= 0) next -= span;
    x.set(next);
  });

  return (
    <div
      {...props}
      role="group"
      className={['cw-marquee', className].filter(Boolean).join(' ')}
      style={{
        ...style,
        maskImage: fade
          ? 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)'
          : undefined,
        WebkitMaskImage: fade
          ? 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)'
          : undefined,
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (pauseOnHover) setPaused(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (pauseOnHover) setPaused(false);
      }}
    >
      <motion.div className="cw-marquee-track" style={{ x, gap }}>
        {Array.from({ length: copies }, (_, copy) => (
          <div
            key={copy}
            ref={copy === 0 ? copyRef : undefined}
            aria-hidden={copy > 0 ? true : undefined}
            className={['cw-marquee-copy', itemClassName].filter(Boolean).join(' ')}
            style={{ gap }}
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
