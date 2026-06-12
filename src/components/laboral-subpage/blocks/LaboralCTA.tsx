'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, MessageCircle, Phone, Shield } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { waLink, TEL_HREF, TEL_DISPLAY } from '@/lib/wa';
import type { LaboralSubpageConfig } from '@/lib/areas/laboral/subpages/types';

interface Props {
  config: LaboralSubpageConfig;
}

/**
 * Bloque 10 — CTA final + servicios relacionados + back-to-parent.
 *
 * Aesthetic: cierre editorial en slate-900 con CTAs dominantes y el mantra
 * "No es un favor · Es tu derecho" como pull-quote — reencuadra la objeción
 * del trabajador que duda si "vale la pena" reclamar. Debajo, 3 cards de
 * subpáginas hermanas y vuelta al hub laboral.
 */
export function LaboralCTA({ config }: Props) {
  const reduced = useReducedMotion();
  const cta = config.ctaFinal;

  return (
    <section className="relative bg-slate-900 text-white overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 -left-32 w-[36rem] h-[36rem] bg-gold-500/[0.1] rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -right-32 w-[40rem] h-[40rem] bg-gold-500/[0.06] rounded-full blur-3xl pointer-events-none"
      />

      <div className="container-main relative z-10 pt-20 md:pt-28 pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal from="up">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-gold-300 uppercase mb-6">
              <span className="block w-5 h-px bg-gold-300" />
              Bloque 10 · Hablemos ahora
              <span className="block w-5 h-px bg-gold-300" />
            </div>
          </Reveal>

          <Reveal from="up" delay={0.08}>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.02] mb-6">
              {cta.h2.split('·')[0]}
              <br />
              <span className="accent-italic text-gold-300 font-normal">
                {cta.h2.split('·')[1]?.trim() ?? ''}
              </span>
            </h2>
          </Reveal>

          <Reveal from="up" delay={0.18}>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-4">
              {cta.intro}
            </p>
          </Reveal>

          {cta.confidentialityDisclaimer && (
            <Reveal from="up" delay={0.26}>
              <div className="inline-flex items-center gap-2 text-sm text-gold-300/90 mb-10">
                <Shield className="w-4 h-4" />
                <span>{cta.confidentialityDisclaimer}</span>
              </div>
            </Reveal>
          )}

          <Reveal from="up" delay={0.34}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
              <Magnetic strength={0.3}>
                <a
                  href={waLink(cta.waMessage)}
                  target="_blank"
                  rel="noopener"
                  className="btn-wa group/cta !text-base !py-4 !px-7"
                >
                  <MessageCircle className="w-5 h-5" />
                  Escribir por WhatsApp
                  <motion.span
                    animate={reduced ? undefined : { x: [0, 3, 0] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="inline-flex"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={TEL_HREF}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/[0.05] hover:bg-white/[0.1] border border-white/20 hover:border-white/40 rounded-full text-base font-semibold text-white transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Llamar {TEL_DISPLAY}
                </a>
              </Magnetic>
            </div>
          </Reveal>

          {/* Mantra — pull quote */}
          <Reveal from="up" delay={0.42}>
            <div className="relative max-w-3xl mx-auto py-10 border-t border-b border-white/10">
              <div className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] text-white/90">
                <span className="text-gold-300">No</span> es un favor.
                <br />
                <span className="accent-italic font-normal">Es tu derecho</span>
                <span className="text-gold-300">.</span>
              </div>
              <div className="mt-5 text-[10px] font-bold tracking-[0.32em] text-white/40 uppercase">
                — Mantra del estudio · Defensa &amp; Justicia
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Related services strip */}
      <div className="bg-slate-950/40 border-t border-white/10">
        <div className="container-main py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <div className="text-[10px] font-bold tracking-[0.28em] text-gold-300 uppercase mb-2">
                Servicios relacionados
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Otras situaciones del área Laboral
              </h3>
            </div>
            <Link
              href="/derecho-laboral"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a Derecho Laboral en Copiapó
            </Link>
          </div>

          <RevealStagger
            stagger={0.08}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {cta.relatedServices.map((rs) => (
              <StaggerItem as="div" key={rs.href} from="up" distance={20}>
                <Link
                  href={rs.href}
                  className="group block h-full bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-gold-400/40 rounded-2xl p-6 transition-all"
                >
                  <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-gold-300 transition-colors">
                    {rs.title}
                  </h4>
                  <p className="text-sm text-white/65 leading-relaxed mb-4">
                    {rs.body}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 group-hover:gap-2.5 transition-all">
                    Ver subpágina
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
