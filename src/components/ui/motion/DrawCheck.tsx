'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface DrawCheckProps {
  className?: string;
  /** Stroke color. Default currentColor. */
  color?: string;
  /** Stroke width. */
  strokeWidth?: number;
  /** Animation delay in seconds. */
  delay?: number;
  /** Stroke duration. */
  duration?: number;
}

/**
 * SVG checkmark that draws itself on first view. Drop-in replacement
 * for a `<Check />` icon — same dimensions as a lucide w-4 h-4.
 */
export function DrawCheck({
  className,
  color = 'currentColor',
  strokeWidth = 2.4,
  delay = 0,
  duration = 0.55,
}: DrawCheckProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduced = useReducedMotion();

  return (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <motion.path
        d="M5 12.5 L10 17.5 L19 7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: reduced ? 1 : 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}
