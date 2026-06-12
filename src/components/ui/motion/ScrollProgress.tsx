'use client';

import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

/**
 * Slim gold progress bar fixed to the top of the viewport.
 * Springs as you scroll so it never feels mechanical.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });
  const reduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left pointer-events-none"
      style={{
        scaleX: reduced ? scrollYProgress : scaleX,
        background:
          'linear-gradient(90deg, var(--color-gold-300), var(--color-gold-500) 60%, var(--color-gold-600))',
        boxShadow: '0 0 12px rgba(201, 161, 74, 0.45)',
      }}
    />
  );
}
