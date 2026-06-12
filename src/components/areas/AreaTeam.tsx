'use client';

import Link from 'next/link';
import { Mail, ArrowRight, Link as LinkIcon, MessageCircle, Award } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { MaskReveal } from '@/components/ui/motion/MaskReveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import { waLink } from '@/lib/wa';
import type { AreaConfig, AreaTeamMember } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

/**
 * Bloque 6 — Tu abogado en X.
 * V2 (cuando `area.team.lead` está definido): lead destacado con bio + emblematic + equipo soporte.
 * V1 (fallback): grid plano de 3 miembros desde `area.team.members`.
 */
export function AreaTeam({ area }: Props) {
  const reduced = useReducedMotion();
  const lead = area.team.lead;
  const support = area.team.support ?? area.team.members;
  const hasLead = !!lead;

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <Reveal className="max-w-2xl">
            <div className="eyebrow is-blue mb-4">{area.team.eyebrow}</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              {area.team.title}{' '}
              <span className="accent-italic text-accent-600 font-normal relative inline-block">
                {area.team.titleAccent}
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
              {area.team.intro}
            </p>
          </Reveal>
          <Reveal from="right" delay={0.15} className="self-start md:self-auto">
            <Magnetic strength={0.25}>
              <Link href="/equipo" className="btn-secondary group/cta">
                Ver equipo completo
                <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        {hasLead ? (
          // V2: lead destacado + equipo soporte
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            {/* LEAD card (col 1-7) */}
            <Reveal from="up" className="lg:col-span-7">
              <article className="relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-[0_24px_60px_-30px_rgba(15,23,42,0.18)] group/lead">
                <BorderDraw
                  radius={16}
                  color="rgba(44,102,156,0.5)"
                  delay={0.3}
                  duration={1.4}
                  opacity={0.7}
                />
                <div className="grid sm:grid-cols-5 gap-0">
                  {/* Foto col 1-2 */}
                  <div className="sm:col-span-2 relative aspect-[3/4] sm:aspect-auto sm:min-h-[24rem] bg-slate-100 overflow-hidden">
                    <MaskReveal from="up" duration={1.2} className="absolute inset-0">
                      <motion.img
                        src={lead.image}
                        alt={`Retrato profesional de ${lead.name}`}
                        className="absolute inset-0 w-full h-full object-cover"
                        whileHover={reduced ? undefined : { scale: 1.05 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </MaskReveal>
                  </div>
                  {/* Bio col 3-5 */}
                  <div className="sm:col-span-3 p-6 lg:p-8 flex flex-col">
                    <div className="text-xs uppercase tracking-wider text-accent-600 font-bold mb-2 inline-flex items-center gap-2">
                      <Award className="w-3.5 h-3.5" />
                      Tu abogado(a) lead en {area.hero.eyebrow.toLowerCase()}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-semibold text-slate-900 leading-tight mb-1">
                      {lead.name}
                    </h3>
                    <p className="text-sm text-slate-500 mb-5">{lead.role}</p>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                      {lead.bio}
                    </p>

                    {/* Caso emblemático */}
                    <div className="border-l-2 border-accent-500/60 pl-4 py-2 mb-6 bg-accent-50/40 rounded-r">
                      <div className="text-[10px] uppercase tracking-wider font-semibold text-accent-700 mb-1">
                        Caso emblemático
                      </div>
                      <p className="text-sm text-slate-700 leading-snug italic">
                        {lead.emblematic}
                      </p>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-2">
                      <Magnetic strength={0.3}>
                        <a
                          href={waLink(
                            lead.waDirect ??
                              `Hola ${lead.name.split(' ')[0]}, quiero asesorarme contigo en ${area.hero.eyebrow.toLowerCase()}.`
                          )}
                          target="_blank"
                          rel="noopener"
                          className="btn-wa !text-sm !py-2 !px-4"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Escribirle
                        </a>
                      </Magnetic>
                      {lead.linkedin && (
                        <a
                          href={lead.linkedin}
                          target="_blank"
                          rel="noopener"
                          aria-label={`LinkedIn de ${lead.name}`}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors"
                        >
                          <LinkIcon className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* SUPPORT team (col 8-12) */}
            <div className="lg:col-span-5">
              <Reveal from="up" delay={0.15}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-5">
                  Equipo de apoyo
                </h3>
              </Reveal>
              <RevealStagger stagger={0.08} className="space-y-3">
                {support.map((m) => (
                  <StaggerItem key={m.name}>
                    <article className="flex items-center gap-4 p-3 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors group">
                      <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-100 flex-none">
                        <img
                          src={m.image}
                          alt={`Retrato de ${m.name}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-slate-900 truncate group-hover:text-accent-600 transition-colors">
                          {m.name}
                        </h4>
                        <p className="text-xs text-slate-500 truncate">{m.role}</p>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </RevealStagger>
            </div>
          </div>
        ) : (
          // V1 legacy: grid plano
          <RevealStagger
            stagger={0.08}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {area.team.members.map((m: AreaTeamMember) => (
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
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/0 to-transparent group-hover:from-slate-900/85 group-hover:via-slate-900/20 transition-all duration-500" />

                    <div className="absolute bottom-4 right-4">
                      <Magnetic strength={0.4}>
                        <motion.a
                          href={waLink(`Hola, quisiera contactar a ${m.name}.`)}
                          target="_blank"
                          rel="noopener"
                          whileHover={
                            reduced ? undefined : { rotate: 12, scale: 1.08 }
                          }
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
        )}
      </div>
    </section>
  );
}
