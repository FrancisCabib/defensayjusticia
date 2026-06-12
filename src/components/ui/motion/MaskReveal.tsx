'use client';

import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'center';

interface MaskRevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  /** Direction the mask uncovers from. Default 'up' (curtain rises). */
  from?: Direction;
  /** Animation duration in seconds. Default 1.1. */
  duration?: number;
  /** Delay in seconds. */
  delay?: number;
  /** Viewport margin for the trigger. */
  margin?: string;
  /** Round corner radius to inherit from parent — pass `inherit` to match. */
  rounded?: string;
}

const initialClip = (from: Direction): string => {
  switch (from) {
    case 'up':
      return 'inset(0 0 100% 0)';
    case 'down':
      return 'inset(100% 0 0 0)';
    case 'left':
      return 'inset(0 100% 0 0)';
    case 'right':
      return 'inset(0 0 0 100%)';
    case 'center':
      return 'inset(50% 50% 50% 50%)';
  }
};

/**
 * Reveals its children with a clip-path curtain that uncovers in the
 * given direction. Perfect for images — the content is rendered with
 * its final dimensions from the start, so there's no layout shift, and
 * the reveal feels editorial rather than "fading in."
 */
export function MaskReveal({
  children,
  from = 'up',
  duration = 1.1,
  delay = 0,
  margin = '-12% 0px',
  rounded,
  className,
  style,
  ...rest
}: MaskRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <motion.div className={className} style={style}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={{
        ...style,
        clipPath: initialClip(from),
        borderRadius: rounded,
        willChange: 'clip-path',
      }}
      whileInView={{ clipPath: 'inset(0 0 0 0)' }}
      viewport={{ once: true, margin }}
      transition={{ duration, delay, ease: [0.76, 0, 0.24, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
