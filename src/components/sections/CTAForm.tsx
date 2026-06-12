'use client';

import { useState, useRef } from 'react';
import {
  ArrowRight,
  Check,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Upload,
  X,
  FileText,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { Reveal } from '@/components/ui/motion/Reveal';
import { Magnetic } from '@/components/ui/motion/MagneticButton';
import { DrawCheck } from '@/components/ui/motion/DrawCheck';
import { Spotlight } from '@/components/ui/motion/Spotlight';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';

export function CTAForm() {
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files) {
      setFiles((prev) => [...prev, ...Array.from(e.dataTransfer.files)]);
    }
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="section-padding bg-slate-900 text-white relative overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blobY }}
        className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gold-500/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 will-change-transform"
      />
      <motion.div
        aria-hidden
        animate={
          reduced
            ? undefined
            : {
                x: [0, 20, -10, 0],
                y: [0, -15, 10, 0],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gold-500/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/4"
      />

      <div className="container-main relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT — copy + 2 botones grandes + contacto */}
          <div className="lg:col-span-6 relative">
            <Spotlight size={500} color="rgba(227,199,133,0.14)" edgeOpacity={0} />
            <Reveal>
              <div className="eyebrow !text-gold-300 mb-5">Contacto</div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="text-white text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
                Agenda tu consulta con un{' '}
                <span className="accent-italic text-gold-300 font-normal relative inline-block">
                  abogado
                  <motion.span
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-20% 0px' }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
                    style={{ originX: 0 }}
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gold-300/60 rounded-full"
                  />
                </span>{' '}
                en Copiapó
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                Cuéntanos tu situación y un abogado del área te responde a la brevedad con los próximos pasos y los honorarios de la consulta. Atendemos presencialmente en Copiapó y por videollamada en toda la Región de Atacama.
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Magnetic strength={0.25} as="div" className="flex-1">
                  <a
                    href="https://wa.me/56955391302?text=Hola,%20necesito%20asesor%C3%ADa%20legal."
                    target="_blank"
                    rel="noopener"
                    className="btn-wa w-full !justify-center group/wa relative overflow-hidden"
                  >
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <motion.span
                        animate={
                          reduced
                            ? undefined
                            : { rotate: [0, -8, 8, -5, 0] }
                        }
                        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
                        className="inline-flex"
                      >
                        <MessageCircle className="w-5 h-5" />
                      </motion.span>
                      Escribir por WhatsApp
                    </span>
                    <span
                      aria-hidden
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/wa:translate-x-full transition-transform duration-700"
                    />
                  </a>
                </Magnetic>
                <Magnetic strength={0.25} as="div" className="flex-1">
                  <a
                    href="#form-contacto"
                    className="btn-primary w-full !justify-center !bg-white !text-slate-900 !border-white hover:!bg-gold-500 hover:!border-gold-500 hover:!text-white group/llen"
                  >
                    Llenar formulario
                    <ArrowRight className="w-4 h-4 group-hover/llen:translate-x-1 transition-transform" />
                  </a>
                </Magnetic>
              </div>
            </Reveal>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10% 0px' }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } },
              }}
              className="mt-10 space-y-3"
            >
              {[
                'Honorarios definidos antes de empezar',
                'Respuesta en menos de 24 horas hábiles',
                'Mandato con plazos y montos por escrito',
                'Confidencialidad absoluta',
              ].map((item, i) => (
                <motion.li
                  key={item}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="flex items-center gap-3 text-slate-200"
                >
                  <span className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-300 flex items-center justify-center flex-none">
                    <DrawCheck
                      className="w-3 h-3"
                      delay={0.5 + i * 0.1}
                      duration={0.4}
                    />
                  </span>
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10% 0px' }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
              }}
              className="mt-10 pt-10 border-t border-white/10 grid sm:grid-cols-2 gap-6"
            >
              {[
                {
                  Icon: MapPin,
                  label: 'Estudio',
                  primary: 'Mackenna #254',
                  secondary: 'Copiapó, Región de Atacama',
                  href: undefined,
                },
                {
                  Icon: Clock,
                  label: 'Atención',
                  primary: 'Lun – Vie · 09:00 a 18:30',
                  secondary: 'Sáb con cita previa',
                  href: undefined,
                },
                {
                  Icon: Phone,
                  label: 'Llamar',
                  primary: '+56 9 5539 1302',
                  href: 'tel:+56955391302',
                },
                {
                  Icon: Mail,
                  label: 'Correo',
                  primary: 'contacto@defensayjusticia.cl',
                  href: 'mailto:contacto@defensayjusticia.cl',
                  small: true,
                },
              ].map((c) => (
                <motion.div
                  key={c.label}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gold-300 mb-2">
                    <c.Icon className="w-3.5 h-3.5" /> {c.label}
                  </div>
                  {c.href ? (
                    <a
                      href={c.href}
                      className={`text-white font-medium hover:text-gold-300 transition-colors ${
                        c.small ? 'text-sm' : ''
                      }`}
                    >
                      {c.primary}
                    </a>
                  ) : (
                    <p className="text-white font-medium">{c.primary}</p>
                  )}
                  {c.secondary && <p className="text-slate-400 text-sm">{c.secondary}</p>}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — formulario */}
          <Reveal
            from="right"
            distance={36}
            delay={0.2}
            id="form-contacto"
            className="lg:col-span-6"
          >
            <motion.div
              whileHover={reduced ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
              className="bg-white text-slate-900 rounded-2xl p-7 md:p-9 shadow-2xl relative will-change-transform overflow-hidden"
            >
              <BorderDraw radius={16} color="var(--color-gold-500)" delay={0.5} duration={1.5} opacity={0.5} />
              <h3 className="text-2xl font-semibold mb-1">Cuéntanos tu caso</h3>
              <p className="text-sm text-slate-500 mb-7">
                Un abogado del área te responde en menos de 24 h hábiles.
              </p>

              <form className="space-y-4">
                {[
                  { id: 'cta-name', label: 'Nombre completo', type: 'text', placeholder: 'Tu nombre' },
                  { id: 'cta-phone', label: 'Teléfono', type: 'tel', placeholder: '+56 9 ...' },
                ].map((f) => (
                  <div key={f.id} className="relative">
                    <label className="field-label">{f.label}</label>
                    <input
                      type={f.type}
                      className="field"
                      placeholder={f.placeholder}
                      onFocus={() => setFocused(f.id)}
                      onBlur={() => setFocused(null)}
                    />
                    <AnimatePresence>
                      {focused === f.id && !reduced && (
                        <motion.span
                          layoutId="cta-field-glow"
                          className="absolute -inset-px rounded-[0.625rem] pointer-events-none"
                          style={{
                            boxShadow: '0 0 0 4px rgba(201,161,74,0.18)',
                            border: '1px solid var(--color-gold-500)',
                          }}
                          transition={{ duration: 0.25 }}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                ))}
                <div className="relative">
                  <label className="field-label">Mensaje</label>
                  <textarea
                    rows={4}
                    className="field resize-none"
                    placeholder="Describe brevemente tu situación legal..."
                    onFocus={() => setFocused('cta-msg')}
                    onBlur={() => setFocused(null)}
                  />
                  <AnimatePresence>
                    {focused === 'cta-msg' && !reduced && (
                      <motion.span
                        layoutId="cta-field-glow"
                        className="absolute -inset-px rounded-[0.625rem] pointer-events-none"
                        style={{
                          boxShadow: '0 0 0 4px rgba(201,161,74,0.18)',
                          border: '1px solid var(--color-gold-500)',
                        }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Upload documentos */}
                <div>
                  <label className="field-label">Subir documentos (opcional)</label>
                  <motion.label
                    htmlFor="docs"
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={onDrop}
                    initial={false}
                    animate={{ scale: dragging ? 1.02 : 1 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col items-center justify-center gap-2 px-4 py-6 border-2 border-dashed rounded-lg cursor-pointer text-center transition-colors ${
                      dragging
                        ? 'border-gold-500 bg-gold-50'
                        : 'border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <motion.span
                      animate={
                        reduced
                          ? undefined
                          : dragging
                          ? { y: [-2, -6, -2], scale: 1.15 }
                          : { y: 0, scale: 1 }
                      }
                      transition={{
                        duration: 0.7,
                        repeat: dragging ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                      className="inline-flex"
                    >
                      <Upload
                        className={`w-5 h-5 ${
                          dragging ? 'text-gold-600' : 'text-slate-400'
                        }`}
                      />
                    </motion.span>
                    <span className="text-sm text-slate-600">
                      <span className="font-semibold text-slate-900">Haz clic para subir</span> o arrastra archivos
                    </span>
                    <span className="text-xs text-slate-400">PDF, JPG, PNG hasta 10 MB</span>
                    <input
                      id="docs"
                      type="file"
                      multiple
                      onChange={onPick}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    />
                  </motion.label>

                  <AnimatePresence>
                    {files.length > 0 && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3 space-y-1.5 overflow-hidden"
                      >
                        {files.map((f, i) => (
                          <motion.li
                            key={`${f.name}-${i}`}
                            initial={{ opacity: 0, x: -12, scale: 0.96 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 12, scale: 0.96 }}
                            transition={{
                              type: 'spring',
                              stiffness: 320,
                              damping: 22,
                            }}
                            className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 rounded-md text-sm group/file"
                          >
                            <span className="flex items-center gap-2 truncate text-slate-700 min-w-0">
                              <FileText className="w-3.5 h-3.5 text-gold-600 flex-none" />
                              <span className="truncate">{f.name}</span>
                            </span>
                            <motion.button
                              type="button"
                              onClick={() => removeFile(i)}
                              whileHover={reduced ? undefined : { rotate: 90, scale: 1.1 }}
                              whileTap={reduced ? undefined : { scale: 0.85 }}
                              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                              className="text-slate-400 hover:text-burgundy flex-none"
                              aria-label="Quitar archivo"
                            >
                              <X className="w-4 h-4" />
                            </motion.button>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  whileHover={reduced ? undefined : { scale: 1.01 }}
                  whileTap={reduced ? undefined : { scale: 0.985 }}
                  type="submit"
                  className="btn-primary w-full group/send relative overflow-hidden"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    Enviar consulta
                    <motion.span
                      animate={reduced ? undefined : { x: [0, 4, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.span>
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/send:translate-x-full transition-transform duration-700"
                  />
                </motion.button>
                <p className="text-xs text-slate-500 text-center">
                  Al enviar, aceptas nuestra política de privacidad. Tus datos están protegidos.
                </p>
              </form>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
