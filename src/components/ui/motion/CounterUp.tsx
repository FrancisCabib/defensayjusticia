'use client';

import {
  animate,
  useInView,
  useMotionValue,
  useTransform,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { useEffect, useRef } from 'react';

interface CounterUpProps {
  /** Raw string like "+1.000", "20+", "5". The numeric chunk is extracted and animated. */
  value: string;
  /** Duration in seconds. Default 2.2. */
  duration?: number;
  className?: string;
}

/**
 * Animates the numeric portion of `value` from 0 → target on first view.
 * Preserves prefix (`+`, `~`) and suffix (`+`, `k`, etc.) and reuses the
 * thousands separator from the original string when present.
 */
export function CounterUp({ value, duration = 2.2, className }: CounterUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduced = useReducedMotion();

  const match = value.match(/([^\d]*)([\d.,]+)([^\d]*)/);
  const prefix = match?.[1] ?? '';
  const numericRaw = match?.[2] ?? '0';
  const suffix = match?.[3] ?? '';
  const hasDot = numericRaw.includes('.');
  const target = parseFloat(numericRaw.replace(/\./g, '').replace(',', '.'));

  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => {
    const n = Math.round(v);
    const formatted = hasDot ? n.toLocaleString('es-CL') : n.toString();
    return `${prefix}${formatted}${suffix}`;
  });

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      count.set(target);
      return;
    }
    const controls = animate(count, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, target, duration, count, reduced]);

  return (
    <motion.span ref={ref} className={className}>
      {rounded}
    </motion.span>
  );
}
