'use client';

import { useState } from 'react';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import type { AreaConfig } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

export function AreaFAQ({ area }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal from="up">
              <div className="eyebrow is-blue mb-4">{area.faq.eyebrow}</div>
            </Reveal>
            <Reveal from="up" delay={0.08}>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-[1.1]">
                {area.faq.title}{' '}
                <span className="accent-italic text-accent-600 font-normal relative inline-block">
                  {area.faq.titleAccent}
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
            <Reveal from="up" delay={0.18}>
              <p className="mt-5 text-slate-600 leading-relaxed">
                {area.faq.intro}
              </p>
            </Reveal>
            <Reveal from="up" delay={0.28}>
              <Magnetic strength={0.25}>
                <a
                  href={`https://wa.me/56955391302?text=${encodeURIComponent(
                    `Hola, tengo una duda sobre ${area.hero.eyebrow.toLowerCase()}.`
                  )}`}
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
              {area.faq.items.map((f, i) => {
                const isOpen = open === i;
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
                      <span className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">
                        {f.q}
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
                        <p className="text-slate-600 leading-relaxed pr-12">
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
