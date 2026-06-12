'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';

const columns = [
  {
    label: 'Áreas',
    links: [
      { name: 'Derecho Laboral', href: '/derecho-laboral/' },
      { name: 'Derecho Penal', href: '/derecho-penal/' },
      { name: 'Derecho Tributario', href: '/derecho-tributario/' },
      { name: 'Derecho de Familia', href: '/derecho-familiar/' },
      { name: 'Derecho Civil', href: '/derecho-civil/' },
    ],
  },
  {
    label: 'Estudio',
    links: [
      { name: 'Equipo', href: '/equipo' },
      { name: 'Casos resueltos', href: '#testimonios' },
      { name: 'En la prensa', href: '#prensa' },
      { name: 'Blog', href: '/blog' },
    ],
  },
  {
    label: 'Contacto',
    links: [
      { name: 'Agendar consulta', href: '#contacto' },
      { name: 'WhatsApp', href: 'https://wa.me/56955391302' },
      { name: 'Preguntas frecuentes', href: '#faqs' },
    ],
  },
];

export function Footer() {
  const reduced = useReducedMotion();

  return (
    <footer className="bg-white border-t border-slate-200 relative overflow-hidden">
      {/* Subtle accent gradient line at the top */}
      <motion.div
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-500/60 to-transparent"
      />

      <div className="container-main py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <Link href="/" className="flex items-baseline gap-1.5 mb-5 group/logo w-fit">
              <span className="font-bold text-2xl text-slate-900 leading-none">Defensa</span>
              <motion.span
                whileHover={reduced ? undefined : { rotate: -8, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                className="accent-italic text-accent-600 text-2xl leading-none inline-block"
              >
                y
              </motion.span>
              <span className="font-bold text-2xl text-slate-900 leading-none">Justicia</span>
            </Link>
            <p className="text-slate-600 leading-relaxed max-w-md mb-6">
              Estudio jurídico en Copiapó, especializado en derecho laboral, penal, tributario,
              civil y de familia. Respuesta en menos de 24 horas con honorarios claros.
            </p>

            <RevealStagger as="ul" stagger={0.06} className="space-y-3 text-sm">
              {[
                {
                  Icon: Phone,
                  href: 'tel:+56955391302',
                  label: '+56 9 5539 1302',
                  external: false,
                },
                {
                  Icon: MessageCircle,
                  href: 'https://wa.me/56955391302',
                  label: 'WhatsApp 24/7',
                  external: true,
                },
                {
                  Icon: Mail,
                  href: 'mailto:contacto@defensayjusticia.cl',
                  label: 'contacto@defensayjusticia.cl',
                  external: false,
                },
                {
                  Icon: MapPin,
                  href: undefined,
                  label: 'Mackenna #254, Copiapó, Atacama',
                  external: false,
                },
              ].map((item) => (
                <StaggerItem
                  as="li"
                  key={item.label}
                  from="left"
                  distance={12}
                  className="flex items-center gap-3 text-slate-700 group/item"
                >
                  <motion.span
                    whileHover={reduced ? undefined : { rotate: 8, scale: 1.15 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="inline-flex"
                  >
                    <item.Icon className="w-4 h-4 text-accent-600 flex-none" />
                  </motion.span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener' : undefined}
                      className="hover:text-slate-900"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </StaggerItem>
              ))}
            </RevealStagger>
          </Reveal>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-8">
            {columns.map((col, ci) => (
              <Reveal key={col.label} delay={0.1 + ci * 0.08}>
                <h3 className="font-semibold text-slate-900 mb-4 text-sm uppercase tracking-wider">
                  {col.label}
                </h3>
                <RevealStagger as="ul" stagger={0.05} className="space-y-2.5">
                  {col.links.map((l) => (
                    <StaggerItem as="li" key={l.name} from="up" distance={10}>
                      <Link
                        href={l.href}
                        className="text-sm text-slate-600 hover:text-accent-600 transition-colors relative inline-block group/fl"
                      >
                        {l.name}
                        <span
                          aria-hidden
                          className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent-500 origin-left scale-x-0 group-hover/fl:scale-x-100 transition-transform duration-300"
                        />
                      </Link>
                    </StaggerItem>
                  ))}
                </RevealStagger>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <Reveal className="container-main py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 Defensa y Justicia · Todos los derechos reservados</p>
          <p>Copiapó · Atacama · Chile</p>
        </Reveal>
      </div>
    </footer>
  );
}
