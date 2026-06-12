'use client';

import Link from 'next/link';
import { Check, MessageCircle, ArrowRight, Star } from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { useRef, useState } from 'react';
import { SplitText } from '@/components/ui/motion/SplitText';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { DrawCheck } from '@/components/ui/motion/DrawCheck';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';

const bullets = [
  'Tu caso revisado por un abogado especializado en el área',
  'Honorarios, plazos y etapas definidas antes de empezar el trabajo',
  'Equipo con presencia diaria en los tribunales de Atacama',
];

const fields: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 1.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [focused, setFocused] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const blobScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const formY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      className="relative pt-28 md:pt-32 pb-20 md:pb-28 bg-gradient-to-b from-cloud to-white overflow-hidden"
    >
      {/* Decorative parallax blob */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blobY, scale: blobScale }}
        className="absolute top-20 right-0 w-[40rem] h-[40rem] bg-gold-100/60 rounded-full blur-3xl -z-0 translate-x-1/3 will-change-transform"
      />
      {/* Secondary subtle blob, drifts the other way */}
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
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-slate-200/40 rounded-full blur-3xl -z-0 -translate-x-1/2"
      />

      <div className="container-main relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT — copy + CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-700 mb-6 shadow-sm"
            >
              <span className="relative flex w-1.5 h-1.5">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"
                  style={{ animation: reduced ? undefined : 'ping 1.6s cubic-bezier(0,0,0.2,1) infinite' }}
                />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
              </span>
              Atención inmediata · Copiapó, Atacama
            </motion.div>

            <h1 className="font-display text-[2rem] sm:text-[2.5rem] md:text-[3.25rem] lg:text-[3.75rem] leading-[1.05] tracking-[-0.025em] font-semibold text-slate-900">
              <SplitText
                immediate
                delay={0.15}
                stagger={0.05}
                duration={0.75}
              >
                Abogados en Copiapó con más de
              </SplitText>{' '}
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="accent-italic text-gold-600 font-normal inline-block relative"
              >
                1.000 casos resueltos
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 1.35, ease: [0.65, 0, 0.35, 1] }}
                  style={{ originX: 0 }}
                  className="absolute left-0 right-0 -bottom-1 h-[3px] bg-gold-500/60 rounded-full"
                />
              </motion.span>{' '}
              <SplitText immediate delay={0.95} stagger={0.04} duration={0.75}>
                en la Región de Atacama
              </SplitText>
            </h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              Derecho Laboral, Penal, Tributario, Civil y de Familia ante los tribunales de Copiapó y Atacama.
              Te explicamos qué hacer, cuánto demora y cuánto cuesta antes de que tomes cualquier decisión.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.3}>
                <Link href="#contacto" className="btn-primary group/cta relative overflow-hidden">
                  <span className="relative z-10 inline-flex items-center gap-2">
                    Agenda tu consulta
                    <motion.span
                      animate={reduced ? undefined : { x: [0, 4, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/cta:translate-x-full transition-transform duration-700"
                  />
                </Link>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href="https://wa.me/56955391302?text=Hola,%20necesito%20asesor%C3%ADa%20legal."
                  target="_blank"
                  rel="noopener"
                  className="btn-wa"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </Magnetic>
            </motion.div>

            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 1.65 } },
              }}
              className="mt-8 space-y-2.5 max-w-xl"
            >
              {bullets.map((b, i) => (
                <motion.li
                  key={b}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="flex items-center gap-2.5 text-sm text-slate-700"
                >
                  <DrawCheck
                    className="w-4 h-4 text-gold-600 flex-none"
                    delay={1.75 + i * 0.1}
                    duration={0.5}
                  />
                  {b}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* RIGHT — form */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={reduced ? undefined : { y: formY }}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={reduced ? undefined : { y: -4 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative bg-white rounded-2xl border border-slate-200 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.18)] p-6 md:p-8 will-change-transform overflow-hidden"
            >
              <BorderDraw radius={16} color="var(--color-gold-500)" delay={1.2} duration={1.6} opacity={0.55} />
              {/* Decorative gradient ring on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-gold-300/0 via-gold-300/0 to-gold-500/0 hover:from-gold-300/40 hover:to-gold-500/20 transition-all duration-500 -z-10"
              />

              <div className="flex items-start justify-between mb-6">
                <div>
                  <motion.h2
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.95 }}
                    className="font-semibold text-xl text-slate-900"
                  >
                    Cuéntanos tu caso
                  </motion.h2>
                  <motion.p
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 1.05 }}
                    className="text-sm text-slate-500 mt-1"
                  >
                    Te respondemos en menos de 24 h
                  </motion.p>
                </div>
                <motion.span
                  initial={reduced ? false : { opacity: 0, scale: 0.6, rotate: -20 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, delay: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="chip chip-success"
                >
                  <Check className="w-3 h-3" /> Confidencial</motion.span>
              </div>

              <form className="space-y-4">
                {[
                  { label: 'Nombre completo', id: 'name', type: 'text', placeholder: 'Tu nombre' },
                ].map((f, i) => (
                  <motion.div
                    key={f.id}
                    custom={i}
                    variants={fields}
                    initial="hidden"
                    animate="visible"
                    className="relative"
                  >
                    <label className="field-label">{f.label}</label>
                    <input
                      type={f.type}
                      className="field"
                      placeholder={f.placeholder}
                      onFocus={() => setFocused(f.id)}
                      onBlur={() => setFocused(null)}
                    />
                    {focused === f.id && !reduced && (
                      <motion.span
                        layoutId="hero-field-glow"
                        className="absolute -inset-px rounded-[0.625rem] pointer-events-none"
                        style={{
                          boxShadow: '0 0 0 3px rgba(201, 161, 74, 0.18)',
                          border: '1px solid var(--color-gold-500)',
                        }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                  </motion.div>
                ))}

                <motion.div
                  custom={1}
                  variants={fields}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-2 gap-3"
                >
                  {[
                    { id: 'phone', label: 'Teléfono', type: 'tel', placeholder: '+56 9 ...' },
                    { id: 'email', label: 'Correo', type: 'email', placeholder: 'tu@correo.cl' },
                  ].map((f) => (
                    <div key={f.id} className="relative">
                      <label className="field-label">{f.label}</label>
                      <input
                        type={f.type}
                        className="field"
                        placeholder={f.placeholder}
                        onFocus={() => setFocused(f.id)}
                        onBlur={() => setFocused(null)}
                      />
                      {focused === f.id && !reduced && (
                        <motion.span
                          layoutId="hero-field-glow"
                          className="absolute -inset-px rounded-[0.625rem] pointer-events-none"
                          style={{
                            boxShadow: '0 0 0 3px rgba(201, 161, 74, 0.18)',
                            border: '1px solid var(--color-gold-500)',
                          }}
                          transition={{ duration: 0.25 }}
                        />
                      )}
                    </div>
                  ))}
                </motion.div>

                <motion.div custom={2} variants={fields} initial="hidden" animate="visible" className="relative">
                  <label className="field-label">Área legal</label>
                  <select
                    className="field"
                    defaultValue=""
                    onFocus={() => setFocused('area')}
                    onBlur={() => setFocused(null)}
                  >
                    <option value="" disabled>
                      Seleccione un área
                    </option>
                    <option>Derecho laboral</option>
                    <option>Derecho penal</option>
                    <option>Derecho tributario</option>
                    <option>Derecho civil</option>
                    <option>Derecho de familia</option>
                  </select>
                  {focused === 'area' && !reduced && (
                    <motion.span
                      layoutId="hero-field-glow"
                      className="absolute -inset-px rounded-[0.625rem] pointer-events-none"
                      style={{
                        boxShadow: '0 0 0 3px rgba(201, 161, 74, 0.18)',
                        border: '1px solid var(--color-gold-500)',
                      }}
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </motion.div>

                <motion.div custom={3} variants={fields} initial="hidden" animate="visible" className="relative">
                  <label className="field-label">Descripción breve</label>
                  <textarea
                    rows={3}
                    className="field resize-none"
                    placeholder="Cuéntanos brevemente tu caso..."
                    onFocus={() => setFocused('desc')}
                    onBlur={() => setFocused(null)}
                  />
                  {focused === 'desc' && !reduced && (
                    <motion.span
                      layoutId="hero-field-glow"
                      className="absolute -inset-px rounded-[0.625rem] pointer-events-none"
                      style={{
                        boxShadow: '0 0 0 3px rgba(201, 161, 74, 0.18)',
                        border: '1px solid var(--color-gold-500)',
                      }}
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </motion.div>

                <motion.button
                  custom={4}
                  variants={fields}
                  initial="hidden"
                  animate="visible"
                  whileHover={reduced ? undefined : { scale: 1.01 }}
                  whileTap={reduced ? undefined : { scale: 0.985 }}
                  type="submit"
                  className="btn-primary w-full group/sub relative overflow-hidden"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    Agenda tu consulta
                    <ArrowRight className="w-4 h-4 group-hover/sub:translate-x-1 transition-transform" />
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/sub:translate-x-full transition-transform duration-700"
                  />
                </motion.button>
              </form>

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.6 }}
                className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500"
              >
                <span className="flex items-center gap-1">
                  <motion.span
                    animate={
                      reduced
                        ? undefined
                        : { rotate: [0, -8, 8, -4, 0], scale: [1, 1.1, 1, 1.08, 1] }
                    }
                    transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 3 }}
                    className="inline-flex"
                  >
                    <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                  </motion.span>
                  4.9 · 230+ reseñas
                </span>
                <span>Datos protegidos</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
