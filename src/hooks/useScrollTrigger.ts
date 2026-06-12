'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollTrigger(selector: string, animation: (element: HTMLElement) => void) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);

    elements.forEach((element) => {
      animation(element as HTMLElement);
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [selector, animation]);
}

export function useParallax(selector: string, speed: number = 0.5) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);

    elements.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
          markers: false,
        },
        y: window.innerHeight * speed,
        duration: 1,
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [selector, speed]);
}

export function useCountUp(selector: string, duration: number = 2) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);

    elements.forEach((element) => {
      const finalValue = parseInt(element.textContent || '0');
      if (isNaN(finalValue)) return;

      const counter = { value: 0 };

      gsap.to(counter, {
        scrollTrigger: {
          trigger: element,
          start: 'top center+=100',
          once: true,
        },
        value: finalValue,
        duration,
        onUpdate: () => {
          element.textContent = Math.floor(counter.value) + '+';
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [selector, duration]);
}
