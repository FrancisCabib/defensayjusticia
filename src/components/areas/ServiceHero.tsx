'use client';

import Link from 'next/link';
import {
  ArrowRight,
  MessageCircle,
  ChevronRight,
  TrendingUp,
  Clock as ClockIcon,
  Shield,
} from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef } from 'react';
import { SplitText } from '@/components/ui/motion/SplitText';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { HeroBackdrop } from '@/components/ui/HeroBackdrop';
import { waLink } from '@/lib/wa';
import type { AreaConfig } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

export function ServiceHero({ area }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const Identity = area.identityIcon;
  const variants = area.variants;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const iconY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [0, -8]);

  // Fallback de mensaje WA si no está en config
  const waMsg =
    area.hero.waMessage ?? `Hola, necesito asesoría en ${area.hero.eyebrow.toLowerCase()}.`;

  // Trust chips: usa el campo nuevo si existe, sino fallback a statChip único
  const trustChips =
    area.hero.trustChips ?? [area.hero.statChip];

  return (
    <section
      ref={ref}
      className="relative pt-28 md:pt-32 pb-20 md:pb-28 bg-slate-900 overflow-hidden"
    >
      {/* Decorative parallax blob */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blobY }}
        className="absolute -top-20 -right-32 w-[44rem] h-[44rem] bg-accent-100/55 rounded-full blur-3xl -z-0 will-change-transform"
      />
      <motion.div
        aria-hidden
        animate={
          reduced
            ? undefined
            : {
                x: [0, 30, -10, 0],
                y: [0, -20, 15, 0],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-slate-200/40 rounded-full blur-3xl -z-0 -translate-x-1/2"
      />

      {/* Identity watermark icon — area signature */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: iconY, rotate: iconRotate }}
        className="absolute top-24 right-[-3rem] md:right-[2rem] lg:right-[6rem] w-[22rem] h-[22rem] md:w-[28rem] md:h-[28rem] lg:w-[34rem] lg:h-[34rem] text-accent-500/[0.08] pointer-events-none -z-0 will-change-transform"
      >
        <Identity strokeWidth={0.6} className="w-full h-full" />
      </motion.div>

      <HeroBackdrop />

      <div className="container-main relative z-10">
        {/* Breadcrumb */}
        <motion.nav
          initial={reduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-slate-300 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Inicio
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          <Link href="/#servicios" className="hover:text-white transition-colors">
            Áreas
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          <span className="text-white font-medium">{area.hero.eyebrow}</span>
        </motion.nav>

        {/* Deadline countdown chip — variant */}
        {variants?.deadlineCountdown && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 text-red-700 rounded-full text-xs font-bold uppercase tracking-wider mb-5"
          >
            <ClockIcon className="w-3.5 h-3.5" />
            {variants.deadlineCountdown}
          </motion.div>
        )}

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT — main copy */}
          <div className="lg:col-span-8">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-700 mb-6 shadow-sm"
            >
              <motion.span
                animate={reduced ? undefined : { rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <Identity className="w-3.5 h-3.5 text-accent-600" />
              </motion.span>
              {area.hero.eyebrow}
            </motion.div>

            <h1 className="font-display text-[2rem] sm:text-[2.5rem] md:text-[3.25rem] lg:text-[3.75rem] leading-[1.05] tracking-[-0.025em] font-semibold text-white">
              <SplitText immediate delay={0.1} stagger={0.05} duration={0.7}>
                {area.hero.titlePlain}
              </SplitText>{' '}
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="accent-italic text-accent-300 font-normal inline-block relative"
              >
                {area.hero.titleAccent}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 1.2, ease: [0.65, 0, 0.35, 1] }}
                  style={{ originX: 0 }}
                  className="absolute left-0 right-0 -bottom-1 h-[3px] bg-accent-500/60 rounded-full"
                />
              </motion.span>{' '}
              <SplitText immediate delay={0.85} stagger={0.04} duration={0.7}>
                {area.hero.titleEnd}
              </SplitText>
            </h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-lg text-slate-200 leading-relaxed max-w-2xl"
            >
              {area.hero.valueProp}
            </motion.p>

            {/* Confidentiality badge — variant */}
            {variants?.confidentialityFirst && (
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.3 }}
                className="mt-4 inline-flex items-center gap-2 text-sm text-slate-200"
              >
                <Shield className="w-4 h-4 text-accent-300" />
                <span className="font-medium">100% confidencial</span>
                <span className="text-slate-500">·</span>
                <span>Tu situación queda en reserva profesional</span>
              </motion.div>
            )}

            {/* Trust chips */}
            {trustChips.length > 1 && (
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {trustChips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-700 shadow-sm"
                  >
                    {chip}
                  </span>
                ))}
              </motion.div>
            )}

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {/* WhatsApp como PRIMARIO (v2) */}
              <Magnetic strength={0.3}>
                <a
                  href={waLink(waMsg)}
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
              {/* Form como SECUNDARIO */}
              <Magnetic strength={0.25}>
                <Link href="#contacto" className="btn-secondary group/cta">
                  Llenar formulario
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          {/* RIGHT — stat & contact hint card */}
          <motion.aside
            initial={reduced ? false : { opacity: 0, x: 30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:pt-6"
          >
            <div className="relative bg-white rounded-2xl border border-slate-200 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.18)] p-6 overflow-hidden">
              <span
                aria-hidden
                className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent-500/60 to-transparent"
              />

              <div className="flex items-center gap-2 text-accent-700 mb-4">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Trayectoria en esta área
                </span>
              </div>

              <div className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-none mb-3">
                {area.hero.statChip.split(' ')[0]}
              </div>
              <div className="text-sm text-slate-600 mb-6">
                {area.hero.statChip
                  .split(' ')
                  .slice(1)
                  .join(' ') || 'Casos resueltos'}
              </div>

              <div className="pt-5 border-t border-slate-100">
                <div className="flex items-start gap-3">
                  <span className="relative flex w-2 h-2 mt-1.5 flex-none">
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        variants?.urgency24x7 ? 'bg-green-500' : 'bg-green-500'
                      }`}
                      style={{
                        animation: reduced
                          ? undefined
                          : 'ping 1.6s cubic-bezier(0,0,0.2,1) infinite',
                      }}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        variants?.urgency24x7 ? 'bg-green-500' : 'bg-green-500'
                      }`}
                    />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {variants?.urgency24x7
                        ? 'Atención urgente'
                        : 'Atención inmediata'}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {area.hero.contactHint}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
