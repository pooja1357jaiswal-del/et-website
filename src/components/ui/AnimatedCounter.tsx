import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
  className?: string;
}

/**
 * Scroll-triggered metric ticker inspired by 21st.dev luxury KPI counters.
 * Parses leading numeric values (e.g. "52+", "181+", "99.9%", "3.2x")
 * and animates smoothly on first viewport entry.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  durationMs = 1350,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = value.match(/^([^\d.-]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
          setDisplayValue(`${prefix}${formatted}${suffix}`);
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            setDisplayValue(value);
          }
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
};
