'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { type ReactNode, type CSSProperties } from 'react';

interface SplitProps {
  /** Plain text or pre-built segments. Strings are auto-split by word. */
  children: string | ReactNode[];
  className?: string;
  style?: CSSProperties;
  /** Stagger between words/chars in seconds. Default 0.04. */
  stagger?: number;
  /** Delay before animation starts. */
  delay?: number;
  /** Animation duration per item. Default 0.7. */
  duration?: number;
  /** Word or character mode. Default 'word'. */
  mode?: 'word' | 'char';
  /** Travel distance for the slide. Default 18px. */
  distance?: number;
  /** Trigger on mount instead of in-view. */
  immediate?: boolean;
}

const wrapper: Variants = {
  hidden: {},
  visible: (custom: { stagger: number; delay: number }) => ({
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay,
    },
  }),
};

const item = (distance: number, duration: number): Variants => ({
  hidden: { opacity: 0, y: distance, rotate: 2 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration, ease: [0.22, 1, 0.36, 1] },
  },
});

/**
 * Splits text into words (or chars) and reveals them in sequence.
 * Each segment uses inline-block so the whitespace between words is preserved
 * by the surrounding spaces in the DOM.
 */
export function SplitText({
  children,
  className,
  style,
  stagger = 0.04,
  delay = 0,
  duration = 0.7,
  mode = 'word',
  distance = 18,
  immediate = false,
}: SplitProps) {
  const reduced = useReducedMotion();

  const segments: ReactNode[] = (() => {
    if (typeof children !== 'string') return children;
    if (mode === 'char') return children.split('');
    return children.split(/(\s+)/);
  })();

  const triggerProps = immediate
    ? { initial: 'hidden' as const, animate: 'visible' as const }
    : {
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: { once: true, margin: '-10% 0px' },
      };

  if (reduced) {
    return (
      <span className={className} style={style}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      className={className}
      style={style}
      variants={wrapper}
      custom={{ stagger, delay }}
      {...triggerProps}
    >
      {segments.map((seg, i) => {
        if (typeof seg === 'string' && /^\s+$/.test(seg)) {
          return (
            <span key={i} aria-hidden style={{ whiteSpace: 'pre' }}>
              {seg}
            </span>
          );
        }
        return (
          <motion.span
            key={i}
            variants={item(distance, duration)}
            style={{ display: 'inline-block', willChange: 'transform' }}
          >
            {seg}
          </motion.span>
        );
      })}
    </motion.span>
  );
}
