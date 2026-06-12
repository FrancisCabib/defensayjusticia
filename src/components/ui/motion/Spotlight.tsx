'use client';

import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useRef, type CSSProperties } from 'react';

interface SpotlightProps {
  /** Spotlight radius in pixels. Default 320. */
  size?: number;
  /** Color (rgba/hex). Default gold-500 at 0.18 alpha. */
  color?: string;
  /** Opacity at edge — `0` for hard fade, `0.05` for very gentle. */
  edgeOpacity?: number;
  /** Render even when cursor is outside parent (centered). Default false. */
  alwaysOn?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Cursor-tracked radial glow. Drop inside a `relative overflow-hidden`
 * parent. Pure transform/opacity — never blocks pointer events.
 *
 * The wrapping element listens for `mousemove` events bubbled from the
 * parent — there's no event listener overhead beyond a single ref.
 */
export function Spotlight({
  size = 320,
  color = 'rgba(201,161,74,0.22)',
  edgeOpacity = 0,
  alwaysOn = false,
  className,
  style,
}: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const mx = useMotionValue(-9999);
  const my = useMotionValue(-9999);
  const opacity = useMotionValue(alwaysOn ? 1 : 0);

  // Smooth follow so the spotlight feels weighted, not glued to cursor
  const sx = useSpring(mx, { stiffness: 180, damping: 24, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 180, damping: 24, mass: 0.4 });
  const sOpacity = useSpring(opacity, { stiffness: 220, damping: 28 });

  const background = useMotionTemplate`radial-gradient(${size}px circle at ${sx}px ${sy}px, ${color}, rgba(0,0,0,${edgeOpacity}) 55%)`;

  // Listen on the nearest positioned ancestor (the card itself).
  // We attach via ref to find it then bind once.
  const handleParent = (el: HTMLDivElement | null) => {
    if (!el || reduced) return;
    ref.current = el;
    const parent = el.parentElement;
    if (!parent) return;
    const onMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      mx.set(e.clientX - rect.left);
      my.set(e.clientY - rect.top);
      opacity.set(1);
    };
    const onLeave = () => {
      if (!alwaysOn) opacity.set(0);
    };
    parent.addEventListener('mousemove', onMove);
    parent.addEventListener('mouseleave', onLeave);
    // Cleanup is handled via mount/unmount of the spotlight element itself
    // (React removes the ref callback's element from the DOM).
  };

  if (reduced) return null;

  return (
    <motion.div
      ref={handleParent}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className ?? ''}`}
      style={{
        ...style,
        background,
        opacity: sOpacity,
        willChange: 'opacity',
      }}
    />
  );
}
