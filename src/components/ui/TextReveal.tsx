'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Mode = 'word' | 'line' | 'char';

interface TextRevealProps {
  children: string;
  mode?: Mode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span';
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  once?: boolean;
}

export function TextReveal({
  children,
  mode = 'word',
  className = '',
  as: Tag = 'span',
  delay = 0,
  stagger = 0.06,
  duration = 0.9,
  start = 'top 85%',
  once = true,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const inners = el.querySelectorAll<HTMLElement>('.reveal-inner');
    if (!inners.length) return;

    gsap.set(inners, { yPercent: 110 });

    const tween = gsap.to(inners, {
      yPercent: 0,
      duration,
      ease: 'expo.out',
      stagger,
      delay,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [children, delay, duration, stagger, start, once]);

  const tokens = (() => {
    if (mode === 'char') return [...children].map((c) => (c === ' ' ? ' ' : c));
    if (mode === 'line') return [children];
    return children.split(' ');
  })();

  return (
    <Tag ref={ref as any} className={className}>
      {tokens.map((tok, i) => (
        <span key={i} className="reveal-mask">
          <span className="reveal-inner">
            {tok}
            {mode === 'word' && i < tokens.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
