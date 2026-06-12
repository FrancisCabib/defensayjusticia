'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Gavel } from 'lucide-react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { AccentHeading } from '@/components/penal-subpage/AccentHeading';
import type { PenalSubpageConfig } from '@/lib/areas/penal/subpages/types';

interface Props {
  config: PenalSubpageConfig;
}

/**
 * Bloque 4 — Plazos legales (tabla docket-style).
 *
 * Aesthetic: tabla judicial estricta con cifras tabulares dominantes,
 * rules dorados, primera columna como "stamp" del plazo. En mobile colapsa
 * a stack de filas-cards con la misma jerarquía visual.
 *
 * El plazo crítico (24 horas) se destaca en rojo para reforzar urgencia.
 */
export function LegalDeadlines({ config }: Props) {
  const reduced = useReducedMotion();
  const ld = config.legalDeadlines;

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="container-main">
        <motion.div
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          style={{ originX: 0 }}
          className="h-px bg-gradient-to-r from-accent-500 via-accent-500/50 to-transparent mb-16 md:mb-20"
        />
      </div>

      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-12 md:mb-16">
          <div className="lg:col-span-5">
            <Reveal from="up">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-accent-700 uppercase mb-4">
                <Clock className="w-3.5 h-3.5" />
                Bloque 04 · Reloj procesal
              </div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <AccentHeading
                className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.05] text-slate-900"
                underline={false}
              >
                {ld.h2}
              </AccentHeading>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Reveal from="up" delay={0.15}>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                {ld.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Desktop table */}
        <Reveal from="up" delay={0.1}>
          <div className="hidden md:block relative border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.12)]">
            {/* Table header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-900 text-white">
              <div className="col-span-2 text-[11px] font-bold tracking-[0.22em] uppercase">
                Plazo
              </div>
              <div className="col-span-3 text-[11px] font-bold tracking-[0.22em] uppercase">
                Desde cuándo
              </div>
              <div className="col-span-4 text-[11px] font-bold tracking-[0.22em] uppercase">
                Qué pasa
              </div>
              <div className="col-span-3 text-[11px] font-bold tracking-[0.22em] uppercase text-gold-300">
                Qué hacemos nosotros
              </div>
            </div>

            {/* Rows */}
            <ul className="divide-y divide-slate-200">
              {ld.rows.map((row, i) => {
                const isCritical = i === 0;
                return (
                  <motion.li
                    key={row.plazo}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{
                      duration: 0.55,
                      delay: 0.05 + i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="grid grid-cols-12 gap-4 px-6 py-6 hover:bg-cloud/60 transition-colors group/row"
                  >
                    <div className="col-span-2 flex flex-col">
                      <span
                        className={`font-display text-2xl lg:text-[1.75rem] font-semibold tracking-tight tabular-nums leading-none ${
                          isCritical ? 'text-red-700' : 'text-slate-900'
                        }`}
                      >
                        {row.plazo}
                      </span>
                      {isCritical && (
                        <span className="mt-2 inline-flex items-center w-fit px-2 py-0.5 bg-red-50 text-red-700 text-[9px] font-bold tracking-[0.22em] uppercase rounded-full border border-red-200">
                          Crítico
                        </span>
                      )}
                    </div>
                    <div className="col-span-3 text-sm text-slate-600 leading-relaxed">
                      {row.from}
                    </div>
                    <div className="col-span-4 text-sm text-slate-700 leading-relaxed">
                      {row.whatHappens}
                    </div>
                    <div className="col-span-3 flex items-start gap-2 text-sm font-medium text-slate-900 leading-relaxed">
                      <span className="text-accent-600 font-bold text-base leading-tight flex-none">
                        →
                      </span>
                      <span>{row.whatWeDo}</span>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        {/* Mobile stack */}
        <div className="md:hidden space-y-3">
          {ld.rows.map((row, i) => {
            const isCritical = i === 0;
            return (
              <motion.article
                key={row.plazo}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{
                  duration: 0.55,
                  delay: 0.05 + i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative bg-white border ${
                  isCritical ? 'border-red-200' : 'border-slate-200'
                } rounded-xl p-5 overflow-hidden`}
              >
                {isCritical && (
                  <span className="absolute top-0 left-5 right-5 h-[2px] bg-gradient-to-r from-red-500 via-red-600 to-red-700" />
                )}
                <div className="flex items-start justify-between mb-4">
                  <span
                    className={`font-display text-2xl font-semibold tracking-tight tabular-nums leading-none ${
                      isCritical ? 'text-red-700' : 'text-slate-900'
                    }`}
                  >
                    {row.plazo}
                  </span>
                  {isCritical && (
                    <span className="inline-flex items-center px-2 py-0.5 bg-red-50 text-red-700 text-[9px] font-bold tracking-[0.22em] uppercase rounded-full border border-red-200">
                      Crítico
                    </span>
                  )}
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.22em] text-slate-400 uppercase block mb-1">
                      Desde cuándo
                    </span>
                    <p className="text-slate-600 leading-relaxed">{row.from}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.22em] text-slate-400 uppercase block mb-1">
                      Qué pasa
                    </span>
                    <p className="text-slate-700 leading-relaxed">
                      {row.whatHappens}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-bold tracking-[0.22em] text-accent-700 uppercase block mb-1">
                      Qué hacemos nosotros
                    </span>
                    <p className="text-slate-900 font-medium leading-relaxed">
                      {row.whatWeDo}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Sentence table (solo specific-crime) */}
        {ld.sentenceTable && (
          <div className="mt-12 md:mt-16">
            <Reveal from="up">
              <div className="flex items-center gap-2 mb-6">
                <Gavel className="w-4 h-4 text-accent-700" />
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-900">
                  {ld.sentenceTable.h3}
                </h3>
              </div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-slate-100 text-slate-700 text-[11px] font-bold tracking-[0.22em] uppercase">
                  <div className="col-span-3">Figura penal</div>
                  <div className="col-span-3">Pena base</div>
                  <div className="col-span-3">Agravantes</div>
                  <div className="col-span-3">Atenuantes</div>
                </div>
                <ul className="divide-y divide-slate-200">
                  {ld.sentenceTable.rows.map((r) => (
                    <li
                      key={r.figure}
                      className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-4 text-sm"
                    >
                      <div className="md:col-span-3 font-semibold text-slate-900">
                        {r.figure}
                      </div>
                      <div className="md:col-span-3 text-slate-700 tabular-nums">
                        {r.baseSentence}
                      </div>
                      <div className="md:col-span-3 text-slate-600">
                        {r.aggravators}
                      </div>
                      <div className="md:col-span-3 text-slate-600">
                        {r.mitigators}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        )}

        {/* Footer micro */}
        <Reveal from="up" delay={0.2}>
          <p className="mt-8 text-xs text-slate-500 max-w-3xl">
            Plazos del Código Procesal Penal (Ley 19.696). Las cifras son
            referenciales; cada causa puede tener prórrogas o salidas alternativas
            que las modifican.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
