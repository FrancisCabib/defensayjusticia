'use client';

import Link from 'next/link';
import {
  Briefcase,
  Scale,
  Calculator,
  Users,
  FileText,
  ArrowRight,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type TargetAndTransition,
} from 'framer-motion';
import { useRef, useState } from 'react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import { Spotlight } from '@/components/ui/motion/Spotlight';
import { InertiaGrid } from '@/components/ui/motion/InertiaGrid';

interface Service {
  Icon: LucideIcon;
  title: string;
  description: string;
  examples: string[];
  cta: string;
  href: string;
  stat: string;
  /** Idle micro-animation for the icon. */
  iconLoop: TargetAndTransition;
}

const services: Service[] = [
  {
    Icon: Briefcase,
    title: 'Abogado Laboral en Copiapó',
    description:
      '¿Te despidieron sin causa, no te pagaron el finiquito o sufres acoso laboral? Llevamos tu caso al tribunal del Trabajo de Atacama.',
    examples: ['Despido injustificado', 'Nulidad del despido', 'Tutela laboral', 'Acoso laboral'],
    cta: 'Ver soluciones laborales',
    href: '/derecho-laboral',
    stat: '180+ casos · 2024',
    iconLoop: {
      y: [0, -2, 0],
      rotate: [0, -3, 0, 3, 0],
      transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
    },
  },
  {
    Icon: Scale,
    title: 'Abogado Penalista en Copiapó',
    description:
      '¿Te detuvieron, eres imputado o fuiste víctima de un delito? Defensa penal urgente ante el Juzgado de Garantía de Copiapó.',
    examples: ['Detenciones', 'Delitos contra la propiedad', 'Querellas'],
    cta: 'Ver defensa penal',
    href: '/derecho-penal',
    stat: '94% favorables',
    iconLoop: {
      rotate: [0, 8, -8, 0],
      transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
    },
  },
  {
    Icon: Calculator,
    title: 'Abogado Tributario en Copiapó',
    description:
      '¿Te llegó una citación del SII, una fiscalización o una liquidación? Frenamos los recargos y armamos tu defensa.',
    examples: ['Citaciones SII', 'Prescripción tributaria', 'Liquidaciones mal calculadas'],
    cta: 'Ver defensa tributaria',
    href: '/derecho-tributario',
    stat: 'Rebajas hasta 92%',
    iconLoop: {
      scale: [1, 1.06, 1],
      transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
    },
  },
  {
    Icon: FileText,
    title: 'Abogado Civil en Copiapó',
    description:
      '¿Tienes una herencia que tramitar, un arriendo en disputa o una deuda que cobrar? Te representamos ante los Juzgados Civiles.',
    examples: ['Juicios ejecutivos', 'Herencias y posesión efectiva', 'Juicios de arriendo'],
    cta: 'Ver soluciones civiles',
    href: '/derecho-civil',
    stat: 'Honorarios fijos',
    iconLoop: {
      rotate: [0, -4, 0],
      y: [0, -1, 0],
      transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
    },
  },
  {
    Icon: Users,
    title: 'Abogado de Familia en Copiapó',
    description:
      '¿Necesitas demandar pensión de alimentos, tramitar un divorcio o denunciar violencia intrafamiliar? Te acompañamos en cada audiencia.',
    examples: ['Pensión de alimentos', 'Divorcio', 'Cuidado personal', 'VIF'],
    cta: 'Ver apoyo familiar',
    href: '/derecho-familiar',
    stat: 'Audiencias <30 días',
    iconLoop: {
      scale: [1, 1.04, 1, 1.04, 1],
      transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
    },
  },
];

interface CardProps {
  s: Service;
  index: number;
  hoveredIdx: number | null;
  setHoveredIdx: (idx: number | null) => void;
}

