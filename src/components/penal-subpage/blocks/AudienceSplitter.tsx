'use client';

import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { AccentHeading } from '@/components/penal-subpage/AccentHeading';
import { waLink, TEL_HREF } from '@/lib/wa';
import type {
  PenalSubpageConfig,
  AudienceCard,
} from '@/lib/areas/penal/subpages/types';

interface Props {
  config: PenalSubpageConfig;
}

const accentMap = {
  urgent: {
    chip: 'Urgente',
    chipBg: 'bg-red-50 text-red-700 border-red-200',
    iconBg:
      'bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_8px_24px_-8px_rgba(220,38,38,0.55)]',
    border: 'hover:border-red-300',
    accentBar: 'from-red-500 via-red-600 to-red-700',
    cta: 'bg-red-600 hover:bg-red-700 text-white',
    ctaIcon: Phone,
    role: 'Familia · urgente',
  },
  gold: {
    chip: 'Imputado / Acusado',
    chipBg: 'bg-accent-50 text-accent-700 border-accent-100',
    iconBg:
      'bg-gradient-to-br from-accent-500 to-accent-700 text-white shadow-[0_8px_24px_-8px_rgba(31,77,126,0.55)]',
    border: 'hover:border-accent-300',
    accentBar: 'from-accent-500 via-accent-600 to-accent-700',
    cta: 'bg-slate-900 hover:bg-accent-600 text-white',
    ctaIcon: MessageCircle,
    role: 'Defensa técnica',
  },
  slate: {
    chip: 'Víctima · Querellante',
    chipBg: 'bg-slate-100 text-slate-700 border-slate-200',
    iconBg:
      'bg-gradient-to-br from-slate-700 to-slate-900 text-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.45)]',
    border: 'hover:border-slate-400',
    accentBar: 'from-slate-700 via-slate-800 to-slate-900',
    cta: 'bg-slate-900 hover:bg-accent-600 text-white',
    ctaIcon: MessageCircle,
    role: 'Representación victimal',
  },
} as const;

function Card({ card, reduced, index }: { card: AudienceCard; reduced: boolean; index: number }) {
  const Icon = card.icon;
  const a = accentMap[card.accent];
  const CtaIcon = a.ctaIcon;
  const href = card.accent === 'urgent' ? TEL_HREF : waLink(card.waMessage);

  return (
    <StaggerItem as="article" from="up" distance={28} className="h-full">
      <motion.div
        whileHover={reduced ? undefined : { y: -6 }}
        transition={{ duration: 0.3 }}
        className={`group relative h-full flex flex-col bg-white border border-slate-200 ${a.border} rounded-2xl p-7 md:p-8 overflow-hidden transition-colors`}
      >
        <BorderDraw radius={16} delay={0.3 + index * 0.06} duration={1.3} opacity={0.4} />

        {/* Diagonal accent bar — court-stripe motif */}
        <span
          aria-hidden
          className={`absolute -top-px left-7 right-7 h-[2px] bg-gradient-to-r ${a.accentBar} opacity-90`}
        />

        {/* Card header */}
        <div className="flex items-start justify-between gap-4 mb-6 relative z-10">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center flex-none ${a.iconBg}`}
          >
            <Icon className="w-6 h-6" strokeWidth={2} />
          </div>
          <span
            className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] uppercase border rounded-full ${a.chipBg}`}
          >
            {a.chip}
          </span>
        </div>

        {/* Role label */}
        <div className="text-[10px] font-bold tracking-[0.22em] text-slate-400 uppercase mb-2 relative z-10">
          {a.role}
        </div>

        {/* Title */}
        <h3 className="font-display text-xl md:text-2xl font-semibold text-slate-900 leading-tight tracking-tight mb-3 relative z-10">
          {card.title}
        </h3>

        {/* Body */}
        <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-6 relative z-10 flex-1">
          {card.body}
        </p>

        {/* Detail link */}
        {card.detailLink && (
          <Link
            href={card.detailLink.href}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors mb-5 relative z-10 self-start"
          >
            {card.detailLink.label}
            <ArrowRight className="w-3 h-3" />
          </Link>
        )}

        {/* CTA */}
        <Magnetic strength={0.18}>
          <a
            href={href}
            {...(card.accent !== 'urgent'
              ? { target: '_blank', rel: 'noopener' }
              : {})}
            className={`relative z-10 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-all ${a.cta}`}
          >
            <CtaIcon className="w-4 h-4" />
            {card.ctaLabel}
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </Magnetic>
      </motion.div>
    </StaggerItem>
  );
}

/**
 * Bloque 3 — Splitter por audiencia.
 *
 * Aesthetic: triptych de cards diferenciadas con accentos cromáticos por rol
 * (rojo = urgencia familiar, gold = imputado, slate = víctima). Cada card
 * tiene CTA pre-poblado distinto para enrutar correctamente al destinatario.
 */
export function AudienceSplitter({ config }: Props) {
  const reduced = useReducedMotion();
  const splitter = config.audienceSplitter;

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
            <div className="eyebrow is-blue mb-4">Bloque 03 · Quién eres tú</div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <AccentHeading className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-slate-900">
              {splitter.h2}
            </AccentHeading>
          </Reveal>
          {splitter.intro && (
            <Reveal from="up" delay={0.18}>
              <p className="mt-5 text-slate-600 leading-relaxed text-base md:text-lg max-w-2xl">
                {splitter.intro}
              </p>
            </Reveal>
          )}
        </div>

        <RevealStagger
          stagger={0.1}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {splitter.cards.map((card, i) => (
            <Card
              key={`${card.audience}-${i}`}
              card={card}
              reduced={reduced ?? false}
              index={i}
            />
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
