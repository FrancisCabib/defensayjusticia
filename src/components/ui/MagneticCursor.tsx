'use client';

import { useEffect, useRef } from 'react';

export function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isTouch) return;

    document.body.classList.add('cursor-active');

    const dot = dotRef.current!;
    const ring = ringRef.current!;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);

    const handleEnter = () => ring.classList.add('is-hover');
    const handleLeave = () => ring.classList.remove('is-hover');

    const attach = () => {
      const els = document.querySelectorAll<HTMLElement>('a, button, [data-cursor="magnetic"]');
      els.forEach((el) => {
        el.addEventListener('mouseenter', handleEnter);
        el.addEventListener('mouseleave', handleLeave);
      });
      return els;
    };
    let interactives = attach();

    // Re-scan periodically — new DOM nodes (scroll-triggered, dialogs, etc.)
    const rescanInterval = window.setInterval(() => {
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
      });
      interactives = attach();
    }, 2000);

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.clearInterval(rescanInterval);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
      });
      cancelAnimationFrame(raf);
      document.body.classList.remove('cursor-active');
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="magnetic-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="magnetic-cursor-dot" aria-hidden="true" />
    </>
  );
}
