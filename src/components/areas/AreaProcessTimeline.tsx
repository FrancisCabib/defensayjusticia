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
import { waLink } from '@/lib/wa';
import type { AreaConfig, ProcessStep } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

type StepState = 'future' | 'current' | 'past';

interface StepItemProps {
  step: ProcessStep;
  index: number;
  state: StepState;
  reduced: boolean;
}

function StepItem({ step, index, state, reduced }: StepItemProps) {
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
          className={`relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-500 ${
            isPast || isCurrent
              ? 'bg-accent-500 text-white shadow-[0_0_20px_rgba(44,102,156,0.4)]'
              : 'bg-white border-2 border-slate-200 text-slate-400'
          }`}
        >
          {/* Pulse rings on current */}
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
                <Check className="w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
              </motion.span>
            ) : (
              <motion.span
                key="icon"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                <Icon className="w-5 h-5 md:w-6 md:h-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
        <span className="absolute -top-3 -left-2 text-xs font-bold text-accent-600 tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <motion.div
        animate={{ opacity: isPast || isCurrent ? 1 : 0.55 }}
        transition={{ duration: 0.4 }}
        className="flex-1 pb-12 md:pb-16"
      >
        <div className="text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2">
          {step.when}
        </div>
        <h3 className="text-lg md:text-xl font-semibold text-slate-900 leading-snug mb-2">
          {step.title}
        </h3>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">
          {step.description}
        </p>
      </motion.div>
    </motion.li>
  );
}

/**
 * Bloque 4 — Process Timeline parametrizado por área.
 * Si `area.process` no está definido, no renderiza nada (el padre puede caer al
 * `ProcessTimeline` genérico del home si quiere fallback).
 */
export function AreaProcessTimeline({ area }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(-1);
  const proc = area.process;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 60%', 'end 50%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!proc) return;
    const idx = Math.min(
      proc.steps.length - 1,
      Math.floor(v * proc.steps.length)
    );
    setActiveIdx(idx);
  });

  if (!proc) return null;

  return (
    <section ref={ref} className="section-padding bg-cloud relative overflow-hidden">
      <div className="container-main">
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal from="up">
            <div className="eyebrow is-blue mb-4">{proc.eyebrow}</div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              {proc.title}{' '}
              <span className="accent-italic text-accent-600 font-normal relative inline-block">
                {proc.titleAccent}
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
              {proc.titleEnd ? ` ${proc.titleEnd}` : ''}
            </h2>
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
          {/* Vertical line */}
          <motion.span
            aria-hidden
            style={
              reduced
                ? { transform: 'scaleY(1)' }
                : { scaleY: lineScaleY, transformOrigin: 'top' }
            }
            className="absolute left-6 md:left-7 top-3 bottom-3 w-px bg-gradient-to-b from-accent-500 via-accent-500 to-accent-300"
          />
          {proc.steps.map((step, i) => {
            const state: StepState =
              i < activeIdx ? 'past' : i === activeIdx ? 'current' : 'future';
            return (
              <StepItem
                key={step.title}
                step={step}
                index={i}
                state={state}
                reduced={reduced ?? false}
              />
            );
          })}
        </ol>

        <Reveal from="up" delay={0.2}>
          <div className="mt-10 pl-0 md:pl-24 flex flex-col sm:flex-row sm:items-center gap-4">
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
              Sin compromiso. Revisamos tu caso antes de que decidas.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
