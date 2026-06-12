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
import {
  MessageCircle,
  CalendarCheck,
  FileText,
  Scale,
  Bell,
  Award,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';

interface Step {
  when: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const steps: Step[] = [
  {
    when: 'Hoy',
    title: 'Agendas tu consulta',
    description:
      'Por WhatsApp, formulario o teléfono. Te respondemos en menos de 24 horas hábiles con un horario disponible.',
    Icon: MessageCircle,
  },
  {
    when: 'Día 1',
    title: 'Conversamos tu caso, 60 minutos sin reloj',
    description:
      'Te escuchamos. Revisamos documentos y contexto. Identificamos qué plazos legales son críticos antes de tomar cualquier decisión.',
    Icon: CalendarCheck,
  },
  {
    when: 'Día 7',
    title: 'Recibes la estrategia y los honorarios por escrito',
    description:
      'Un documento con: qué haremos, en cuánto tiempo, cuánto cuesta y qué resultado realista esperar. Decides tú, sin presión.',
    Icon: FileText,
  },
  {
    when: 'Semanas 2 a 4',
    title: 'Iniciamos los trámites legales',
    description:
      'Demanda, querella o la acción que corresponda. Cada documento que firmamos en tu nombre te lo explicamos sin tecnicismos.',
    Icon: Scale,
  },
  {
    when: 'Durante todo el caso',
    title: 'Te informamos antes y después de cada audiencia',
    description:
      'Sabes cuándo, dónde, qué se va a discutir y cómo te afecta. Si algo cambia, te avisamos al tiro — no te enteras por terceros.',
    Icon: Bell,
  },
  {
    when: 'Al cierre',
    title: 'Resolución, fallos y archivos del caso',
    description:
      'Te entregamos copia de los fallos, certificados y todos los documentos. Quedamos disponibles para cualquier duda posterior.',
    Icon: Award,
  },
];

type StepState = 'future' | 'current' | 'past';

interface StepItemProps {
  step: Step;
  index: number;
  state: StepState;
  reduced: boolean;
}

function StepItem({ step, index, state, reduced }: StepItemProps) {
  const Icon = step.Icon;
  const isPast = state === 'past';
  const isCurrent = state === 'current';
  const isFuture = state === 'future';

  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex gap-5 md:gap-10 group/step"
    >
      {/* Disc */}
      <motion.div
        initial={reduced ? false : { scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
        className="flex-none relative z-10"
      >
        <motion.div
          animate={{
            backgroundColor: isFuture ? '#ffffff' : 'var(--color-accent-500)',
            borderColor: isFuture ? 'var(--color-slate-300)' : 'var(--color-accent-500)',
            color: isFuture ? 'var(--color-slate-400)' : '#ffffff',
            scale: isCurrent ? 1.08 : 1,
            boxShadow: isCurrent
              ? '0 0 0 6px rgba(44,102,156,0.18), 0 12px 28px -8px rgba(31,77,126,0.55)'
              : isPast
              ? '0 6px 18px -6px rgba(31,77,126,0.4)'
              : '0 4px 12px -4px rgba(15,23,42,0.08)',
          }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative w-7 h-7 md:w-14 md:h-14 rounded-full border-2 flex items-center justify-center"
        >
          {/* Icon — visible on future and current, swapped for check when past */}
          <AnimatePresence mode="wait" initial={false}>
            {isPast ? (
              <motion.span
                key="check"
                initial={reduced ? false : { scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 90 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="inline-flex"
              >
                <Check className="w-3.5 h-3.5 md:w-6 md:h-6" strokeWidth={3} />
              </motion.span>
            ) : (
              <motion.span
                key="icon"
                initial={reduced ? false : { scale: 0, rotate: 90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: -90 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="inline-flex"
              >
                <Icon className="w-3.5 h-3.5 md:w-6 md:h-6" />
              </motion.span>
            )}
          </AnimatePresence>

          {/* Pulse ring — only when current */}
          {isCurrent && !reduced && (
            <>
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full border-2 border-accent-500/50"
                initial={{ scale: 1, opacity: 0.7 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full border-2 border-accent-500/40"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{
                  duration: 1.8,
                  delay: 0.9,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            </>
          )}
        </motion.div>
      </motion.div>

      {/* Step content */}
      <motion.div
        animate={{
          opacity: isFuture ? 0.55 : 1,
          x: isCurrent ? 4 : 0,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 pt-0 md:pt-2"
      >
        <div className="flex items-center gap-3 mb-3">
          <motion.span
            animate={{
              color: isFuture ? 'var(--color-slate-400)' : 'var(--color-accent-600)',
            }}
            transition={{ duration: 0.45 }}
            className="text-[0.65rem] md:text-xs font-bold uppercase tracking-[0.12em]"
          >
            Paso {String(index + 1).padStart(2, '0')}
          </motion.span>
          <motion.span
            animate={{
              backgroundColor: isFuture
                ? 'rgba(44,102,156,0.18)'
                : 'rgba(44,102,156,0.55)',
              width: isCurrent ? 48 : 32,
            }}
            transition={{ duration: 0.45 }}
            className="h-px flex-none"
          />
          <motion.span
            animate={{
              color: isFuture ? 'var(--color-slate-400)' : 'var(--color-slate-700)',
            }}
            transition={{ duration: 0.45 }}
            className="text-[0.65rem] md:text-xs font-semibold uppercase tracking-wider"
          >
            {step.when}
          </motion.span>
        </div>
        <motion.h3
          animate={{
            color: isCurrent ? 'var(--color-accent-700)' : 'var(--color-slate-900)',
          }}
          transition={{ duration: 0.45 }}
          className="text-xl md:text-2xl font-semibold leading-snug mb-2"
        >
          {step.title}
        </motion.h3>
        <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
          {step.description}
        </p>
      </motion.div>
    </motion.li>
  );
}

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Track scroll progress through the timeline itself.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 60%', 'end 50%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Map scroll progress (0..1) to the index of the "current" step.
  // Before the timeline enters → -1 (all future).
  // While scrolling through → 0..N-1.
  // After exit → N-1 (all past + last current).
  const [activeIdx, setActiveIdx] = useState(-1);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v <= 0) {
      setActiveIdx(-1);
      return;
    }
    if (v >= 1) {
      setActiveIdx(steps.length); // all past
      return;
    }
    // Each step occupies an equal slice of the scroll range.
    const idx = Math.min(Math.floor(v * steps.length), steps.length - 1);
    setActiveIdx(idx);
  });

  const stateFor = (i: number): StepState => {
    if (reduced) return 'current'; // no scroll-driven state in reduced motion
    if (i < activeIdx) return 'past';
    if (i === activeIdx) return 'current';
    return 'future';
  };

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-cloud relative overflow-hidden"
    >
      {/* Subtle decorative blob */}
      <div
        aria-hidden
        className="absolute top-1/2 -right-32 w-[28rem] h-[28rem] bg-accent-100/40 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"
      />

      <div className="container-main relative z-10">
        {/* Header */}
        <Reveal className="max-w-3xl mb-14 md:mb-20">
          <div className="eyebrow is-blue mb-4">Cómo trabajamos contigo</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
            Sin sorpresas: así avanza tu caso,{' '}
            <span className="accent-italic text-accent-600 font-normal relative inline-block">
              paso a paso
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-20% 0px' }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.65, 0, 0.35, 1],
                }}
                style={{ originX: 0 }}
                className="absolute left-0 right-0 -bottom-1 h-[2px] bg-accent-500/60 rounded-full"
              />
            </span>
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Desde el primer contacto hasta el fallo del tribunal sabes, en cada momento, qué
            hace tu abogado, cuándo y cuánto cuesta.
          </p>
        </Reveal>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Background track (gray) */}
          <span
            aria-hidden
            className="absolute left-[13px] md:left-[27px] top-0 bottom-0 w-[2px] bg-slate-200 rounded-full"
          />
          {/* Filled track — scales with scroll */}
          <motion.span
            aria-hidden
            style={
              reduced
                ? { transformOrigin: 'top' }
                : { scaleY: lineScaleY, transformOrigin: 'top' }
            }
            className="absolute left-[13px] md:left-[27px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-500 via-accent-500 to-accent-300 rounded-full will-change-transform"
          />

          <ul className="space-y-12 md:space-y-16">
            {steps.map((step, i) => (
              <StepItem
                key={step.title}
                step={step}
                index={i}
                state={stateFor(i)}
                reduced={!!reduced}
              />
            ))}
          </ul>
        </div>

        {/* Final CTA */}
        <Reveal className="mt-16 md:mt-20 text-center" delay={0.15}>
          <p className="text-slate-600 mb-5 text-base md:text-lg">
            Cuando estés listo, empezamos por el{' '}
            <span className="font-semibold text-slate-900">paso 1</span>.
          </p>
          <Magnetic strength={0.3}>
            <a
              href="#contacto"
              className="btn-primary group/cta relative overflow-hidden inline-flex"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                Agenda tu consulta
                <motion.span
                  animate={reduced ? undefined : { x: [0, 4, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="inline-flex"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </span>
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/cta:translate-x-full transition-transform duration-700"
              />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
