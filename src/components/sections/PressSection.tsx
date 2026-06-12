'use client';

import { Play, Mic, Building2, ArrowRight } from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { PulseRing } from '@/components/ui/motion/PulseRing';
import { MaskReveal } from '@/components/ui/motion/MaskReveal';

export function PressSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      id="prensa"
      ref={ref}
      className="section-padding bg-white relative overflow-hidden"
    >
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Texto */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Reveal>
              <div className="eyebrow is-blue mb-4">Prensa</div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
                Defensa &amp; Justicia en los medios de{' '}
                <span className="accent-italic text-accent-600 font-normal relative inline-block">
                  Atacama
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
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                La Seremi de Economía de Atacama nos invitó al programa{' '}
                <span className="text-slate-900 font-semibold">Voces de Emprendimiento</span> para
                conversar sobre acceso a la justicia, derechos laborales y el rol del abogado en
                la región.
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                {[
                  { Icon: Building2, label: 'Seremi de Economía' },
                  { Icon: Mic, label: 'Voces de Emprendimiento' },
                  { Icon: null, label: 'Región de Atacama' },
                ].map((c, i) => (
                  <motion.span
                    key={c.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-15% 0px' }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 20,
                      delay: 0.4 + i * 0.08,
                    }}
                    whileHover={reduced ? undefined : { y: -2, scale: 1.04 }}
                    className="chip"
                  >
                    {c.Icon && <c.Icon className="w-3.5 h-3.5" />}
                    {c.label}
                  </motion.span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <Magnetic strength={0.3}>
                <a href="#" className="btn-primary mt-8 inline-flex group/cta relative overflow-hidden">
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <motion.span
                      animate={reduced ? undefined : { scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex"
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </motion.span>
                    Ver entrevista completa
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/cta:translate-x-full transition-transform duration-700"
                  />
                </a>
              </Magnetic>
            </Reveal>
          </div>

          {/* Card visual de entrevista */}
          <Reveal
            from="right"
            distance={36}
            delay={0.15}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative group cursor-pointer">
              <motion.div
                whileHover={reduced ? undefined : { y: -4, rotate: -0.4 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 will-change-transform"
              >
                <MaskReveal from="up" duration={1.3} className="absolute inset-0">
                  <motion.img
                    src="https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=1200&auto=format&fit=crop&q=70"
                    alt="Entrevista en Voces de Emprendimiento"
                    className="absolute inset-0 w-full h-[110%] object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                    style={reduced ? undefined : { y: imgY }}
                    whileHover={reduced ? undefined : { scale: 1.04 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </MaskReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                {/* Play button con anillos pulsando */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-20 h-20">
                    <PulseRing rings={3} color="rgba(255,255,255,0.5)" duration={2.5} />
                    <motion.div
                      whileHover={reduced ? undefined : { scale: 1.1 }}
                      whileTap={reduced ? undefined : { scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                      className="relative w-20 h-20 rounded-full bg-white/95 group-hover:bg-accent-500 transition-all flex items-center justify-center shadow-2xl"
                    >
                      <Play className="w-7 h-7 text-slate-900 group-hover:text-white fill-current ml-1 transition-colors" />
                    </motion.div>
                  </div>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-15% 0px' }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-300 mb-2"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    Voces de Emprendimiento
                  </motion.div>
                  <motion.h3
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-15% 0px' }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-lg md:text-xl font-semibold leading-snug"
                  >
                    Acceso a la justicia y derechos laborales en Atacama
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-15% 0px' }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-sm text-slate-300 mt-2"
                  >
                    Entrevista · Seremi de Economía
                  </motion.p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -25 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ type: 'spring', stiffness: 280, damping: 16, delay: 0.7 }}
                whileHover={reduced ? undefined : { scale: 1.06, rotate: 4 }}
                className="absolute -top-3 -right-3 chip chip-blue !bg-accent-500 !text-white shadow-lg"
              >
                <span
                  className="w-1.5 h-1.5 bg-white rounded-full"
                  style={{
                    animation: reduced ? undefined : 'ping 1.4s cubic-bezier(0,0,0.2,1) infinite',
                  }}
                />
                Destacado
              </motion.div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-500 px-2">
              <span>Aparición en medios regionales</span>
              <a
                href="/prensa"
                className="font-semibold text-slate-900 hover:text-accent-600 inline-flex items-center gap-1 group/more"
              >
                Ver más apariciones
                <ArrowRight className="w-3.5 h-3.5 group-hover/more:translate-x-1 transition-transform" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
