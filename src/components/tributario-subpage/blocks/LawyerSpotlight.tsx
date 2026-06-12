'use client';

import Image from 'next/image';
import {
  ArrowRight,
  Calculator,
  Link as LinkIcon,
  MessageCircle,
  Quote,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { AccentHeading } from '@/components/penal-subpage/AccentHeading';
import { waLink } from '@/lib/wa';
import type { TributarioSubpageConfig } from '@/lib/areas/tributario/subpages/types';

interface Props {
  config: TributarioSubpageConfig;
}

/**
 * Bloque 7 — Abogado a cargo (E-E-A-T).
 *
 * Editorial spread sobre fondo slate-900. Foto enmarcada, bio en columna,
 * chips de credenciales, caso emblemático como pull-quote y nota del apoyo
 * multidisciplinario con contadores/auditores — el diferenciador real del
 * área tributaria (reconstrucción de contabilidad, peritajes contables).
 */
export function LawyerSpotlight({ config }: Props) {
  const reduced = useReducedMotion();
  const { lead, h2, supportNote } = config.lawyer;

  return (
    <section className="section-padding bg-slate-900 text-white relative overflow-hidden">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-gold-500/[0.08] rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="container-main relative z-10">
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal from="up">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-gold-400 uppercase mb-4">
              <span className="block w-5 h-px bg-gold-400" />
              Bloque 07 · Tu abogado tributario
            </div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <AccentHeading
              className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]"
              accentClass="text-gold-300"
              underline={false}
            >
              {h2}
            </AccentHeading>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT — portrait */}
          <Reveal from="left" className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-800 ring-1 ring-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
                <Image
                  src={lead.image}
                  alt={`${lead.name} — ${lead.role}`}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-900/90 via-slate-900/60 to-transparent">
                  <div className="text-[10px] font-bold tracking-[0.22em] text-gold-300 uppercase mb-1">
                    Abogado del caso
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-semibold leading-tight">
                    {lead.name}
                  </div>
                  <div className="text-sm text-white/70 mt-1">{lead.role}</div>
                </div>
              </div>
              <motion.span
                aria-hidden
                initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-gold-500 rounded-br-2xl pointer-events-none"
              />
            </div>
          </Reveal>

          {/* RIGHT — editorial column */}
          <div className="lg:col-span-7">
            <Reveal from="up" delay={0.1}>
              <p className="text-base md:text-lg text-white/80 leading-relaxed mb-6 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-gold-400 first-letter:mr-2 first-letter:float-left first-letter:leading-[0.85]">
                {lead.bio}
              </p>
            </Reveal>

            {/* Credenciales chips */}
            {lead.credentials.length > 0 && (
              <Reveal from="up" delay={0.16}>
                <div className="flex flex-wrap gap-2 mb-7">
                  {lead.credentials.map((cr) => (
                    <span
                      key={cr}
                      className="inline-flex items-center px-3 py-1.5 bg-white/[0.06] border border-white/15 rounded-full text-xs font-semibold text-white/80"
                    >
                      {cr}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Caso emblemático */}
            <Reveal from="up" delay={0.2}>
              <div className="relative pl-6 md:pl-8 border-l-2 border-gold-500/60 my-8">
                <Quote className="absolute -top-1 -left-3 w-6 h-6 text-gold-500 bg-slate-900 p-1" />
                <div className="text-[10px] font-bold tracking-[0.22em] text-gold-400 uppercase mb-3">
                  Caso emblemático
                </div>
                <p className="font-serif italic text-lg md:text-xl text-white leading-relaxed">
                  {lead.emblematic}
                </p>
              </div>
            </Reveal>

            {/* Apoyo multidisciplinario */}
            <Reveal from="up" delay={0.28}>
              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5 my-8">
                <div className="flex items-start gap-3">
                  <div className="flex-none w-10 h-10 rounded-lg bg-gold-500/15 border border-gold-500/30 flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold tracking-[0.22em] text-gold-300 uppercase mb-1">
                      Apoyo multidisciplinario · contable
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {supportNote}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* CTAs */}
            <Reveal from="up" delay={0.36}>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic strength={0.3}>
                  <a
                    href={waLink(lead.waDirect ?? config.hero.waMessage)}
                    target="_blank"
                    rel="noopener"
                    className="btn-wa group/cta !text-sm !py-3 !px-5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Escribirle por WhatsApp
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/cta:translate-x-1" />
                  </a>
                </Magnetic>
                {lead.linkedin && (
                  <Magnetic strength={0.22}>
                    <a
                      href={lead.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn de ${lead.name}`}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-white/[0.06] hover:bg-white/[0.1] border border-white/20 hover:border-white/40 rounded-full text-sm font-semibold text-white transition-all"
                    >
                      <LinkIcon className="w-4 h-4" />
                      LinkedIn
                    </a>
                  </Magnetic>
                )}
                <span className="inline-flex items-center gap-2 text-xs text-white/55">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                  Conversación bajo secreto profesional
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
