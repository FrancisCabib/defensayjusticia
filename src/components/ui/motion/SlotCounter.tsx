'use client';

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface SlotCounterProps {
  /** Raw display string like "+1.000", "20+", "5". The digits are
   * extracted and animated as spinning reels; non-digit chars stay still. */
  value: string;
  /** Total animation duration in seconds. Default 1.8. */
  duration?: number;
  /** Stagger between digit reels in seconds. */
  stagger?: number;
  className?: string;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

interface ReelProps {
  digit: number;
  delay: number;
  duration: number;
  start: boolean;
}

/**
 * Single spinning digit reel. The wrapper is 1em tall with overflow
 * hidden; the inner stack contains 3 copies of 0-9 (30em tall total)
 * so it can spin past two full rounds before landing on the target.
 *
 * `y` is stored as a unit-less number representing em, then formatted
 * to "Xem" via useTransform — framer's `y` shorthand defaults to px,
 * so the formatter is what makes the reel move by full digit heights
 * instead of single pixels.
 */
function Reel({ digit, delay, duration, start }: ReelProps) {
  const reduced = useReducedMotion();
  const yEm = useMotionValue(0);
  const y = useTransform(yEm, (v) => `${v}em`);

  useEffect(() => {
    if (!start) return;
    if (reduced) {
      yEm.set(-digit);
      return;
    }
    // Spin past 2 full rounds (20 digits) then land on the target.
    const target = -(20 + digit);
    const controls = animate(yEm, target, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [start, digit, delay, duration, yEm, reduced]);

  return (
    <span
      className="inline-block overflow-hidden align-baseline"
      style={{ height: '1em', lineHeight: 1 }}
      aria-hidden
    >
      <motion.span style={{ y, display: 'block', willChange: 'transform' }}>
        {[0, 1, 2].map((set) =>
          DIGITS.map((d) => (
            <span
              key={`${set}-${d}`}
              className="block"
              style={{ height: '1em', lineHeight: 1 }}
            >
              {d}
            </span>
          ))
        )}
      </motion.span>
    </span>
  );
}

/**
 * Slot-machine style number ticker. Each digit spins independently past
 * 2 full rounds before landing on its target. Non-digit characters
 * (`+`, `.`, `,`) render statically alongside the reels.
 *
 * Preserves the SR-readable final value via `aria-label`; the spinning
 * reels themselves are `aria-hidden`.
 */
export function SlotCounter({
  value,
  duration = 1.8,
  stagger = 0.08,
  className,
}: SlotCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (inView) setStart(true);
  }, [inView]);

  const chars = value.split('');
  const digitCount = chars.filter((c) => /\d/.test(c)).length;
  let digitIdx = 0;

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline ${className ?? ''}`}
      aria-label={value}
    >
      {chars.map((c, i) => {
        if (/\d/.test(c)) {
          const myIdx = digitIdx++;
          return (
            <Reel
              key={`${i}-${c}`}
              digit={parseInt(c, 10)}
              delay={myIdx * stagger}
              duration={duration + (digitCount - myIdx - 1) * 0.05}
              start={start}
            />
          );
        }
        return (
          <span key={`${i}-${c}`} aria-hidden>
            {c}
          </span>
        );
      })}
    </span>
  );
}
