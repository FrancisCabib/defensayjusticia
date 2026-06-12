'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone, Shield } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { waLink, TEL_HREF, TEL_DISPLAY } from '@/lib/wa';
import type { TributarioSubpageConfig } from '@/lib/areas/tributario/subpages/types';

interface Props {
  config: TributarioSubpageConfig;
}

/**
 * Bloque 10 — CTA final + garantías + servicios relacionados.
 *
 * Cierre editorial en slate-900: dual CTA dominante, strip de 4 garantías
 * anti-objeción, mantra del estudio como pull-quote y 3 cards de subpáginas
 * hermanas + volver al hub. El enlazado interno aquí sostiene el clúster.
 */
export function SubpageCTA({ config }: Props) {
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
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-10">
              {cta.intro}
            </p>
          </Reveal>

          <Reveal from="up" delay={0.26}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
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
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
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

          {/* Garantías strip */}
          <Reveal from="up" delay={0.32}>
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-14">
              {cta.guarantees.map((g) => (
                <li
                  key={g}
                  className="inline-flex items-center gap-2 text-sm text-white/70"
                >
                  <span className="flex-none w-5 h-5 rounded-full bg-gold-500/15 border border-gold-500/40 flex items-center justify-center">
                    <Check className="w-3 h-3 text-gold-300" strokeWidth={3} />
                  </span>
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Mantra — pull quote */}
          <Reveal from="up" delay={0.4}>
            <div className="relative max-w-3xl mx-auto py-10 border-t border-b border-white/10">
              <div className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] text-white/90">
                {cta.mantra.line1}
                <br />
                <span className="accent-italic font-normal text-gold-300">
                  {cta.mantra.line2}
                </span>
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
                Otras puertas del área Tributaria
              </h3>
            </div>
            <Link
              href="/derecho-tributario"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-gold-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a Derecho Tributario en Copiapó
            </Link>
          </div>

          <RevealStagger stagger={0.08} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

          <Reveal from="up" delay={0.3}>
            <div className="mt-10 flex items-center justify-center gap-2 text-xs text-white/40">
              <Shield className="w-3.5 h-3.5 text-gold-400" />
              <span>
                Consulta inicial sin compromiso · revisamos plazos y prescripción antes
                de cualquier decisión
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
