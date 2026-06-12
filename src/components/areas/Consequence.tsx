'use client';

import { MessageCircle, AlertTriangle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import { waLink } from '@/lib/wa';
import type { AreaConfig } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

/**
 * Bloque 3 — Loss aversion. Renderiza solo si `area.consequence` está definido.
 * El énfasis visual escala con `variants.consequenceWeight` ('low' | 'med' | 'high').
 */
export function Consequence({ area }: Props) {
  const reduced = useReducedMotion();
  const c = area.consequence;
  if (!c) return null;

  const weight = area.variants?.consequenceWeight ?? 'med';
  const isHigh = weight === 'high';
  const isLow = weight === 'low';

  // Si es 'low', limitar a 1 item; si 'med' o 'high', usar todos.
  const items = isLow ? c.items.slice(0, 1) : c.items;

  return (
    <section className="section-padding bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative blob */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/3 w-[36rem] h-[36rem] bg-red-500/10 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-0 right-0 w-[26rem] h-[26rem] bg-gold-500/10 rounded-full blur-3xl"
      />

      <div className="container-main relative z-10">
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal from="up">
            <div className="eyebrow !text-red-300 mb-4 inline-flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5" />
              {c.eyebrow}
            </div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <h2
              className={`text-white tracking-tight leading-[1.05] font-semibold ${
                isHigh
                  ? 'text-3xl md:text-5xl lg:text-[3.5rem]'
                  : 'text-3xl md:text-4xl lg:text-5xl'
              }`}
            >
              {c.title}{' '}
              <span className="accent-italic text-gold-300 font-normal relative inline-block">
                {c.titleAccent}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-20% 0px' }}
                  transition={{ duration: 0.8, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
                  style={{ originX: 0 }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gold-300/60 rounded-full"
                />
              </span>
              {c.titleEnd ? ` ${c.titleEnd}` : ''}
            </h2>
          </Reveal>
          {c.subhead && (
            <Reveal from="up" delay={0.18}>
              <p className="mt-5 text-slate-300 leading-relaxed text-base md:text-lg">
                {c.subhead}
              </p>
            </Reveal>
          )}
        </div>

        <RevealStagger
          stagger={0.12}
          className={`grid gap-5 mb-12 ${
            items.length === 1
              ? 'max-w-2xl'
              : items.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-3'
          }`}
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem as="article" key={item.title} from="up" distance={20}>
                <motion.div
                  whileHover={reduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white/[0.04] border border-white/10 hover:border-red-400/30 rounded-2xl p-6 lg:p-7 h-full backdrop-blur-sm overflow-hidden"
                >
                  <BorderDraw
                    radius={16}
                    color="rgba(248,113,113,0.4)"
                    delay={0.3 + i * 0.1}
                    duration={1.4}
                    opacity={0.5}
                  />
                  <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-300 flex items-center justify-center mb-5 relative z-10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3
                    className={`font-semibold text-white mb-3 leading-snug relative z-10 ${
                      isHigh ? 'text-xl' : 'text-lg'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed relative z-10">
                    {item.body}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </RevealStagger>

        <Reveal from="up" delay={0.3}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
            <Magnetic strength={0.3}>
              <a
                href={waLink(c.waMessage)}
                target="_blank"
                rel="noopener"
                className="btn-wa group/cta !text-base !py-3.5 !px-6"
              >
                <MessageCircle className="w-5 h-5" />
                Hablemos hoy por WhatsApp
              </a>
            </Magnetic>
            <span className="text-sm text-slate-400">
              Respuesta inmediata · sin compromiso
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
