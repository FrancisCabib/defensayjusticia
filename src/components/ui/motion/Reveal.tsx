'use client';

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from 'framer-motion';
import { type ReactNode } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  /** Direction the element travels from. Default 'up'. */
  from?: Direction;
  /** Travel distance in pixels. Default 28. */
  distance?: number;
  /** Delay in seconds. */
  delay?: number;
  /** Duration in seconds. Default 0.7. */
  duration?: number;
  /** Animate every time it enters viewport. Default false (run once). */
  repeat?: boolean;
  /** Viewport margin (rootMargin). Default '-10% 0px'. */
  margin?: string;
  /** Use a span instead of a div. */
  as?: 'div' | 'span' | 'li' | 'article' | 'section' | 'aside';
}

const offset = (dir: Direction, d: number) => {
  switch (dir) {
    case 'up':
      return { y: d };
    case 'down':
      return { y: -d };
    case 'left':
      return { x: d };
    case 'right':
      return { x: -d };
    default:
      return {};
  }
};

export function Reveal({
  children,
  from = 'up',
  distance = 28,
  delay = 0,
  duration = 0.7,
  repeat = false,
  margin = '-10% 0px',
  as = 'div',
  ...rest
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  if (reduced) {
    return <MotionTag {...rest}>{children}</MotionTag>;
  }

  const hidden = { opacity: 0, ...offset(from, distance) };
  const visible = { opacity: 1, x: 0, y: 0 };

  return (
    <MotionTag
      initial={hidden}
      whileInView={visible}
      viewport={{ once: !repeat, margin }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

interface RevealStaggerProps {
  children: ReactNode;
  /** Stagger between children in seconds. */
  stagger?: number;
  /** Delay of the parent before kids start. */
  delay?: number;
  /** Direction kids travel from. */
  from?: Direction;
  /** Travel distance. */
  distance?: number;
  margin?: string;
  className?: string;
  as?: 'div' | 'ul' | 'ol' | 'section';
}

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

const itemVariants = (from: Direction, d: number): Variants => ({
  hidden: { opacity: 0, ...offset(from, d) },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
});

export function RevealStagger({
  children,
  stagger = 0.08,
  delay = 0,
  from = 'up',
  distance = 24,
  margin = '-10% 0px',
  className,
  as = 'div',
}: RevealStaggerProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  if (reduced) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  return (
    <MotionTag
      className={className}
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  from?: Direction;
  distance?: number;
  as?: 'div' | 'li' | 'article' | 'span';
}

export function StaggerItem({
  children,
  className,
  from = 'up',
  distance = 24,
  as = 'div',
}: StaggerItemProps) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag className={className} variants={itemVariants(from, distance)}>
      {children}
    </MotionTag>
  );
}
