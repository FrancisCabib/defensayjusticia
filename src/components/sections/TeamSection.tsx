'use client';

import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { MaskReveal } from '@/components/ui/motion/MaskReveal';

interface Member {
  name: string;
  role: string;
  area: string;
  image: string;
}

const team: Member[] = [
  {
    name: 'Alfonso Araya',
    role: 'Abogado laboral',
    area: 'Laboral',
    image: '/equipo/alfonso-araya.webp',
  },
  {
    name: 'Raúl Peña',
    role: 'Abogado penalista',
    area: 'Penal',
    image: '/equipo/raul-pena.webp',
  },
  {
    name: 'Iván Sáez',
    role: 'Abogado tributario y penal económico',
    area: 'Tributario',
    image: '/equipo/ivan-saez.webp',
  },
  {
    name: 'Jorge Véliz',
    role: 'Abogado civil y administrativo',
    area: 'Civil',
    image: '/equipo/jorge-veliz.webp',
  },
  {
    name: 'Marcela Iriarte',
    role: 'Abogada de familia',
    area: 'Familia',
    image: '/equipo/marcela-iriarte.webp',
  },
  {
    name: 'Diego Cortés',
    role: 'Abogado laboral',
    area: 'Laboral',
    image: '/equipo/diego-cortes.webp',
  },
  {
    name: 'Verardo Rojas',
    role: 'Abogado penalista',
    area: 'Penal',
    image: '/equipo/verardo-rojas.webp',
  },
];

export function TeamSection() {
  const reduced = useReducedMotion();

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <Reveal className="max-w-2xl">
            <div className="eyebrow is-blue mb-4">Equipo</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              El equipo de abogados de Defensa &amp; Justicia en{' '}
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
              </span>
            </h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Siete abogados especializados que litigan cada semana en los tribunales de la Región de Atacama.
            </p>
          </Reveal>
          <Reveal from="right" delay={0.15} className="self-start md:self-auto">
            <Magnetic strength={0.25}>
              <Link href="/equipo" className="btn-secondary group/cta">
                Conocer equipo completo
                <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        <RevealStagger stagger={0.08} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m) => (
            <StaggerItem as="article" key={m.name}>
              <article className="group">
                <motion.div
                  whileHover={reduced ? undefined : { y: -4 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 mb-4 will-change-transform"
                >
                  <MaskReveal from="up" duration={1.1} className="absolute inset-0">
                    <motion.img
                      src={m.image}
                      alt={`Retrato de ${m.name}`}
                      className="absolute inset-0 w-full h-full object-cover"
                      whileHover={reduced ? undefined : { scale: 1.08 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </MaskReveal>
                  {/* Gradient overlay that intensifies on group hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/0 to-transparent group-hover:from-slate-900/85 group-hover:via-slate-900/20 transition-all duration-500" />
                  {/* Gold corner sheen on hover */}
                  <motion.span
                    aria-hidden
                    initial={{ x: '-100%', y: '-100%' }}
                    whileHover={reduced ? undefined : { x: '100%', y: '100%' }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-white/15 to-transparent"
                  />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <motion.span
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="chip chip-blue !bg-white/95 backdrop-blur"
                    >
                      {m.area}
                    </motion.span>
                    <Magnetic strength={0.4}>
                      <motion.a
                        href="https://wa.me/56955391302"
                        target="_blank"
                        rel="noopener"
                        whileHover={reduced ? undefined : { rotate: 12, scale: 1.08 }}
                        whileTap={reduced ? undefined : { scale: 0.92 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className="w-9 h-9 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md hover:bg-accent-500 hover:text-white transition-colors"
                        aria-label={`Contactar a ${m.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </motion.a>
                    </Magnetic>
                  </div>
                </motion.div>
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">
                  {m.name}
                </h3>
                <p className="text-sm text-slate-500">{m.role}</p>
              </article>
            </StaggerItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
