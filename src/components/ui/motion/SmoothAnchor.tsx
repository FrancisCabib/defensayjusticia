'use client';

import { useEffect } from 'react';

const EASE = (t: number) => 1 - Math.pow(1 - t, 4); // easeOutQuart

/**
 * Global delegated click handler that intercepts in-page anchor links
 * (`<a href="#id">`) and replaces native scroll with a custom rAF
 * animation. Account for fixed header height via the data-offset attribute,
 * defaulting to 80px (matches our `h-16 md:h-20` header).
 *
 * Pure side-effect component — renders nothing. Drop once in `layout.tsx`.
 */
export function SmoothAnchor({ headerOffset = 80 }: { headerOffset?: number }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scrollTo = (targetY: number, duration = 700) => {
      if (reduced) {
        window.scrollTo(0, targetY);
        return;
      }
      const startY = window.scrollY;
      const distance = targetY - startY;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = EASE(progress);
        window.scrollTo(0, startY + distance * eased);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const link = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      // Don't hijack hash that isn't an actual selector (e.g. "#")
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      const rect = target.getBoundingClientRect();
      const y = rect.top + window.scrollY - headerOffset;
      scrollTo(y);
      // Update the URL hash without jumping
      history.pushState(null, '', href);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [headerOffset]);

  return null;
}
