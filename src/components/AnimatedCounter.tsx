'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  delimiter?: string;
  className?: string;
  onComplete?: () => void;
}

export function AnimatedCounter({
  value,
  duration = 2,
  prefix = '',
  suffix = '',
  delimiter = ',',
  className = '',
  onComplete,
}: AnimatedCounterProps) {
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!countRef.current) return;

    const counter = { value: 0 };
    const target = countRef.current;

    gsap.to(counter, {
      value,
      duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: target,
        start: 'top center+=100',
        once: true,
        markers: false,
      },
      onUpdate: () => {
        const displayValue = Math.floor(counter.value);
        const formattedValue = displayValue.toLocaleString('en-US', {
          useGrouping: true,
          maximumFractionDigits: 0,
        });
        target.textContent = `${prefix}${formattedValue}${suffix}`;
      },
      onComplete,
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [value, duration, prefix, suffix, onComplete]);

  return (
    <div ref={countRef} className={className}>
      {prefix}0{suffix}
    </div>
  );
}

interface AnimatedCounterGroupProps {
  stats: Array<{
    value: number;
    label: string;
    prefix?: string;
    suffix?: string;
  }>;
  className?: string;
  itemClassName?: string;
  valueClassName?: string;
  labelClassName?: string;
  layout?: 'grid' | 'flex';
}

export function AnimatedCounterGroup({
  stats,
  className = '',
  itemClassName = '',
  valueClassName = '',
  labelClassName = '',
  layout = 'grid',
}: AnimatedCounterGroupProps) {
  const containerClass = layout === 'grid'
    ? 'grid grid-cols-3 gap-6'
    : 'flex flex-wrap justify-around gap-8';

  return (
    <div className={`${containerClass} ${className}`}>
      {stats.map((stat, idx) => (
        <div key={idx} className={itemClassName}>
          <AnimatedCounter
            value={stat.value}
            duration={2.5}
            prefix={stat.prefix}
            suffix={stat.suffix}
            className={valueClassName}
          />
          <p className={labelClassName}>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
