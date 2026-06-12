'use client';

import { Star, Quote } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';

interface Testimonial {
  name: string;
  case: string;
  area: string;
  rating: number;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'María Rojas',
    case: 'Nulidad de despido',
    area: 'Laboral',
    rating: 5,
    quote:
      'Me despidieron volviendo de licencia. En 8 meses recuperé mi sueldo completo y una indemnización que jamás imaginé.',
  },
  {
    name: 'Juan Castro',
    case: 'Defensa penal',
    area: 'Penal',
    rating: 5,
    quote:
      'Estuve formalizado por un delito que no cometí. La estrategia fue clara desde el primer día. Hoy mi causa está sobreseída.',
  },
  {
    name: 'Carla Pérez',
    case: 'Reclamo tributario',
    area: 'Tributario',
    rating: 5,
    quote:
      'El SII me liquidó por más de 50 millones. Pensé que era el fin de mi pyme. Lo resolvieron con una rebaja del 92%.',
  },
  {
    name: 'Alejandra Silva',
    case: 'Pensión de alimentos',
    area: 'Familia',
    rating: 5,
    quote:
      'Dos años persiguiendo una pensión que nunca llegaba. Me explicaron paso a paso. Hoy mis hijos tienen lo que les corresponde.',
  },
];

export function TestimonialsSection() {
  const reduced = useReducedMotion();

  return (
    <section className="section-padding bg-cloud">
      <div className="container-main">
        <Reveal className="max-w-3xl mb-12 md:mb-16">
          <div className="eyebrow is-blue mb-4">Testimonios</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
            Casos reales resueltos en{' '}
            <span className="accent-italic text-accent-600 font-normal relative inline-block">
              Copiapó
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-20% 0px' }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
                style={{ originX: 0 }}
                className="absolute left-0 right-0 -bottom-1 h-[2px] bg-accent-500/60 rounded-full"
              />
            </span>{' '}
            y Atacama
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Casos de derecho laboral, penal, tributario y de familia que llevamos a término en la Región de Atacama.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -90 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: '-15% 0px' }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 16,
                    delay: 0.6 + (i - 1) * 0.08,
                  }}
                  className="inline-flex"
                >
                  <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
                </motion.span>
              ))}
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.4 }}
              className="text-sm font-semibold text-slate-900"
            >
              4.9 / 5
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.1, duration: 0.4 }}
              className="text-sm text-slate-500"
            >
              · basado en 230+ reseñas en Google
            </motion.span>
          </div>
        </Reveal>

        <RevealStagger stagger={0.1} className="grid md:grid-cols-2 gap-5 mb-10">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <motion.div
                whileHover={reduced ? undefined : { y: -4 }}
                transition={{ duration: 0.3 }}
                className="card p-7 relative overflow-hidden group/quote h-full"
              >
                <BorderDraw radius={16} delay={0.25} duration={1.3} opacity={0.4} />
                {/* Large floating quote watermark */}
                <motion.span
                  aria-hidden
                  initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
                  whileInView={{ opacity: 0.07, scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: '-15% 0px' }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="absolute -top-2 -right-2 text-[8rem] leading-none font-serif text-slate-900 select-none pointer-events-none"
                >
                  &ldquo;
                </motion.span>

                <div className="flex items-start justify-between mb-4 relative">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-15% 0px' }}
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 16,
                          delay: 0.3 + i * 0.06,
                        }}
                        className="inline-flex"
                      >
                        <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
                      </motion.span>
                    ))}
                  </div>
                  <motion.span
                    animate={
                      reduced
                        ? undefined
                        : { y: [0, -3, 0], rotate: [0, 2, 0] }
                    }
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-slate-300 group-hover/quote:text-accent-500 transition-colors"
                  >
                    <Quote className="w-5 h-5" />
                  </motion.span>
                </div>
                <p className="text-slate-700 text-base leading-relaxed mb-6 relative">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-5 border-t border-slate-100 flex items-center justify-between relative">
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.case}</div>
                  </div>
                  <span className="chip chip-blue">{t.area}</span>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </RevealStagger>

        <Reveal className="flex justify-center" delay={0.2}>
          <Magnetic strength={0.25}>
            <a
              href="https://www.google.com/search?q=defensa+y+justicia+copiap%C3%B3+rese%C3%B1as"
              target="_blank"
              rel="noopener"
              className="btn-secondary group/cta"
            >
              Ver todas las reseñas en Google
              <motion.span
                animate={
                  reduced
                    ? undefined
                    : { rotate: [0, 15, -10, 0], scale: [1, 1.15, 1] }
                }
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2 }}
                className="inline-flex"
              >
                <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
              </motion.span>
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
