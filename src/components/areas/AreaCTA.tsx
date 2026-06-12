'use client';

import { MessageCircle, MapPin, Clock, Phone, Mail, Check, Shield } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import { waLink, TEL_HREF, TEL_DISPLAY } from '@/lib/wa';
import type { AreaConfig } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

/**
 * Bloque 10 — CTA final con WhatsApp primario + formulario secundario + bloque contacto.
 * Renderiza solo si `area.ctaFinal` está definido.
 */
export function AreaCTA({ area }: Props) {
  const reduced = useReducedMotion();
  const cta = area.ctaFinal;
  if (!cta) return null;

  const confidential = area.variants?.confidentialityFirst ?? false;

  return (
    <section
      id="contacto"
      className="section-padding bg-slate-900 text-white relative overflow-hidden"
    >
      <motion.div
        aria-hidden
        animate={reduced ? undefined : { x: [0, 20, -10, 0], y: [0, -15, 10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -right-32 w-[40rem] h-[40rem] bg-gold-500/10 rounded-full blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduced ? undefined : { x: [0, -20, 15, 0], y: [0, 15, -10, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-gold-500/5 rounded-full blur-3xl"
      />

      <div className="container-main relative z-10">
        <div className="max-w-3xl mb-12 md:mb-16">
          <Reveal from="up">
            <div className="eyebrow !text-gold-300 mb-4">{cta.eyebrow}</div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <h2 className="text-white text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              {cta.title}{' '}
              <span className="accent-italic text-gold-300 font-normal relative inline-block">
                {cta.titleAccent}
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
              {cta.titleEnd ? ` ${cta.titleEnd}` : ''}
            </h2>
          </Reveal>
          <Reveal from="up" delay={0.18}>
            <p className="mt-5 text-slate-300 leading-relaxed text-base md:text-lg">
              {cta.intro}
            </p>
          </Reveal>
          {confidential && (
            <Reveal from="up" delay={0.25}>
              <div className="mt-5 inline-flex items-center gap-2 text-sm text-gold-200">
                <Shield className="w-4 h-4" />
                Tu situación es totalmente reservada. Protegemos tu confidencialidad
                por mandato profesional.
              </div>
            </Reveal>
          )}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT: 2 CTAs grandes + garantías + contacto */}
          <div className="lg:col-span-7 space-y-8">
            {/* CTAs */}
            <Reveal from="up" delay={0.1}>
              <div className="flex flex-col gap-3 max-w-md">
                <Magnetic strength={0.3}>
                  <a
                    href={waLink(cta.waMessage)}
                    target="_blank"
                    rel="noopener"
                    className="btn-wa !justify-center !text-base !py-4 !px-6 w-full group/cta"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Escribir por WhatsApp
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <a
                    href="#form-contacto"
                    className="btn-secondary !text-white !border-white/30 hover:!bg-white hover:!text-slate-900 !justify-center !text-base !py-4 !px-6 w-full"
                  >
                    Llenar formulario con tus documentos
                  </a>
                </Magnetic>
              </div>
            </Reveal>

            {/* Garantías */}
            <RevealStagger stagger={0.08} className="grid sm:grid-cols-2 gap-3">
              {cta.guarantees.map((g) => (
                <StaggerItem key={g} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-300 flex items-center justify-center flex-none mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="text-sm text-slate-300 leading-snug">{g}</span>
                </StaggerItem>
              ))}
            </RevealStagger>

            {/* Bloque contacto */}
            <Reveal from="up" delay={0.3}>
              <div className="pt-6 border-t border-white/10 grid sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-300 mt-0.5 flex-none" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                      Estudio
                    </div>
                    <div className="text-sm text-white">
                      Mackenna #254, Copiapó
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-300 mt-0.5 flex-none" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                      Atención
                    </div>
                    <div className="text-sm text-white">
                      Lun-Vie 09:00-18:30
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold-300 mt-0.5 flex-none" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                      Llamar
                    </div>
                    <a
                      href={TEL_HREF}
                      className="text-sm text-white hover:text-gold-300 transition-colors"
                    >
                      {TEL_DISPLAY}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold-300 mt-0.5 flex-none" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                      Correo
                    </div>
                    <a
                      href="mailto:contacto@defensayjusticia.cl"
                      className="text-sm text-white hover:text-gold-300 transition-colors break-all"
                    >
                      contacto@defensayjusticia.cl
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: form blanco */}
          <Reveal
            from="right"
            delay={0.2}
            id="form-contacto"
            className="lg:col-span-5"
          >
            <div className="relative bg-white text-slate-900 rounded-2xl p-7 lg:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.4)] overflow-hidden">
              <BorderDraw
                radius={16}
                color="rgba(201,161,74,0.6)"
                delay={0.5}
                duration={1.4}
                opacity={0.8}
              />

              <h3 className="text-xl font-semibold mb-1">Cuéntanos tu caso</h3>
              <p className="text-sm text-slate-500 mb-6">
                Te contactamos en menos de 24 horas hábiles.
              </p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="field-label" htmlFor="cta-nombre">
                    Nombre completo
                  </label>
                  <input
                    id="cta-nombre"
                    name="nombre"
                    type="text"
                    required
                    className="field"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="cta-telefono">
                    Teléfono
                  </label>
                  <input
                    id="cta-telefono"
                    name="telefono"
                    type="tel"
                    required
                    className="field"
                    placeholder="+56 9 ..."
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="cta-mensaje">
                    Cuéntanos tu situación
                  </label>
                  <textarea
                    id="cta-mensaje"
                    name="mensaje"
                    rows={4}
                    required
                    className="field resize-none"
                    placeholder="Sé tan detallado como puedas. Te responde un abogado especialista."
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="cta-files">
                    Documentos (opcional)
                  </label>
                  <input
                    id="cta-files"
                    name="files"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="field cursor-pointer file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-900 file:text-white file:cursor-pointer hover:file:bg-gold-600"
                  />
                  <p className="text-xs text-slate-500 mt-1.5">
                    PDF, JPG o PNG. Hasta 10 MB por archivo.
                  </p>
                </div>
                <Magnetic strength={0.25}>
                  <button type="submit" className="btn-primary w-full !py-3 !text-base">
                    Enviar consulta
                  </button>
                </Magnetic>
                <p className="text-xs text-slate-500 text-center">
                  Al enviar aceptas nuestra política de privacidad. Sin spam.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
