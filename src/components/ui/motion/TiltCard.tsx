'use client';

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef, type ReactNode, type CSSProperties } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Max rotation in degrees. Default 5. */
  max?: number;
  /** Add a soft sheen highlight that follows the cursor. Default true. */
  sheen?: boolean;
  as?: 'div' | 'article' | 'section';
}

/**
 * 3D tilt on cursor proximity, with optional sheen highlight.
 * Spring-damped so it never feels twitchy. Subtle by default (max 5°).
 */
export function TiltCard({
  children,
  className,
  style,
  max = 5,
  sheen = true,
  as = 'div',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const sx = useSpring(px, { stiffness: 200, damping: 22, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 200, damping: 22, mass: 0.4 });

  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);

  const sheenX = useTransform(sx, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(sy, [0, 1], ['0%', '100%']);

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={{
        ...style,
        rotateX: reduced ? 0 : rotateX,
        rotateY: reduced ? 0 : rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1200,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
      {sheen && !reduced && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: useTransform(
              [sheenX, sheenY] as never,
              ([x, y]: [string, string]) =>
                `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.35), transparent 55%)`
            ),
          }}
        />
      )}
    </MotionTag>
  );
}
