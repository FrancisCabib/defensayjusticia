'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface SectionDividerProps {
  /** Vertical padding around the glyph. Default 'py-6'. */
  className?: string;
  /** Glyph variant. 'diamond' is the default. */
  variant?: 'diamond' | 'line' | 'curve';
  /** Width of the side lines in pixels. */
  lineWidth?: number;
  /** Color override (CSS color or var). Default gold-500. */
  color?: string;
  /** Background — useful if the divider sits on a dark section. */
  dark?: boolean;
}

/**
 * Ornamental SVG divider used between sections. Lines draw out from
 * the center glyph as soon as it enters view. Marca de identidad
 * sutil — añade pulso editorial sin pesar visualmente.
 */
export function SectionDivider({
  className,
  variant = 'diamond',
  lineWidth = 80,
  color,
  dark = false,
}: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduced = useReducedMotion();

  const accent = color ?? (dark ? 'var(--color-gold-300)' : 'var(--color-gold-500)');

  return (
    <div
      ref={ref}
      aria-hidden
      className={`flex items-center justify-center gap-4 py-6 md:py-8 ${className ?? ''}`}
    >
      <motion.span
        initial={{ scaleX: reduced ? 1 : 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
        style={{
          originX: 1,
          width: lineWidth,
          height: 1,
          backgroundColor: accent,
          opacity: 0.55,
        }}
      />

      <motion.svg
        width={variant === 'curve' ? 36 : 14}
        height={variant === 'curve' ? 14 : 14}
        viewBox="0 0 14 14"
        fill="none"
        initial={{ scale: reduced ? 1 : 0, rotate: reduced ? 0 : -90, opacity: 0 }}
        animate={{
          scale: inView ? 1 : 0,
          rotate: inView ? 0 : -90,
          opacity: inView ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 220,
          damping: 16,
          delay: 0.4,
        }}
      >
        {variant === 'diamond' && (
          <path
            d="M7 1 L13 7 L7 13 L1 7 Z"
            stroke={accent}
            strokeWidth={1.2}
            fill={accent}
            fillOpacity={0.18}
            strokeLinejoin="round"
          />
        )}
        {variant === 'line' && (
          <circle cx={7} cy={7} r={3} fill={accent} fillOpacity={0.9} />
        )}
        {variant === 'curve' && (
          <path
            d="M1 7 Q 7 1, 13 7 Q 19 13, 25 7 Q 31 1, 35 7"
            stroke={accent}
            strokeWidth={1.2}
            fill="none"
            strokeLinecap="round"
          />
        )}
      </motion.svg>

      <motion.span
        initial={{ scaleX: reduced ? 1 : 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
        style={{
          originX: 0,
          width: lineWidth,
          height: 1,
          backgroundColor: accent,
          opacity: 0.55,
        }}
      />
    </div>
  );
}
