'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxOptions {
  speed?: number;
  axis?: 'y' | 'x';
  start?: string;
  end?: string;
}

export function useParallax<T extends HTMLElement = HTMLElement>({
  speed = 0.3,
  axis = 'y',
  start = 'top bottom',
  end = 'bottom top',
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const distance = 100 * speed;
    const prop = axis === 'y' ? 'yPercent' : 'xPercent';

    const tween = gsap.fromTo(
      el,
      { [prop]: -distance / 2 },
      {
        [prop]: distance / 2,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed, axis, start, end]);

  return ref;
}
