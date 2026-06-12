'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface PulseRingProps {
  /** Number of concurrent rings. Default 2. */
  rings?: number;
  /** Base color. Default white. */
  color?: string;
  /** Duration of one cycle in seconds. */
  duration?: number;
  className?: string;
}

/**
 * Concentric expanding rings, perfect for play buttons or live indicators.
 * Absolutely positioned — drop inside a `relative` parent.
 */
export function PulseRing({
  rings = 2,
  color = 'rgba(255,255,255,0.55)',
  duration = 2.2,
  className,
}: PulseRingProps) {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 flex items-center justify-center ${className ?? ''}`}
    >
      {Array.from({ length: rings }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full"
          style={{ border: `1.5px solid ${color}` }}
          initial={{ scale: 0.85, opacity: 0.7 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{
            duration,
            delay: (i * duration) / rings,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </span>
  );
}
