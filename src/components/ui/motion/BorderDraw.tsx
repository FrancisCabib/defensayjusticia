'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface BorderDrawProps {
  /** Border radius in pixels (must match the parent's rounded-X). */
  radius?: number;
  /** Stroke color. Default gold-500. */
  color?: string;
  /** Stroke width. */
  strokeWidth?: number;
  /** Animation duration. */
  duration?: number;
  /** Delay before draw starts. */
  delay?: number;
  /** Opacity of the drawn stroke. Default 1. */
  opacity?: number;
  className?: string;
}

/**
 * Absolutely-positioned SVG that draws a rounded rectangle border path
 * around its parent. Drop inside a `relative` parent. Uses
 * `non-scaling-stroke` so the line stays crisp regardless of card size.
 *
 * Pair `radius` with the parent's `rounded-*` Tailwind utility
 * (rounded-2xl = 16, rounded-xl = 12).
 */
export function BorderDraw({
  radius = 16,
  color = 'var(--color-gold-500)',
  strokeWidth = 1.5,
  duration = 1.4,
  delay = 0,
  opacity = 0.9,
  className,
}: BorderDrawProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduced = useReducedMotion();

  return (
    <svg
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 w-full h-full overflow-visible ${className ?? ''}`}
      preserveAspectRatio="none"
      style={{ opacity }}
    >
      <motion.rect
        x={strokeWidth / 2}
        y={strokeWidth / 2}
        width={`calc(100% - ${strokeWidth}px)`}
        height={`calc(100% - ${strokeWidth}px)`}
        rx={radius}
        ry={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduced ? 1 : 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}
