'use client';

import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Calculator, FileDown, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { MaskReveal } from '@/components/ui/motion/MaskReveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import type { AreaConfig, AreaResource } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

function toolIcon(type: AreaResource['type']) {
  switch (type) {
    case 'calculator':
      return Calculator;
    case 'pdf':
      return FileDown;
    case 'external-tool':
    default:
      return ExternalLink;
  }
}

/**
 * Bloque 9 — Recursos útiles. Posts del blog del área + herramientas (calculadora, PDF).
 * Renderiza solo si `area.resources` está definido. Para áreas no migradas se usa el
 * componente legacy `RelatedBlog`.
 */
export function Resources({ area }: Props) {
  const reduced = useReducedMotion();
  const r = area.resources;
  if (!r) return null;

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <Reveal className="max-w-2xl">
            <div className="eyebrow is-blue mb-4">{r.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              {r.title}{' '}
              <span className="accent-italic text-accent-600 font-normal relative inline-block">
                {r.titleAccent}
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
              {r.titleEnd ? ` ${r.titleEnd}` : ''}
            </h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">{r.intro}</p>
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

        {/* Layout: 2/3 posts + 1/3 herramientas */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Posts (col 1-2) */}
          <RevealStagger stagger={0.1} className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {r.posts.slice(0, 2).map((p) => (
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
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="absolute top-3 left-3 chip chip-blue !bg-white/95 backdrop-blur z-10">
                        {area.hero.eyebrow}
                      </span>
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
                      <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                        {p.excerpt}
                      </p>
                      <span className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1 mt-auto">
                        Leer guía
                        <motion.span
                          animate={reduced ? undefined : { x: [0, 3, 0] }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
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

          {/* Tools (col 3) */}
          <RevealStagger stagger={0.1} className="space-y-5">
            {/* Tercer post compacto si hay 3 */}
            {r.posts[2] && (
              <StaggerItem>
                <Link
                  href={`/blog/${r.posts[2].slug}`}
                  className="card p-5 flex gap-4 items-start group block"
                >
                  <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden flex-none">
                    <img
                      src={r.posts[2].cover}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 mb-1">
                      {new Date(r.posts[2].date).toLocaleDateString('es-CL', {
                        day: '2-digit',
                        month: 'short',
                      })}{' '}
                      · {r.posts[2].readTime}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 leading-snug group-hover:text-accent-600 transition-colors">
                      {r.posts[2].title}
                    </h3>
                  </div>
                </Link>
              </StaggerItem>
            )}

            {/* Tools */}
            {r.tools.map((tool) => {
              const Icon = toolIcon(tool.type);
              const isExternal = tool.href.startsWith('http');
              const Wrapper = (props: React.ComponentProps<typeof Link>) =>
                isExternal ? (
                  <a
                    href={tool.href}
                    target="_blank"
                    rel="noopener"
                    className={props.className}
                  >
                    {props.children}
                  </a>
                ) : (
                  <Link {...props} />
                );
              return (
                <StaggerItem key={tool.title}>
                  <Wrapper
                    href={tool.href}
                    className="card p-5 flex gap-4 items-start group block relative overflow-hidden"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center flex-none group-hover:bg-accent-500 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] uppercase tracking-wider font-semibold text-accent-600 mb-1">
                        {tool.type === 'calculator'
                          ? 'Calculadora'
                          : tool.type === 'pdf'
                            ? 'Descarga PDF'
                            : 'Herramienta'}
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 leading-snug group-hover:text-accent-600 transition-colors mb-1">
                        {tool.title}
                      </h3>
                      {tool.description && (
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {tool.description}
                        </p>
                      )}
                      {tool.placeholder && (
                        <span className="inline-block mt-2 text-[10px] uppercase tracking-wider font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                          Próximamente
                        </span>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-accent-600 group-hover:translate-x-1 transition-all flex-none mt-1" />
                  </Wrapper>
                </StaggerItem>
              );
            })}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
