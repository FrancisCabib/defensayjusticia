'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface AnimatedUnderlineProps {
  children: ReactNode;
  className?: string;
  /** Color (CSS var or hex). Default --color-gold-500. */
  color?: string;
  /** Delay before drawing. */
  delay?: number;
}

/**
 * Inline-block wrapper that draws a hand-drawn-looking SVG underline
 * across the content the first time it enters view.
 */
export function AnimatedUnderline({
  children,
  className,
  color = 'var(--color-gold-500)',
  delay = 0.3,
}: AnimatedUnderlineProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduced = useReducedMotion();

  return (
    <span ref={ref} className={`relative inline-block ${className ?? ''}`}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 300 12"
        preserveAspectRatio="none"
        className="absolute left-0 right-0 -bottom-1 w-full h-2 pointer-events-none"
      >
        <motion.path
          d="M2 8 Q 75 2, 150 6 T 298 5"
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
          initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
          animate={
            inView
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{ duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </span>
  );
}
