'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, ShieldCheck, X, Check } from 'lucide-react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { AccentHeading } from '@/components/penal-subpage/AccentHeading';
import type { TributarioSubpageConfig } from '@/lib/areas/tributario/subpages/types';

interface Props {
  config: TributarioSubpageConfig;
}

/**
 * Bloque 3 — Consecuencias (comparativa antes/después).
 *
 * Reemplaza al "audience splitter" de las penales: el área tributaria no se
 * segmenta por imputado/víctima sino por el resultado de actuar con o sin
 * asesoría. Dos paneles contrastados — riesgo (claro, rojo) vs. solución
 * (oscuro, dorado) — para que el panel correcto "gane" visualmente.
 */
export function Consequences({ config }: Props) {
  const reduced = useReducedMotion();
  const c = config.consequences;

  return (
    <section className="section-padding bg-cloud relative overflow-hidden">
      {/* Subtle background grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container-main relative z-10">
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal from="up">
            <div className="eyebrow is-blue mb-4">{c.eyebrow}</div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <AccentHeading className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-slate-900">
              {c.h2}
            </AccentHeading>
          </Reveal>
          {c.intro && (
            <Reveal from="up" delay={0.18}>
              <p className="mt-5 text-slate-600 leading-relaxed text-base md:text-lg">
                {c.intro}
              </p>
            </Reveal>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6 items-stretch">
          {/* LEFT — sin asesoría (riesgo) */}
          <Reveal from="up" delay={0.05}>
            <article className="relative h-full bg-white border border-red-200 rounded-2xl p-7 md:p-8 overflow-hidden">
              <span
                aria-hidden
                className="absolute -top-px left-7 right-7 h-[2px] bg-gradient-to-r from-red-500 via-red-600 to-red-700"
              />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-none bg-red-50 border border-red-200">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.22em] text-red-500 uppercase">
                    Escenario de riesgo
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-slate-900 leading-tight">
                    {c.alone.title}
                  </h3>
                </div>
              </div>
              <ul className="space-y-3.5">
                {c.alone.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-none w-5 h-5 mt-0.5 rounded-full bg-red-50 border border-red-200 flex items-center justify-center">
                      <X className="w-3 h-3 text-red-600" strokeWidth={3} />
                    </span>
                    <span className="text-sm text-slate-600 leading-relaxed">
                      {p}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* RIGHT — con Defensa & Justicia (solución, oscuro/gold) */}
          <Reveal from="up" delay={0.14}>
            <article className="relative h-full bg-slate-900 text-white rounded-2xl p-7 md:p-8 overflow-hidden shadow-[0_30px_70px_-30px_rgba(15,23,42,0.5)]">
              <div
                aria-hidden
                className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-72 h-72 bg-gold-500/[0.12] rounded-full blur-3xl pointer-events-none"
              />
              <span
                aria-hidden
                className="absolute -top-px left-7 right-7 h-[2px] bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300"
              />
              <div className="relative z-10 flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-none bg-gold-500/15 border border-gold-500/30">
                  <ShieldCheck className="w-5 h-5 text-gold-300" />
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-[0.22em] text-gold-300 uppercase">
                    Con defensa especializada
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-white leading-tight">
                    {c.withUs.title}
                  </h3>
                </div>
              </div>
              <ul className="relative z-10 space-y-3.5">
                {c.withUs.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={reduced ? false : { opacity: 0, x: 8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-none w-5 h-5 mt-0.5 rounded-full bg-gold-500/15 border border-gold-500/40 flex items-center justify-center">
                      <Check className="w-3 h-3 text-gold-300" strokeWidth={3} />
                    </span>
                    <span className="text-sm text-white/80 leading-relaxed">
                      {p}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
