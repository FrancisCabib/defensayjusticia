'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Check, FileText, Info } from 'lucide-react';
import { Reveal } from '@/components/ui/motion/Reveal';
import type { PenalSubpageConfig } from '@/lib/areas/penal/subpages/types';

interface Props {
  config: PenalSubpageConfig;
}

/**
 * Bloque 6 — Documentos / información que necesitamos (condicional).
 *
 * Solo se renderiza si `config.documents` existe (specific-crime y
 * procedural-stage). Defense-approach lo omite.
 *
 * Aesthetic: checklist tipo file-folder con marca de papel ligera y tag
 * "OPCIONAL" para reducir fricción.
 */
export function Documents({ config }: Props) {
  const reduced = useReducedMotion();
  const docs = config.documents;
  if (!docs) return null;

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal from="up">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-accent-700 uppercase mb-4">
                <FileText className="w-3.5 h-3.5" />
                Bloque 06 · Carpeta del caso
              </div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-[1.1] text-slate-900">
                {docs.h2}
              </h2>
            </Reveal>
            <Reveal from="up" delay={0.18}>
              <p className="mt-5 text-slate-600 leading-relaxed text-base md:text-lg">
                {docs.intro}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal from="up" delay={0.1}>
              <div className="relative bg-cloud border border-slate-200 rounded-2xl p-6 md:p-8 overflow-hidden">
                {/* Stamp-like header */}
                <div className="flex items-center justify-between mb-6 pb-5 border-b border-slate-200">
                  <span className="text-[11px] font-bold tracking-[0.22em] text-slate-500 uppercase">
                    Checklist · entrega previa
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 bg-accent-100 text-accent-700 text-[10px] font-bold tracking-[0.18em] uppercase rounded-full border border-accent-300">
                    Opcional
                  </span>
                </div>

                <ul className="space-y-3.5">
                  {docs.items.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={reduced ? false : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{
                        duration: 0.45,
                        delay: 0.05 + i * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-start gap-3"
                    >
                      <span className="flex-none w-5 h-5 mt-0.5 rounded border border-slate-300 bg-white flex items-center justify-center">
                        <Check
                          className="w-3 h-3 text-accent-700"
                          strokeWidth={3}
                        />
                      </span>
                      <span className="text-sm text-slate-700 leading-relaxed">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-200 flex items-start gap-3">
                  <Info className="w-4 h-4 text-slate-500 flex-none mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    {docs.fallbackNote}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
