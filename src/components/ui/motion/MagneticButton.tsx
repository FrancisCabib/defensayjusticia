'use client';

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { useRef, type ReactNode, type CSSProperties } from 'react';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Magnetic pull strength 0..1. Default 0.35. */
  strength?: number;
  /** Spring stiffness. */
  stiffness?: number;
  /** Spring damping. */
  damping?: number;
  /** Underlying tag — keep span if wrapping a button. */
  as?: 'div' | 'span';
}

/**
 * Wraps an element and pulls it toward the cursor when hovered, then springs
 * back on leave. Pure transform — no layout shift. Disabled on reduced-motion.
 */
export function Magnetic({
  children,
  className,
  style,
  strength = 0.35,
  stiffness = 220,
  damping = 18,
  as = 'span',
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness, damping, mass: 0.5 });
  const sy = useSpring(y, { stiffness, damping, mass: 0.5 });

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = as === 'span' ? motion.span : motion.div;

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      style={{ ...style, x: sx, y: sy, display: 'inline-block' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </MotionTag>
  );
}
