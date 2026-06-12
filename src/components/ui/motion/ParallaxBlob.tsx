'use client';

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from 'framer-motion';
import { useRef } from 'react';

interface ParallaxBlobProps {
  className?: string;
  /** Range in pixels the blob moves over the scroll of its parent. */
  range?: number;
  /** Whether to also scale subtly while scrolling. */
  scale?: boolean;
  style?: MotionStyle;
}

/**
 * Drop into a `relative overflow-hidden` parent to add a parallaxed,
 * decorative blob that moves slightly as the parent is scrolled past.
 * Pure transform — never affects layout.
 */
export function ParallaxBlob({
  className,
  range = 80,
  scale = true,
  style,
}: ParallaxBlobProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);
  const s = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 0.95]);

  return (
    <motion.span
      ref={ref}
      aria-hidden
      className={className}
      style={{
        ...(style ?? {}),
        y: reduced ? 0 : y,
        scale: reduced || !scale ? 1 : s,
      }}
    />
  );
}
