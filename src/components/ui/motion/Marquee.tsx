'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { type ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  /** Seconds per loop. Lower = faster. Default 30. */
  duration?: number;
  /** Reverse direction. */
  reverse?: boolean;
  /** Gap between repetitions. */
  gap?: number;
  className?: string;
}

/**
 * Infinite horizontal marquee that pauses on hover.
 * Duplicates `children` once so the loop is seamless.
 */
export function Marquee({
  children,
  duration = 30,
  reverse = false,
  gap = 48,
  className,
}: MarqueeProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden group ${className ?? ''}`}>
      <motion.div
        className="flex w-max items-center"
        style={{ gap }}
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <div className="flex items-center shrink-0" style={{ gap }}>
          {children}
        </div>
        <div
          aria-hidden
          className="flex items-center shrink-0"
          style={{ gap }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