function ServiceCard({ s, index, hoveredIdx, setHoveredIdx }: CardProps) {
  const Icon = s.Icon;
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isOther = hoveredIdx !== null && hoveredIdx !== index;
  const isHovered = hoveredIdx === index;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 220, damping: 24, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 220, damping: 24, mass: 0.4 });

  const rotateX = useTransform(sy, [0, 1], [4, -4]);
  const rotateY = useTransform(sx, [0, 1], [-4, 4]);
  const glowX = useTransform(sx, [0, 1], ['0%', '100%']);
  const glowY = useTransform(sy, [0, 1], ['0%', '100%']);
  const glow = useTransform(
    [glowX, glowY] as never,
    ([gx, gy]: [string, string]) =>
      `radial-gradient(420px circle at ${gx} ${gy}, rgba(44,102,156,0.18), transparent 55%)`
  );

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setHoveredIdx(null);
  };

  return (
    <motion.article
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseEnter={() => setHoveredIdx(index)}
      onMouseLeave={onLeave}
      animate={{
        opacity: isOther ? 0.42 : 1,
        scale: isOther ? 0.97 : isHovered ? 1.015 : 1,
      }}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              transformPerspective: 1200,
            }
      }
      className="card p-7 flex flex-col relative overflow-hidden group/svc h-full"
    >
      <BorderDraw radius={16} delay={0.2} duration={1.3} opacity={0.35} />

      {/* Faded background icon — area identity */}
      <Icon
        aria-hidden
        className="absolute -bottom-8 -right-8 w-40 h-40 text-slate-100 pointer-events-none -z-0"
        strokeWidth={1}
      />

      {/* Cursor-tracked gold glow */}
      <motion.span
        aria-hidden
        style={reduced ? undefined : { background: glow }}
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/svc:opacity-100 transition-opacity duration-500"
      />

      {/* Stat chip — top right */}
      <motion.span
        initial={reduced ? false : { opacity: 0, x: 8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.55, delay: index * 0.08 + 0.4 }}
        className="absolute top-5 right-5 inline-flex items-center gap-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent-700 bg-accent-50 border border-accent-100 px-2 py-1 rounded-full z-10"
      >
        <TrendingUp className="w-3 h-3" />
        {s.stat}
      </motion.span>

      <motion.div
        animate={reduced ? undefined : s.iconLoop}
        className="w-12 h-12 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-5 relative z-10"
      >
        <Icon className="w-5 h-5" />
        <span
          aria-hidden
          className="absolute inset-0 rounded-xl bg-accent-500/0 group-hover/svc:bg-accent-500/10 transition-colors duration-500"
        />
      </motion.div>

      <h3 className="text-xl font-semibold text-slate-900 mb-3 leading-snug relative z-10">
        {s.title}
      </h3>
      <p className="text-sm text-slate-600 leading-relaxed mb-5 relative z-10">{s.description}</p>

      <ul className="space-y-1.5 mb-6 flex-1 relative z-10">
        {s.examples.map((ex, i) => (
          <motion.li
            key={ex}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="text-sm flex items-center gap-2 text-slate-700"
          >
            <span className="block w-1 h-1 rounded-full bg-accent-500" />
            {ex}
          </motion.li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-3 pt-5 border-t border-slate-100 relative z-10">
        <Link
          href={s.href}
          className="text-sm font-semibold inline-flex items-center gap-1 text-slate-900 hover:text-accent-600 group/cta"
        >
          {s.cta}
          <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-1 transition-transform" />
        </Link>
        <Link
          href="#contacto"
          className="text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap"
        >
          Agendar →
        </Link>
      </div>
    </motion.article>
  );
}

export function ServicesGrid() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="servicios" className="section-padding bg-white">
      <div className="container-main">
        <Reveal from="up" className="max-w-3xl mb-12 md:mb-16">
          <div className="eyebrow is-blue mb-4">Áreas de práctica</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
            ¿Cuál es tu{' '}
            <span className="accent-italic text-accent-600 font-normal">problema legal</span>{' '}
            en Copiapó?
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Elige el área y te explicamos cómo se resuelve un caso como el tuyo en los tribunales de Atacama.
          </p>
        </Reveal>

        <InertiaGrid
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          liftMax={8}
          influence={320}
        >
          {services.map((s, i) => (
            <ServiceCard
              key={s.title}
              s={s}
              index={i}
              hoveredIdx={hoveredIdx}
              setHoveredIdx={setHoveredIdx}
            />
          ))}

          {/* Dark CTA card (6th slot) */}
          <motion.article
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{
              duration: 0.7,
              delay: services.length * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseEnter={() => setHoveredIdx(services.length)}
            onMouseLeave={() => setHoveredIdx(null)}
            animate={{
              opacity:
                hoveredIdx !== null && hoveredIdx !== services.length ? 0.42 : 1,
              scale:
                hoveredIdx !== null && hoveredIdx !== services.length
                  ? 0.97
                  : hoveredIdx === services.length
                  ? 1.015
                  : 1,
              y: hoveredIdx === services.length ? -4 : 0,
            }}
            className="card p-7 flex flex-col bg-slate-900 text-white !border-slate-900 hover:!border-gold-500 relative overflow-hidden h-full group/dark"
          >
            <Spotlight size={360} color="rgba(201,161,74,0.22)" />
            <motion.span
              aria-hidden
              className="absolute -top-1/2 -left-1/4 w-[200%] h-[200%] opacity-0 group-hover/dark:opacity-60 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(201,161,74,0.25) 30deg, transparent 90deg, transparent 270deg, rgba(201,161,74,0.15) 330deg, transparent 360deg)',
              }}
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />

            <motion.div
              whileHover={reduced ? undefined : { scale: 1.1, rotate: 12 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
              className="w-12 h-12 rounded-xl bg-white/10 text-gold-300 flex items-center justify-center mb-5 relative z-10"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3 leading-snug relative z-10">
              ¿Tu caso es otro?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-5 relative z-10">
              Evaluamos cualquier consulta legal con honorarios cerrados desde el inicio. Si no es nuestra área, te derivamos a un colega de confianza.
            </p>
            <ul className="space-y-1.5 mb-6 flex-1 relative z-10">
              {[
                'Honorarios definidos antes de empezar',
                'Respuesta en menos de 24 horas',
                'Derivación si corresponde',
              ].map((ex) => (
                <li key={ex} className="text-sm flex items-center gap-2 text-slate-300">
                  <span className="block w-1 h-1 rounded-full bg-gold-300" />
                  {ex}
                </li>
              ))}
            </ul>
            <div className="pt-5 border-t border-white/10 relative z-10">
              <Link
                href="#contacto"
                className="text-sm font-semibold inline-flex items-center gap-1 text-gold-300 hover:text-gold-100 group/cta"
              >
                Agenda tu consulta
                <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.article>
        </InertiaGrid>
      </div>
    </section>
  );
}
