'use client';

import { useState } from 'react';
import { Minus, Plus, MessageCircle, Shield, DollarSign, Clock, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { AccentHeading } from '@/components/laboral-subpage/AccentHeading';
import { waLink } from '@/lib/wa';
import type { LaboralSubpageConfig } from '@/lib/areas/laboral/subpages/types';

interface Props {
  config: LaboralSubpageConfig;
}

/**
 * Bloque 9 — FAQ específico (FAQPage schema se inyecta en el route handler).
 *
 * Aesthetic: acordeón de doble columna con iconos por categoría
 * (Plazo · Costo · Reserva · Proceso) para que el ojo escanee la objeción
 * que más le importa antes de abrirla.
 */
const categoryIcon = (q: string) => {
  const lower = q.toLowerCase();
  if (
    lower.includes('plazo') ||
    lower.includes('días') ||
    lower.includes('cuándo') ||
    lower.includes('demandar')
  )
    return Clock;
  if (
    lower.includes('cuesta') ||
    lower.includes('cobr') ||
    lower.includes('cost') ||
    lower.includes('honorario') ||
    lower.includes('pago')
  )
    return DollarSign;
  if (
    lower.includes('reservad') ||
    lower.includes('confidenc') ||
    lower.includes('se entera') ||
    lower.includes('represalia')
  )
    return Shield;
  if (
    lower.includes('juicio') ||
    lower.includes('conciliaci') ||
    lower.includes('tribunal') ||
    lower.includes('demora')
  )
    return Scale;
  return null;
};

export function LaboralFAQ({ config }: Props) {
  const [open, setOpen] = useState<number | null>(0);
  const faq = config.faq;

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal from="up">
              <div className="eyebrow is-blue mb-4">
                Bloque 09 · Dudas frecuentes
              </div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <AccentHeading className="text-3xl md:text-4xl font-semibold tracking-tight leading-[1.1] text-slate-900">
                {faq.h2}
              </AccentHeading>
            </Reveal>
            {faq.intro && (
              <Reveal from="up" delay={0.18}>
                <p className="mt-5 text-slate-600 leading-relaxed">
                  {faq.intro}
                </p>
              </Reveal>
            )}
            <Reveal from="up" delay={0.28}>
              <Magnetic strength={0.25}>
                <a
                  href={waLink(
                    'Hola, tengo una duda sobre un tema laboral en Copiapó.',
                  )}
                  target="_blank"
                  rel="noopener"
                  className="btn-wa mt-6 inline-flex"
                >
                  <MessageCircle className="w-4 h-4" />
                  Preguntar por WhatsApp
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {faq.items.map((f, i) => {
                const isOpen = open === i;
                const Icon = categoryIcon(f.q);
                return (
                  <motion.li
                    key={f.q}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left group"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-start gap-3 font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">
                        {Icon && (
                          <Icon className="w-4 h-4 text-accent-600 mt-0.5 flex-none" />
                        )}
                        <span>{f.q}</span>
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="flex-none w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </motion.span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-slate-600 leading-relaxed pr-12 pl-7">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
