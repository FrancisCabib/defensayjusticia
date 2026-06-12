'use client';

import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { MaskReveal } from '@/components/ui/motion/MaskReveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  category: string;
  readTime: string;
  cover: string;
}

const posts: Post[] = [
  {
    id: 1,
    title: 'Ley 40 horas: lo que cambia para trabajadores en 2026',
    excerpt:
      'Desde el 26 de abril entra en vigencia una nueva etapa de reducción de la jornada laboral. Lo que debe saber.',
    date: '2026-03-20T00:00:00',
    slug: 'ley-40-horas-2026-jornada-42-horas',
    category: 'Laboral',
    readTime: '6 min',
    cover: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&auto=format&fit=crop&q=70',
  },
  {
    id: 2,
    title: 'Ley Karin a un año: balance del acoso laboral',
    excerpt:
      'A doce meses de su entrada en vigencia, revisamos jurisprudencia regional y los errores más comunes.',
    date: '2026-03-15T00:00:00',
    slug: 'el-impacto-de-la-ley-karin',
    category: 'Laboral',
    readTime: '4 min',
    cover: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&auto=format&fit=crop&q=70',
  },
  {
    id: 3,
    title: 'Cesión de derechos: guía práctica',
    excerpt:
      'Qué es, cuándo conviene, qué riesgos asume el cesionario y qué cláusulas no pueden faltar.',
    date: '2026-03-10T00:00:00',
    slug: 'abogado-cesion-derechos-chile',
    category: 'Civil',
    readTime: '5 min',
    cover: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&auto=format&fit=crop&q=70',
  },
];

export function BlogPreview() {
  const reduced = useReducedMotion();

  return (
    <section className="section-padding bg-cloud">
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <Reveal className="max-w-2xl">
            <div className="eyebrow is-blue mb-4">Blog</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              Guías legales para{' '}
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
              y la Región de Atacama
            </h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Explicamos tus derechos laborales, penales y tributarios sin tecnicismos — para que sepas cuándo necesitas un abogado y cuándo no.
            </p>
          </Reveal>
          <Reveal from="right" delay={0.15} className="self-start md:self-auto">
            <Magnetic strength={0.25}>
              <Link href="/blog" className="btn-secondary group/cta">
                Ver todas las guías
                <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        <RevealStagger stagger={0.1} className="grid md:grid-cols-3 gap-5">
          {posts.map((p) => (
            <StaggerItem key={p.id}>
              <motion.div
                whileHover={reduced ? undefined : { y: -6 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Link
                  href={`/blog/${p.slug}`}
                  className="card overflow-hidden flex flex-col group h-full relative"
                >
                  <BorderDraw radius={16} delay={0.3} duration={1.4} opacity={0.4} />
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <MaskReveal from="up" duration={1.2} className="absolute inset-0">
                      <motion.img
                        src={p.cover}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                        whileHover={reduced ? undefined : { scale: 1.08 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </MaskReveal>
                    {/* Gradient that appears on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <motion.span
                      initial={{ opacity: 0, y: -8, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="absolute top-3 left-3 chip chip-blue !bg-white/95 backdrop-blur z-10"
                    >
                      {p.category}
                    </motion.span>
                    {/* Reading time pill that slides up on hover */}
                    <motion.span
                      initial={{ y: 16, opacity: 0 }}
                      whileHover={reduced ? undefined : { y: 0, opacity: 1 }}
                      className="hidden"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(p.date).toLocaleDateString('es-CL', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {p.readTime}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg text-slate-900 leading-snug mb-3 group-hover:text-accent-600 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{p.excerpt}</p>
                    <span className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1 mt-auto">
                      Leer guía
                      <motion.span
                        animate={reduced ? undefined : { x: [0, 3, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="inline-flex"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
