'use client';

import { Award } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import type { AreaConfig } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

/**
 * Bloque 7 — Hall of Fame de casos resueltos (anonimizados).
 * Renderiza solo si `area.resolvedCases` está definido.
 */
export function ResolvedCases({ area }: Props) {
  const reduced = useReducedMotion();
  const rc = area.resolvedCases;
  if (!rc) return null;

  return (
    <section className="section-padding bg-cloud relative overflow-hidden">
      <div className="container-main">
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal from="up">
            <div className="eyebrow is-blue mb-4">{rc.eyebrow}</div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              {rc.title}{' '}
              <span className="accent-italic text-accent-600 font-normal relative inline-block">
                {rc.titleAccent}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-20% 0px' }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
                  style={{ originX: 0 }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-accent-500/60 rounded-full"
                />
              </span>
              {rc.titleEnd ? ` ${rc.titleEnd}` : ''}
            </h2>
          </Reveal>
          <Reveal from="up" delay={0.18}>
            <p className="mt-5 text-slate-600 leading-relaxed text-base md:text-lg">
              {rc.intro}
            </p>
          </Reveal>
        </div>

        <RevealStagger
          stagger={0.08}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {rc.cases.map((c, i) => (
            <StaggerItem as="article" key={`${c.date}-${i}`} from="up" distance={20}>
              <motion.div
                whileHover={reduced ? undefined : { y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white border border-slate-200 hover:border-accent-300 rounded-2xl p-6 h-full overflow-hidden group/case"
              >
                <BorderDraw
                  radius={16}
                  delay={0.3 + i * 0.06}
                  duration={1.3}
                  opacity={0.4}
                />

                {/* Award decorative icon top-right */}
                <Award
                  aria-hidden
                  className="absolute top-5 right-5 w-5 h-5 text-accent-300/60 group-hover/case:text-accent-500 transition-colors"
                />

                {/* Date chip */}
                <div className="inline-flex items-center px-2.5 py-1 bg-accent-50 text-accent-700 text-xs font-semibold rounded-md mb-4 relative z-10">
                  {c.date}
                </div>

                {/* Type */}
                <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-2 relative z-10">
                  {c.type}
                </h3>

                {/* Venue */}
                <p className="text-xs text-slate-500 mb-4 relative z-10">{c.venue}</p>

                {/* Outcome */}
                <div className="pt-4 mt-auto border-t border-slate-100 relative z-10">
                  <div className="flex items-start gap-2">
                    <span className="text-accent-600 font-bold text-lg leading-none">
                      →
                    </span>
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {c.outcome}
                    </p>
                  </div>
                </div>

                {/* Placeholder badge if applicable */}
                {c.placeholder && (
                  <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                    Ejemplo
                  </span>
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </RevealStagger>

        <Reveal from="up" delay={0.4}>
          <p className="mt-10 text-xs text-slate-500 max-w-2xl">
            * Datos modificados o anonimizados para proteger la confidencialidad de
            cada cliente. Las cifras y resultados son reales.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
