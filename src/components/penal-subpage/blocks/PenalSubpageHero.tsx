'use client';

import Link from 'next/link';
import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  MessageCircle,
  Phone,
  Shield,
} from 'lucide-react';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { SplitText } from '@/components/ui/motion/SplitText';
import { waLink, TEL_HREF, TEL_DISPLAY } from '@/lib/wa';
import type { PenalSubpageConfig } from '@/lib/areas/penal/subpages/types';

interface Props {
  config: PenalSubpageConfig;
}

/**
 * Bloque 1 — Hero subpágina penal.
 *
 * Aesthetic: court docket / editorial. Vertical "24/7" rail tipo señalética
 * de juzgado, eyebrow con timestamp tabular, título con accent italic dorado
 * y rule, badges de urgencia/confidencialidad/plazo crítico, dual CTA WA + Call.
 */
export function PenalSubpageHero({ config }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const railY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const [subhead1, subhead2] = config.hero.subhead.split('\n\n');
  const isCritical = !!config.variants.criticalDeadline;

  return (
    <section
      ref={ref}
      className="relative pt-28 md:pt-32 pb-20 md:pb-28 bg-gradient-to-b from-cloud via-cloud to-white overflow-hidden"
    >
      {/* Decorative parallax */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blobY }}
        className="absolute -top-24 -right-40 w-[46rem] h-[46rem] bg-accent-100/55 rounded-full blur-3xl -z-0 will-change-transform"
      />
      <motion.div
        aria-hidden
        animate={
          reduced
            ? undefined
            : { x: [0, 28, -10, 0], y: [0, -18, 12, 0] }
        }
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-0 w-[26rem] h-[26rem] bg-slate-200/45 rounded-full blur-3xl -z-0 -translate-x-1/2"
      />

      {/* Editorial rail — "24/7" tipo señalética vertical de juzgado */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: railY }}
        className="hidden lg:flex absolute top-32 left-6 xl:left-10 z-0 flex-col items-center gap-5 select-none pointer-events-none"
      >
        <span className="block w-px h-16 bg-gradient-to-b from-transparent via-accent-500/50 to-accent-500/80" />
        <div
          className="text-[10px] font-bold tracking-[0.4em] text-slate-500 uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          ATENCION · 24·7 · DETENCIONES
        </div>
        <span className="block w-px h-32 bg-gradient-to-b from-accent-500/80 via-accent-500/40 to-transparent" />
      </motion.div>

      <div className="container-main relative z-10">
        {/* Breadcrumb */}
        <motion.nav
          initial={reduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-slate-500 mb-7"
        >
          <Link href="/" className="hover:text-slate-900 transition-colors">
            Inicio
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/#servicios" className="hover:text-slate-900 transition-colors">
            Áreas
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            href="/derecho-penal"
            className="hover:text-slate-900 transition-colors"
          >
            Derecho Penal
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-medium">
            {config.hero.titleAccent}
          </span>
        </motion.nav>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT — main copy */}
          <div className="lg:col-span-8">
            {/* Eyebrow editorial con docket-style numerals */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-700 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                {config.hero.eyebrow}
              </span>
              <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-slate-500 uppercase tabular-nums">
                <span className="block w-5 h-px bg-slate-300" />
                Expediente · 01·24h
              </span>
            </motion.div>

            {/* Critical deadline chip (rojo) */}
            {isCritical && (
              <motion.div
                initial={reduced ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider mb-5"
              >
                <Clock className="w-3.5 h-3.5" />
                {config.variants.criticalDeadline}
              </motion.div>
            )}

            <h1 className="font-display text-[2.1rem] sm:text-[2.65rem] md:text-[3.4rem] lg:text-[3.9rem] leading-[1.02] tracking-[-0.03em] font-semibold text-slate-900">
              <SplitText immediate delay={0.1} stagger={0.045} duration={0.7}>
                {config.hero.titlePlain}
              </SplitText>{' '}
              <br className="hidden sm:block" />
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="accent-italic text-accent-600 font-normal inline-block relative mt-1"
              >
                {config.hero.titleAccent}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 1.2,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                  style={{ originX: 0 }}
                  className="absolute left-0 right-0 -bottom-1 h-[3px] bg-accent-500/60 rounded-full"
                />
              </motion.span>{' '}
              <SplitText immediate delay={0.95} stagger={0.04} duration={0.7}>
                {config.hero.titleEnd}
              </SplitText>
            </h1>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 space-y-4 max-w-2xl"
            >
              <p className="text-lg text-slate-700 leading-relaxed">
                {subhead1}
              </p>
              {subhead2 && (
                <p className="text-base text-slate-500 leading-relaxed">
                  {subhead2}
                </p>
              )}
            </motion.div>

            {/* Trust chips */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.35 }}
              className="mt-7 flex flex-wrap gap-2"
            >
              {config.hero.trustChips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-700 shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.3}>
                <a
                  href={waLink(config.hero.waMessage)}
                  target="_blank"
                  rel="noopener"
                  className="btn-wa group/cta !text-base !py-3.5 !px-6"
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
                <a href={TEL_HREF} className="btn-secondary group/cta">
                  <Phone className="w-4 h-4" />
                  Llamar {TEL_DISPLAY}
                </a>
              </Magnetic>
            </motion.div>

            {/* Confidentiality micro-line */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.65 }}
              className="mt-5 inline-flex items-center gap-2 text-xs text-slate-500"
            >
              <Shield className="w-3.5 h-3.5 text-accent-600" />
              <span>
                100% confidencial · puedes consultarnos sin dar tu nombre completo
              </span>
            </motion.div>
          </div>

          {/* RIGHT — court-card with 24/7 status & pulse dot */}
          <motion.aside
            initial={reduced ? false : { opacity: 0, x: 30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:pt-4"
          >
            <div className="relative bg-white rounded-2xl border border-slate-200 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.18)] p-6 overflow-hidden">
              <span
                aria-hidden
                className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent-500/60 to-transparent"
              />

              {/* Header card — micro docket label */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-bold tracking-[0.22em] text-slate-500 uppercase">
                  Turno · Defensa Penal
                </span>
                <span className="text-[10px] font-semibold text-slate-400 tabular-nums">
                  Copiapó · CL
                </span>
              </div>

              {/* Pulse status row */}
              <div className="flex items-start gap-3 pb-5 border-b border-slate-100">
                <span className="relative flex w-2.5 h-2.5 mt-1.5 flex-none">
                  <span
                    className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"
                    style={{
                      animation: reduced
                        ? undefined
                        : 'ping 1.6s cubic-bezier(0,0,0.2,1) infinite',
                    }}
                  />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <div>
                  <div className="text-base font-semibold text-slate-900 leading-tight">
                    Defensor de turno disponible
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Respondemos en minutos por WhatsApp.
                  </div>
                </div>
              </div>

              {/* Stat grid — docket-style figures */}
              <dl className="grid grid-cols-3 gap-3 my-5">
                {[
                  { value: '<2h', label: 'Llegada\ncontrol detención' },
                  { value: '24·7', label: 'Atención\ndetenciones' },
                  { value: '20+', label: 'Años PDI\napoyo invest.' },
                ].map((s) => (
                  <div key={s.value}>
                    <dt className="font-display text-2xl font-semibold tabular-nums text-slate-900">
                      {s.value}
                    </dt>
                    <dd className="text-[10px] text-slate-500 mt-1 leading-tight whitespace-pre-line uppercase tracking-wider">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Editorial pull-quote */}
              <div className="pt-5 border-t border-slate-100">
                <p className="text-sm text-slate-700 leading-relaxed">
                  <span className="accent-italic text-accent-700 text-lg leading-none">
                    “
                  </span>
                  Cada hora sin defensa es prueba que se pierde y derechos que
                  se renuncian sin querer.
                  <span className="accent-italic text-accent-700 text-lg leading-none">
                    ”
                  </span>
                </p>
                <p className="mt-3 text-[10px] font-bold tracking-[0.22em] text-slate-500 uppercase">
                  — Defensa &amp; Justicia
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
