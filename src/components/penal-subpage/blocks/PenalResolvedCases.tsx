'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Award, Stamp } from 'lucide-react';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import { AccentHeading } from '@/components/penal-subpage/AccentHeading';
import type { PenalSubpageConfig } from '@/lib/areas/penal/subpages/types';

interface Props {
  config: PenalSubpageConfig;
}

/**
 * Bloque 8 — Casos resueltos del subservicio (Hall of Fame específico).
 *
 * Aesthetic: tarjetas tipo expediente de archivo. Stamp circular "RESERVADO"
 * sutil en el corner como sello de carpeta, fecha en formato docket
 * (Mes·Año), resultado en peso visual mayor, disclaimer al pie.
 */
export function PenalResolvedCases({ config }: Props) {
  const reduced = useReducedMotion();
  const rc = config.resolvedCases;

  return (
    <section className="section-padding bg-cloud relative overflow-hidden">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-12 md:mb-14">
          <div className="lg:col-span-7">
            <Reveal from="up">
              <div className="eyebrow is-blue mb-4">Bloque 08 · Expedientes cerrados</div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <AccentHeading
                className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-slate-900"
                underline={false}
              >
                {rc.h2}
              </AccentHeading>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal from="up" delay={0.15}>
              <p className="text-base text-slate-600 leading-relaxed">
                {rc.intro}
              </p>
            </Reveal>
          </div>
        </div>

        <RevealStagger
          stagger={0.08}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {rc.cases.map((c, i) => (
            <StaggerItem
              as="article"
              key={`${c.date}-${i}`}
              from="up"
              distance={20}
            >
              <motion.div
                whileHover={reduced ? undefined : { y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white border border-slate-200 hover:border-accent-300 rounded-2xl p-6 h-full overflow-hidden group/case shadow-[0_8px_28px_-16px_rgba(15,23,42,0.08)]"
              >
                <BorderDraw radius={16} delay={0.3 + i * 0.06} duration={1.3} opacity={0.4} />

                {/* Docket micro-header */}
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <span className="inline-flex items-center px-2 py-0.5 bg-accent-50 text-accent-700 text-[10px] font-bold tabular-nums tracking-[0.18em] uppercase rounded-md border border-accent-100">
                    {c.date}
                  </span>
                  <Award
                    aria-hidden
                    className="w-4 h-4 text-accent-300/60 group-hover/case:text-accent-500 transition-colors"
                  />
                </div>

                {/* Type — case title */}
                <h3 className="text-base md:text-lg font-semibold text-slate-900 leading-snug mb-3 relative z-10 min-h-[3rem]">
                  {c.type}
                </h3>

                {/* Venue */}
                <p className="text-[11px] text-slate-500 mb-5 relative z-10 uppercase tracking-wider font-semibold">
                  {c.venue}
                </p>

                {/* Outcome — main visual weight */}
                <div className="pt-4 mt-auto border-t border-slate-100 relative z-10">
                  <div className="text-[10px] font-bold tracking-[0.22em] text-accent-700 uppercase mb-2">
                    Resultado
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-accent-600 font-bold text-base leading-tight">
                      →
                    </span>
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {c.outcome}
                    </p>
                  </div>
                </div>

                {/* "Reservado" stamp — subtle decorative circle */}
                {c.placeholder && (
                  <div
                    aria-hidden
                    className="absolute -bottom-3 -right-3 w-20 h-20 rounded-full border border-dashed border-slate-300 flex items-center justify-center rotate-[-12deg] opacity-60 pointer-events-none"
                  >
                    <Stamp className="w-3 h-3 text-slate-400" />
                  </div>
                )}

                {c.placeholder && (
                  <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.22em] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                    Ejemplo
                  </span>
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </RevealStagger>

        <Reveal from="up" delay={0.35}>
          <p className="mt-10 text-xs text-slate-500 max-w-2xl">
            * Datos modificados o anonimizados para proteger la confidencialidad
            de cada cliente. Las cifras y resultados son reales.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
