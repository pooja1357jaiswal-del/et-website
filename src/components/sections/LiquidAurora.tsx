import React, { useEffect, useRef } from 'react';

interface BlobConfig {
  baseX: number;
  baseY: number;
  rx: number;
  ry: number;
  tilt: number;
  points: number;
  speed: number;
  phase: number;
  driftX: number;
  driftY: number;
  spring: number;
  damping: number;
  cursorPull: number;
  opacity: number;
  colors: [string, string, string];
  glow: string;
}

interface BlobState {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const BLOB_CONFIGS: BlobConfig[] = [
  {
    baseX: 0.48,
    baseY: 0.52,
    rx: 0.34,
    ry: 0.21,
    tilt: -0.45,
    points: 12,
    speed: 0.72,
    phase: 0.2,
    driftX: 0.045,
    driftY: 0.035,
    spring: 0.035,
    damping: 0.86,
    cursorPull: 0.14,
    opacity: 0.62,
    colors: ['rgba(13, 148, 136, 0.75)', 'rgba(0, 143, 91, 0.68)', 'rgba(2, 132, 199, 0.55)'],
    glow: 'rgba(13, 148, 136, 0.24)',
  },
  {
    baseX: 0.54,
    baseY: 0.44,
    rx: 0.28,
    ry: 0.17,
    tilt: 0.52,
    points: 12,
    speed: 0.95,
    phase: 1.7,
    driftX: 0.055,
    driftY: 0.042,
    spring: 0.055,
    damping: 0.84,
    cursorPull: 0.24,
    opacity: 0.76,
    colors: ['rgba(57, 233, 155, 0.82)', 'rgba(16, 185, 129, 0.76)', 'rgba(45, 212, 191, 0.66)'],
    glow: 'rgba(57, 233, 155, 0.34)',
  },
  {
    baseX: 0.42,
    baseY: 0.42,
    rx: 0.24,
    ry: 0.14,
    tilt: -0.78,
    points: 10,
    speed: 1.15,
    phase: 3.1,
    driftX: 0.06,
    driftY: 0.05,
    spring: 0.072,
    damping: 0.82,
    cursorPull: -0.18,
    opacity: 0.7,
    colors: ['rgba(45, 212, 191, 0.82)', 'rgba(6, 182, 212, 0.72)', 'rgba(16, 185, 129, 0.6)'],
    glow: 'rgba(45, 212, 191, 0.3)',
  },
  {
    baseX: 0.58,
    baseY: 0.62,
    rx: 0.22,
    ry: 0.125,
    tilt: 0.28,
    points: 10,
    speed: 1.28,
    phase: 4.4,
    driftX: 0.05,
    driftY: 0.048,
    spring: 0.085,
    damping: 0.8,
    cursorPull: 0.32,
    opacity: 0.74,
    colors: ['rgba(69, 235, 156, 0.86)', 'rgba(56, 189, 248, 0.68)', 'rgba(20, 184, 166, 0.72)'],
    glow: 'rgba(69, 235, 156, 0.32)',
  },
  {
    baseX: 0.46,
    baseY: 0.66,
    rx: 0.16,
    ry: 0.095,
    tilt: -0.32,
    points: 10,
    speed: 1.42,
    phase: 5.5,
    driftX: 0.065,
    driftY: 0.045,
    spring: 0.1,
    damping: 0.78,
    cursorPull: 0.42,
    opacity: 0.68,
    colors: ['rgba(56, 189, 248, 0.74)', 'rgba(45, 212, 191, 0.78)', 'rgba(57, 233, 155, 0.7)'],
    glow: 'rgba(56, 189, 248, 0.26)',
  },
];

function drawOrganicBlob(
  ctx: CanvasRenderingContext2D,
  cfg: BlobConfig,
  state: BlobState,
  width: number,
  height: number,
  time: number,
  pointerX: number,
  pointerY: number,
  pointerActive: boolean,
) {
  const minDim = Math.min(width, height);
  const cx = state.x * width;
  const cy = state.y * height;
  const rx = cfg.rx * minDim;
  const ry = cfg.ry * minDim;

  const speedMag = Math.hypot(state.vx * width, state.vy * height);
  const stretch = Math.min(0.24, speedMag * 0.012);
  const moveAngle = speedMag > 0.2 ? Math.atan2(state.vy * height, state.vx * width) : cfg.tilt;
  const dynamicTilt = cfg.tilt + Math.sin(time * 0.55 + cfg.phase) * 0.14;

  const pointerDx = pointerX * width - cx;
  const pointerDy = pointerY * height - cy;
  const pointerDist = Math.hypot(pointerDx, pointerDy);
  const pointerInfluence = pointerActive ? Math.max(0, 1 - pointerDist / (minDim * 0.72)) : 0;
  const pointerAngle = Math.atan2(pointerDy, pointerDx);

  const pts: { x: number; y: number }[] = [];
  const count = cfg.points;

  for (let i = 0; i < count; i++) {
    const theta = (i / count) * Math.PI * 2;
    const wave1 = Math.sin(theta * 2 + time * cfg.speed + cfg.phase) * 0.13;
    const wave2 = Math.cos(theta * 3 - time * cfg.speed * 1.25 + cfg.phase * 1.3) * 0.08;
    const wave3 = Math.sin(theta * 4 + time * cfg.speed * 0.7 + cfg.phase * 0.7) * 0.04;

    const localScale = 1 + wave1 + wave2 + wave3;
    let lx = Math.cos(theta) * rx * localScale;
    let ly = Math.sin(theta) * ry * localScale;

    // Rotate by organic tilt
    const cosT = Math.cos(dynamicTilt);
    const sinT = Math.sin(dynamicTilt);
    let wx = lx * cosT - ly * sinT;
    let wy = lx * sinT + ly * cosT;

    // Velocity-based jelly squash and stretch
    if (stretch > 0.005) {
      const cosM = Math.cos(-moveAngle);
      const sinM = Math.sin(-moveAngle);
      const ax = wx * cosM - wy * sinM;
      const ay = wx * sinM + wy * cosM;
      const sx = ax * (1 + stretch);
      const sy = ay * (1 - stretch * 0.45);
      const cosR = Math.cos(moveAngle);
      const sinR = Math.sin(moveAngle);
      wx = sx * cosR - sy * sinR;
      wy = sx * sinR + sy * cosR;
    }

    // Organic cursor-facing surface bulge
    if (pointerInfluence > 0.01) {
      const worldAngle = Math.atan2(wy, wx);
      const angleDiff = Math.cos(worldAngle - pointerAngle);
      if (angleDiff > 0) {
        const bulge = 1 + angleDiff * angleDiff * pointerInfluence * 0.22;
        wx *= bulge;
        wy *= bulge;
      }
    }

    pts.push({ x: cx + wx, y: cy + wy });
  }

  ctx.save();
  ctx.globalAlpha = cfg.opacity;
  ctx.shadowColor = cfg.glow;
  ctx.shadowBlur = Math.max(18, minDim * 0.06);

  const gradAngle = dynamicTilt + 0.5;
  const gx = Math.cos(gradAngle) * rx;
  const gy = Math.sin(gradAngle) * rx;
  const gradient = ctx.createLinearGradient(cx - gx, cy - gy, cx + gx, cy + gy);
  gradient.addColorStop(0, cfg.colors[0]);
  gradient.addColorStop(0.55, cfg.colors[1]);
  gradient.addColorStop(1, cfg.colors[2]);

  ctx.beginPath();
  const firstMidX = (pts[count - 1].x + pts[0].x) / 2;
  const firstMidY = (pts[count - 1].y + pts[0].y) / 2;
  ctx.moveTo(firstMidX, firstMidY);

  for (let i = 0; i < count; i++) {
    const next = pts[(i + 1) % count];
    const midX = (pts[i].x + next.x) / 2;
    const midY = (pts[i].y + next.y) / 2;
    ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
  }
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // Translucent liquid-glass inner specular sheen
  ctx.shadowBlur = 0;
  ctx.clip();
  const sheenRadius = Math.max(rx, ry) * 0.95;
  const sheenX = cx - rx * 0.22 + (pointerActive ? (pointerX - 0.5) * 28 : 0);
  const sheenY = cy - ry * 0.28 + (pointerActive ? (pointerY - 0.5) * 24 : 0);
  const sheen = ctx.createRadialGradient(sheenX, sheenY, sheenRadius * 0.05, sheenX, sheenY, sheenRadius);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
  sheen.addColorStop(0.45, 'rgba(209, 250, 229, 0.14)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(cx - rx * 1.6, cy - rx * 1.6, rx * 3.2, rx * 3.2);

  // Crisp subtle liquid rim highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.lineWidth = 1.25;
  ctx.stroke();
  ctx.restore();
}

export const LiquidAurora: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || 440;
    let height = container.clientHeight || 440;
    let rafId = 0;
    let isVisible = true;
    let pointerActive = false;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let startTime = performance.now();

    const states: BlobState[] = BLOB_CONFIGS.map((cfg) => ({
      x: cfg.baseX,
      y: cfg.baseY,
      vx: 0,
      vy: 0,
    }));

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(260, rect.width || 440);
      height = Math.max(260, rect.height || 440);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();

    const renderFrame = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < BLOB_CONFIGS.length; i++) {
        const cfg = BLOB_CONFIGS[i];
        const st = states[i];

        const floatX = Math.sin(t * cfg.speed * 0.8 + cfg.phase) * cfg.driftX;
        const floatY = Math.cos(t * cfg.speed * 0.65 + cfg.phase * 1.4) * cfg.driftY;

        let targetX = cfg.baseX + floatX;
        let targetY = cfg.baseY + floatY;

        if (pointerActive) {
          targetX += (pointerX - 0.5) * cfg.cursorPull;
          targetY += (pointerY - 0.5) * cfg.cursorPull;
        }

        const ax = (targetX - st.x) * cfg.spring;
        const ay = (targetY - st.y) * cfg.spring;
        st.vx = (st.vx + ax) * cfg.damping;
        st.vy = (st.vy + ay) * cfg.damping;
        st.x += st.vx;
        st.y += st.vy;

        drawOrganicBlob(ctx, cfg, st, width, height, t, pointerX, pointerY, pointerActive);
      }

      if (!prefersReducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      pointerY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      pointerActive = true;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('pointercancel', handlePointerLeave);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        syncSize();
        if (prefersReducedMotion) {
          renderFrame(startTime);
        }
      });
      resizeObserver.observe(container);
    }

    let intersectionObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined' && !prefersReducedMotion) {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          const nextVisible = entry.isIntersecting;
          if (nextVisible && !isVisible) {
            isVisible = true;
            startTime = performance.now();
            rafId = window.requestAnimationFrame(renderFrame);
          } else if (!nextVisible && isVisible) {
            isVisible = false;
            window.cancelAnimationFrame(rafId);
          }
        },
        { threshold: 0.05 },
      );
      intersectionObserver.observe(container);
    }

    if (prefersReducedMotion) {
      renderFrame(startTime);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointercancel', handlePointerLeave);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="cw-about-liquid cw-about-ecosystem"
      aria-label="Interactive liquid emerald and turquoise organic shapes"
      role="img"
    >
      <canvas ref={canvasRef} className="cw-about-liquid-canvas" />
    </div>
  );
};
