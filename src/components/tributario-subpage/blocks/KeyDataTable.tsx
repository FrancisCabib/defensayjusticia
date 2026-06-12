'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Table2 } from 'lucide-react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { AccentHeading } from '@/components/penal-subpage/AccentHeading';
import type {
  TributarioSubpageConfig,
  KeyDataRow,
} from '@/lib/areas/tributario/subpages/types';

interface Props {
  config: TributarioSubpageConfig;
}

/**
 * Bloque 4 — Tabla de datos clave (el diferenciador anti-duplicado).
 *
 * Tabla flexible de 3-4 columnas dirigida por `config.keyData.head`. Cada
 * subpágina trae una tabla genuinamente distinta (plazos de prescripción,
 * flujo de fiscalización, RAV vs. reclamo, multas laborales…) — por eso
 * ninguna página se lee como plantilla de otra.
 *
 * Primera columna = "stamp" (cifra/etiqueta dominante). Última columna =
 * "qué hacemos" con acento dorado. Filas marcadas `critical` en rojo.
 */
export function KeyDataTable({ config }: Props) {
  const reduced = useReducedMotion();
  const kd = config.keyData;
  const cols = kd.head.length;
  const lastIdx = cols - 1;

  const gridTemplate =
    cols >= 4
      ? 'minmax(0,1.3fr) minmax(0,1.7fr) minmax(0,2.2fr) minmax(0,1.9fr)'
      : 'minmax(0,1.4fr) minmax(0,2.5fr) minmax(0,2fr)';

  const renderRow = (row: KeyDataRow, i: number) => (
    <motion.li
      key={row.cells[0] + i}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.55, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-4 px-6 py-6 hover:bg-cloud/60 transition-colors"
      style={{ gridTemplateColumns: gridTemplate }}
    >
      {row.cells.map((cell, ci) => {
        if (ci === 0) {
          return (
            <div key={ci} className="flex flex-col">
              <span
                className={`font-display text-xl lg:text-[1.55rem] font-semibold tracking-tight leading-tight ${
                  row.critical ? 'text-red-700' : 'text-slate-900'
                }`}
              >
                {cell}
              </span>
              {row.critical && (
                <span className="mt-2 inline-flex items-center w-fit px-2 py-0.5 bg-red-50 text-red-700 text-[9px] font-bold tracking-[0.22em] uppercase rounded-full border border-red-200">
                  Crítico
                </span>
              )}
            </div>
          );
        }
        if (ci === lastIdx) {
          return (
            <div
              key={ci}
              className="flex items-start gap-2 text-sm font-medium text-slate-900 leading-relaxed"
            >
              <span className="text-accent-600 font-bold text-base leading-tight flex-none">
                →
              </span>
              <span>{cell}</span>
            </div>
          );
        }
        return (
          <div key={ci} className="text-sm text-slate-600 leading-relaxed">
            {cell}
          </div>
        );
      })}
    </motion.li>
  );

  return (
    <section className="section-padding bg-white relative overflow-hidden">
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
                <Table2 className="w-3.5 h-3.5" />
                {kd.eyebrow}
              </div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <AccentHeading
                className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.05] text-slate-900"
                underline={false}
              >
                {kd.h2}
              </AccentHeading>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Reveal from="up" delay={0.15}>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                {kd.intro}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Desktop table */}
        <Reveal from="up" delay={0.1}>
          <div className="hidden md:block relative border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.12)]">
            <div
              className="grid gap-4 px-6 py-4 bg-slate-900 text-white"
              style={{ gridTemplateColumns: gridTemplate }}
            >
              {kd.head.map((h, i) => (
                <div
                  key={h}
                  className={`text-[11px] font-bold tracking-[0.22em] uppercase ${
                    i === lastIdx ? 'text-gold-300' : ''
                  }`}
                >
                  {h}
                </div>
              ))}
            </div>
            <ul className="divide-y divide-slate-200">
              {kd.rows.map(renderRow)}
            </ul>
          </div>
        </Reveal>

        {/* Mobile stack */}
        <div className="md:hidden space-y-3">
          {kd.rows.map((row, i) => (
            <motion.article
              key={row.cells[0] + i}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.55, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`relative bg-white border ${
                row.critical ? 'border-red-200' : 'border-slate-200'
              } rounded-xl p-5 overflow-hidden`}
            >
              {row.critical && (
                <span className="absolute top-0 left-5 right-5 h-[2px] bg-gradient-to-r from-red-500 via-red-600 to-red-700" />
              )}
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`font-display text-xl font-semibold tracking-tight leading-tight ${
                    row.critical ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {row.cells[0]}
                </span>
                {row.critical && (
                  <span className="inline-flex items-center px-2 py-0.5 bg-red-50 text-red-700 text-[9px] font-bold tracking-[0.22em] uppercase rounded-full border border-red-200">
                    Crítico
                  </span>
                )}
              </div>
              <div className="space-y-3 text-sm">
                {row.cells.slice(1).map((cell, ci) => {
                  const headIdx = ci + 1;
                  const isLast = headIdx === lastIdx;
                  return (
                    <div
                      key={ci}
                      className={isLast ? 'pt-3 border-t border-slate-100' : ''}
                    >
                      <span
                        className={`text-[10px] font-bold tracking-[0.22em] uppercase block mb-1 ${
                          isLast ? 'text-accent-700' : 'text-slate-400'
                        }`}
                      >
                        {kd.head[headIdx]}
                      </span>
                      <p
                        className={`leading-relaxed ${
                          isLast
                            ? 'text-slate-900 font-medium'
                            : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>

        {kd.note && (
          <Reveal from="up" delay={0.2}>
            <p className="mt-8 text-xs text-slate-500 max-w-3xl">{kd.note}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
