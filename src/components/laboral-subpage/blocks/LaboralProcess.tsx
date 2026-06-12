'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { AccentHeading } from '@/components/laboral-subpage/AccentHeading';
import { waLink } from '@/lib/wa';
import type {
  LaboralSubpageConfig,
  ProcessStepLaboral,
} from '@/lib/areas/laboral/subpages/types';

interface Props {
  config: LaboralSubpageConfig;
}

type StepState = 'future' | 'current' | 'past';

function StepItem({
  step,
  state,
  reduced,
}: {
  step: ProcessStepLaboral;
  state: StepState;
  reduced: boolean;
}) {
  const Icon = step.icon;
  const isPast = state === 'past';
  const isCurrent = state === 'current';

  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex gap-5 md:gap-10 group/step"
    >
      <div className="relative flex flex-col items-center flex-none">
        <motion.div
          animate={
            reduced
              ? undefined
              : isCurrent
                ? { scale: [1, 1.08, 1] }
                : { scale: 1 }
          }
          transition={
            isCurrent
              ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
              : undefined
          }
          className={`relative z-10 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
            isPast || isCurrent
              ? 'bg-accent-500 text-white shadow-[0_0_24px_rgba(44,102,156,0.45)]'
              : 'bg-white border-2 border-slate-200 text-slate-400'
          }`}
        >
          {isCurrent && !reduced && (
            <>
              {[0, 1].map((i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-accent-500/40"
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: i * 1.1,
                    ease: 'easeOut',
                  }}
                />
              ))}
            </>
          )}
          <AnimatePresence mode="wait" initial={false}>
            {isPast ? (
              <motion.span
                key="check"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Check className="w-6 h-6 md:w-7 md:h-7" strokeWidth={3} />
              </motion.span>
            ) : Icon ? (
              <motion.span
                key="icon"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                <Icon className="w-6 h-6 md:w-7 md:h-7" />
              </motion.span>
            ) : null}
          </AnimatePresence>
        </motion.div>
        <span className="absolute -top-2 -left-3 md:-left-4 text-[10px] font-bold text-accent-700 tabular-nums tracking-[0.18em] bg-white px-1.5 py-0.5 rounded-md border border-accent-100 shadow-sm">
          {step.num}
        </span>
      </div>

      <motion.div
        animate={{ opacity: isPast || isCurrent ? 1 : 0.6 }}
        transition={{ duration: 0.4 }}
        className="flex-1 pb-14 md:pb-20"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent-700">
            {step.when}
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-accent-300/70 to-transparent" />
        </div>
        <p className="text-lg md:text-xl font-semibold text-slate-900 leading-snug mb-3 max-w-2xl">
          {step.what}
        </p>
        <div className="inline-flex items-start gap-2 text-sm text-slate-600 leading-relaxed max-w-2xl bg-cloud border border-slate-200 rounded-lg px-4 py-3">
          <Check
            className="w-4 h-4 text-accent-600 flex-none mt-0.5"
            strokeWidth={2.5}
          />
          <span>
            <span className="font-semibold text-slate-900">Recibes: </span>
            {step.receive}
          </span>
        </div>
      </motion.div>
    </motion.li>
  );
}

/**
 * Bloque 5 — Cómo trabajamos tu caso (5-6 pasos scroll-driven).
 *
 * Aesthetic: timeline vertical con discs azules pulsantes que se convierten
 * en checks al scrollear. Cada paso declara cuándo · qué hacemos · qué recibes
 * — la card de output explícita reduce la incertidumbre del trabajador.
 */
export function LaboralProcess({ config }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(-1);
  const proc = config.process;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 60%', 'end 50%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(
      proc.steps.length - 1,
      Math.floor(v * proc.steps.length),
    );
    setActiveIdx(idx);
  });

  return (
    <section ref={ref} className="section-padding bg-cloud relative overflow-hidden">
      <div className="container-main">
        <div className="max-w-3xl mb-14 md:mb-20">
          <Reveal from="up">
            <div className="eyebrow is-blue mb-4">
              Bloque 05 · Cómo llevamos tu caso
            </div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <AccentHeading className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-slate-900">
              {proc.h2}
            </AccentHeading>
          </Reveal>
          {proc.intro && (
            <Reveal from="up" delay={0.18}>
              <p className="mt-5 text-slate-600 leading-relaxed text-base md:text-lg">
                {proc.intro}
              </p>
            </Reveal>
          )}
        </div>

        <ol className="relative max-w-4xl">
          <motion.span
            aria-hidden
            style={
              reduced
                ? { transform: 'scaleY(1)' }
                : { scaleY: lineScaleY, transformOrigin: 'top' }
            }
            className="absolute left-7 md:left-8 top-3 bottom-3 w-px bg-gradient-to-b from-accent-500 via-accent-500 to-accent-300"
          />
          {proc.steps.map((step) => {
            const i = proc.steps.indexOf(step);
            const state: StepState =
              i < activeIdx ? 'past' : i === activeIdx ? 'current' : 'future';
            return (
              <StepItem
                key={step.num}
                step={step}
                state={state}
                reduced={reduced ?? false}
              />
            );
          })}
        </ol>

        <Reveal from="up" delay={0.2}>
          <div className="mt-12 pl-0 md:pl-24 flex flex-col sm:flex-row sm:items-center gap-4">
            <Magnetic strength={0.3}>
              <a
                href={waLink(proc.waMessage)}
                target="_blank"
                rel="noopener"
                className="btn-wa group/cta !py-3 !px-6"
              >
                <MessageCircle className="w-4 h-4" />
                Empezamos por el paso 1
                <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
            <span className="text-sm text-slate-500">
              Sin compromiso. Evaluamos tu caso antes de que decidas.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
