'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { GrainOverlay } from '@/components/ui/GrainOverlay';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  { num: 1000, suffix: '+', label: 'Casos resueltos', sub: 'desde 2014' },
  { num: 11, suffix: '', label: 'Años defendiendo', sub: 'la justicia en Atacama' },
  { num: 5, suffix: '', label: 'Áreas del derecho', sub: 'laboral, penal, tributario, civil, familiar' },
  { num: 12, suffix: '', label: 'Abogados', sub: 'y profesionales asociados' },
];

export function CredentialsSticky() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const phraseRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    const phrase = phraseRef.current;
    const counter = counterRef.current;
    const metricsEl = metricsRef.current;
    const closing = closingRef.current;
    if (!container || !stage || !phrase || !counter || !metricsEl || !closing) return;

    const ctx = gsap.context(() => {
      // Initial states
      const phraseWords = phrase.querySelectorAll('.reveal-inner');
      const metricItems = metricsEl.querySelectorAll('.metric-item');
      const closingItems = closing.querySelectorAll('.closing-item');

      gsap.set(phraseWords, { yPercent: 110 });
      gsap.set(counter, { opacity: 0, scale: 0.85 });
      gsap.set(metricItems, { opacity: 0, y: 40 });
      gsap.set(closingItems, { opacity: 0, y: 30 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=90%',
          scrub: 0.3,
          pin: stage,
          anticipatePin: 1,
        },
      });

      // Act I — phrase rises
      tl.to(phraseWords, { yPercent: 0, stagger: 0.04, ease: 'expo.out', duration: 1 }, 0);

      // Act II — counter materializes & animates
      tl.to(counter, { opacity: 1, scale: 1, duration: 0.6 }, 0.8);
      const counterState = { val: 0 };
      tl.to(
        counterState,
        {
          val: 1000,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            counter.textContent = Math.round(counterState.val).toLocaleString('es-CL');
          },
        },
        1
      );

      // Act III — metrics enter
      tl.to(metricItems, { opacity: 1, y: 0, stagger: 0.18, duration: 0.6, ease: 'power3.out' }, 2.3);

      // Act IV — closing line
      tl.to(closingItems, { opacity: 1, y: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out' }, 3.4);
    }, container);

    return () => ctx.revert();
  }, []);

  const heroLine = ['Más', 'de', 'mil', 'casos.', 'Mil', 'historias', 'defendidas.'];

  return (
    <section ref={containerRef} className="relative bg-ink text-ivory" aria-label="Credenciales">
      <div ref={stageRef} className="relative h-screen flex flex-col overflow-hidden">
        <GrainOverlay variant="dark" />

        {/* Header */}
        <div className="relative z-10 container-main pt-10 md:pt-14 flex items-baseline justify-between">
          <div className="eyebrow eyebrow-gold">III · Credenciales</div>
          <div className="hidden md:block font-mono text-[10px] tracking-[0.28em] uppercase text-ivory/40">
            Defensa &amp; Justicia · est. 2014
          </div>
        </div>

        {/* Stage */}
        <div className="relative z-10 flex-1 container-main flex flex-col justify-center py-12">
          {/* Phrase */}
          <div
            ref={phraseRef}
            className="font-display text-[clamp(2.5rem,7vw,7rem)] leading-[0.95] tracking-[-0.025em] font-light max-w-6xl"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 60' }}
          >
            {heroLine.map((w, i) => (
              <span key={i} className="reveal-mask">
                <span className="reveal-inner">
                  {i === 2 || i === 3 ? (
                    <span className="italic text-gold" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}>
                      {w}
                    </span>
                  ) : (
                    <span>{w}</span>
                  )}
                  {i < heroLine.length - 1 ? ' ' : ''}
                </span>
              </span>
            ))}
          </div>

          {/* Counter — colossal */}
          <div className="mt-14 md:mt-20 flex items-end gap-6 md:gap-10">
            <div className="flex items-baseline">
              <span
                ref={counterRef}
                className="font-display text-gold leading-none font-light tabular-nums"
                style={{
                  fontSize: 'clamp(7rem, 18vw, 18rem)',
                  fontVariationSettings: '"opsz" 144, "SOFT" 30',
                }}
              >
                0
              </span>
              <span
                className="font-display text-gold leading-none font-light"
                style={{
                  fontSize: 'clamp(4rem, 10vw, 10rem)',
                  fontVariationSettings: '"opsz" 144, "SOFT" 100',
                }}
              >
                +
              </span>
            </div>
            <div className="pb-6 md:pb-10 max-w-xs">
              <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-ivory/50 mb-2">
                Casos resueltos
              </p>
              <p className="font-display italic text-ivory/80 text-lg md:text-xl leading-snug font-light">
                en derecho laboral, penal, tributario, civil y familiar.
              </p>
            </div>
          </div>

          {/* Metrics row */}
          <div
            ref={metricsRef}
            className="mt-12 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 border-t border-ivory/15 pt-10"
          >
            {metrics.map((m, i) => (
              <div key={m.label} className="metric-item">
                <div className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold/80 mb-3">
                  ·{String(i + 1).padStart(2, '0')}
                </div>
                <div
                  className="font-display font-light leading-none mb-3"
                  style={{
                    fontSize: 'clamp(2.5rem, 4.5vw, 4rem)',
                    fontVariationSettings: '"opsz" 144, "SOFT" 50',
                  }}
                >
                  {m.num.toLocaleString('es-CL')}
                  <span className="text-gold">{m.suffix}</span>
                </div>
                <div className="font-display text-ivory text-base md:text-lg font-light">{m.label}</div>
                <div className="font-sans text-ivory/55 text-xs md:text-sm mt-1">{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Closing */}
          <div ref={closingRef} className="mt-12 md:mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <p className="closing-item font-display italic text-ivory/70 text-lg md:text-2xl max-w-2xl font-light leading-snug">
              Cada número aquí representa una persona que confió en nosotros para defender algo
              irrenunciable: su trabajo, su libertad, su patrimonio o su familia.
            </p>
            <a href="#contacto" className="closing-item btn-editorial on-dark whitespace-nowrap" data-cursor="magnetic">
              <span>Hablemos de su caso</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
