'use client';

import { ArrowRight, Scale, MapPin } from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef } from 'react';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { SlotCounter } from '@/components/ui/motion/SlotCounter';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { Spotlight } from '@/components/ui/motion/Spotlight';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';

const tribunals = [
  'Juzgado de Garantía',
  'Tribunal Oral en lo Penal',
  'Tribunal de Familia',
  'Juzgado de Letras del Trabajo',
  'Tribunal Tributario y Aduanero',
  'Corte de Apelaciones',
  'Corte Suprema',
];

const metrics = [
  { num: '5', label: 'Áreas de práctica' },
  { num: '20+', label: 'Años de experiencia' },
  { num: '7', label: 'Abogados especializados' },
];

export function CredentialsSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const blob1Y = useTransform(scrollYProgress, [0, 1], [-60, 90]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [80, -70]);

  return (
    <section
      ref={ref}
      className="section-padding bg-slate-900 text-white relative overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blob1Y }}
        className="absolute -top-32 -right-32 w-[40rem] h-[40rem] bg-gold-500/10 rounded-full blur-3xl will-change-transform"
      />
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blob2Y }}
        className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gold-500/5 rounded-full blur-3xl will-change-transform"
      />

      {/* Subtle grid pattern overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container-main relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <Reveal from="up">
              <div className="eyebrow !text-gold-300 mb-5">Credenciales</div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <h2 className="text-white text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
                Presencia diaria en los tribunales de{' '}
                <span className="accent-italic text-gold-300 font-normal relative inline-block">
                  Copiapó
                  <motion.span
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-20% 0px' }}
                    transition={{ duration: 0.8, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
                    style={{ originX: 0 }}
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gold-300/60 rounded-full"
                  />
                </span>{' '}
                y la Región de Atacama
              </h2>
            </Reveal>

            <div className="mt-8 space-y-5 text-slate-300 leading-relaxed text-base md:text-lg">
              <Reveal from="up" delay={0.18}>
                <p>
                  Defensa y Justicia es un estudio jurídico de Copiapó con presencia diaria en
                  los tribunales de la Región de Atacama.
                </p>
              </Reveal>
              <Reveal from="up" delay={0.26}>
                <p>
                  Contamos con un equipo multidisciplinario de abogados especialistas en derecho
                  penal, tributario, civil, de familia y laboral. Entre ellos, un{' '}
                  <span className="text-white font-medium">ex detective de la Policía de Investigaciones de Chile con más de 20 años de trayectoria en investigación criminal</span>
                  {' '}—con experiencia en delitos económicos, narcotráfico, delitos sexuales y
                  delitos de alta complejidad como robos o delitos violentos—. Eso nos permite
                  anticipar la estrategia de la contraparte y reunir pruebas que otros estudios
                  pasan por alto.
                </p>
              </Reveal>
            </div>

            <Reveal from="up" delay={0.36}>
              <Magnetic strength={0.3}>
                <a
                  href="#contacto"
                  className="btn-primary mt-8 inline-flex !bg-gold-500 !border-gold-500 hover:!bg-white hover:!text-slate-900 group/cta relative overflow-hidden"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    Agenda tu consulta
                    <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/cta:translate-x-full transition-transform duration-700"
                  />
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <Reveal
            from="right"
            distance={36}
            delay={0.2}
            as="aside"
            className="lg:col-span-5"
          >
            <motion.aside
              whileHover={reduced ? undefined : { y: -3 }}
              transition={{ duration: 0.3 }}
              className="bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl p-7 backdrop-blur-sm relative overflow-hidden"
            >
              {/* Cursor-tracked gold spotlight */}
              <Spotlight size={420} color="rgba(227,199,133,0.18)" />
              <BorderDraw radius={16} color="rgba(227,199,133,0.55)" delay={0.4} duration={1.6} opacity={0.7} />
              {!reduced && (
                <motion.span
                  aria-hidden
                  className="absolute -inset-px rounded-2xl pointer-events-none overflow-hidden"
                >
                  <motion.span
                    className="absolute top-0 -left-1/2 w-1/2 h-full"
                    style={{
                      background:
                        'linear-gradient(120deg, rgba(201,161,74,0) 0%, rgba(201,161,74,0.18) 50%, rgba(201,161,74,0) 100%)',
                    }}
                    animate={{ x: ['0%', '300%'] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'linear',
                      repeatDelay: 1.5,
                    }}
                  />
                </motion.span>
              )}
              <div className="flex items-center gap-2 text-gold-300 mb-5 relative">
                <motion.span
                  animate={reduced ? undefined : { rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                  className="inline-flex"
                >
                  <Scale className="w-4 h-4" />
                </motion.span>
                <span className="text-xs font-semibold uppercase tracking-wider">Tribunales en los que litigamos</span>
              </div>
              <RevealStagger as="ul" stagger={0.08} className="space-y-3">
                {tribunals.map((t) => (
                  <StaggerItem
                    as="li"
                    key={t}
                    className="flex items-start gap-3 text-slate-200"
                    from="left"
                    distance={16}
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-15% 0px' }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className="block w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 flex-none"
                    />
                    <span className="leading-snug">{t}</span>
                  </StaggerItem>
                ))}
              </RevealStagger>
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400 relative">
                <MapPin className="w-3.5 h-3.5" />
                Mackenna #254, Copiapó, Atacama
              </div>
            </motion.aside>
          </Reveal>
        </div>

        {/* Métricas — 4 números destacados con counter animado */}
        <RevealStagger
          stagger={0.12}
          className="grid grid-cols-3 gap-6 lg:gap-8 pt-10 border-t border-white/10"
        >
          {metrics.map((m) => (
            <StaggerItem key={m.label} className="group/metric">
              <div className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-none mb-3 tracking-tight tabular-nums">
                <SlotCounter value={m.num} duration={1.6} />
              </div>
              <div className="text-sm md:text-base text-slate-400 relative inline-block">
                {m.label}
                <span
                  aria-hidden
                  className="absolute left-0 -bottom-1 h-[1.5px] w-full bg-gold-400/0 group-hover/metric:bg-gold-400/80 scale-x-0 group-hover/metric:scale-x-100 origin-left transition-all duration-500"
                />
              </div>
            </StaggerItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
