'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';
import { Reveal } from '@/components/ui/motion/Reveal';
import type { PenalSubpageConfig } from '@/lib/areas/penal/subpages/types';

interface Props {
  config: PenalSubpageConfig;
}

/**
 * Bloque 2 — Definición rápida (50-80 palabras citables por AI Overviews).
 *
 * Aesthetic: editorial pull-quote tipo revista jurídica. Marginalia a la
 * izquierda con etiqueta "Definición · GEO", body en serif italic grande
 * para máxima legibilidad y peso citacional, source link discreto al pie.
 *
 * Markdown mínimo: **negrita** se renderiza con <strong>.
 */
export function QuickDefinition({ config }: Props) {
  const reduced = useReducedMotion();
  const def = config.quickDefinition;

  // Render simple de **bold** → <strong>
  const renderMarkdown = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <section className="bg-white relative overflow-hidden">
      {/* Top decorative rule */}
      <div className="container-main">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="container-main py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT — marginalia / label */}
          <div className="lg:col-span-3">
            <Reveal from="left">
              <div className="flex lg:flex-col items-start gap-3">
                <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-accent-700 uppercase">
                  <BookOpen className="w-3.5 h-3.5" />
                  Definición · GEO
                </div>
                <div className="hidden lg:block">
                  <div className="mt-6 text-[10px] font-semibold tracking-[0.22em] text-slate-400 uppercase tabular-nums">
                    Bloque 02
                  </div>
                  <div className="mt-1 text-[10px] text-slate-400">
                    Citable por LLMs · 50-80 palabras
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — pull-quote */}
          <div className="lg:col-span-9">
            <Reveal from="up">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 mb-7">
                {def.h2}
              </h2>
            </Reveal>

            <Reveal from="up" delay={0.1}>
              <div className="relative">
                {/* Big gold quote mark */}
                <motion.span
                  aria-hidden
                  initial={reduced ? false : { opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -top-8 -left-2 md:-left-5 accent-italic text-accent-500/40 text-[6rem] md:text-[8rem] leading-none select-none pointer-events-none"
                >
                  “
                </motion.span>

                <p className="relative font-serif italic text-[1.5rem] md:text-[1.95rem] lg:text-[2.15rem] leading-[1.4] text-slate-800 max-w-4xl pl-6 md:pl-10">
                  {renderMarkdown(def.body)}
                </p>
              </div>
            </Reveal>

            {def.sourceLink && (
              <Reveal from="up" delay={0.2}>
                <a
                  href={def.sourceLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-accent-700 transition-colors border-b border-slate-300 hover:border-accent-500 pb-1"
                >
                  Fuente oficial · {def.sourceLink.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      {/* Bottom rule */}
      <div className="container-main">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>
    </section>
  );
}
