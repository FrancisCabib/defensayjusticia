'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  Children,
  isValidElement,
  useRef,
  type ReactNode,
} from 'react';

interface InertiaGridProps {
  children: ReactNode;
  className?: string;
  /** Max lift in pixels for the card directly under the cursor. */
  liftMax?: number;
  /** Radius of influence in pixels — cards within this distance respond. */
  influence?: number;
}

interface ItemProps {
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  influence: number;
  liftMax: number;
  reduced: boolean;
  children: ReactNode;
}

function InertiaItem({ cursorX, cursorY, influence, liftMax, reduced, children }: ItemProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Distance from cursor → lift amount [0..1]
  const lift = useTransform<number, number>(
    [cursorX, cursorY],
    (values) => {
      const [x, y] = values;
      if (!ref.current || x < 0 || y < 0) return 0;
      const rect = ref.current.getBoundingClientRect();
      const parent = ref.current.parentElement?.parentElement; // grid container
      if (!parent) return 0;
      const parentRect = parent.getBoundingClientRect();
      const cx = rect.left - parentRect.left + rect.width / 2;
      const cy = rect.top - parentRect.top + rect.height / 2;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > influence) return 0;
      return 1 - dist / influence;
    }
  );

  const sLift = useSpring(lift, { stiffness: 160, damping: 22, mass: 0.5 });
  const y = useTransform(sLift, (v: number) => -v * liftMax);

  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { y, willChange: 'transform' }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

/**
 * Wraps a CSS grid and gives each child a subtle inertia lift that
 * responds to the cursor's distance from the card center.
 * Cards farther away lift less; the closer one rises the most.
 *
 * Layout-neutral — applies only `transform: translateY` per child.
 * Falls back to a static render under `prefers-reduced-motion`.
 */
export function InertiaGrid({
  children,
  className,
  liftMax = 10,
  influence = 280,
}: InertiaGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const cursorX = useMotionValue(-9999);
  const cursorY = useMotionValue(-9999);

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };
  const onLeave = () => {
    cursorX.set(-9999);
    cursorY.set(-9999);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
    >
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        return (
          <InertiaItem
            cursorX={cursorX}
            cursorY={cursorY}
            influence={influence}
            liftMax={liftMax}
            reduced={!!reduced}
          >
            {child}
          </InertiaItem>
        );
      })}
    </div>
  );
}
