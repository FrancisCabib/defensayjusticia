'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { GrainOverlay } from '@/components/ui/GrainOverlay';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  index: string;
  area: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  background: 'ivory' | 'bone' | 'ink';
}

const services: Service[] = [
  {
    index: '01',
    area: 'Laboral',
    title: 'Despidos injustificados, tutela y acoso.',
    subtitle: 'Defensa del trabajador',
    description:
      'Nulidad de despido, autodespido, tutela laboral, accidentes del trabajo, acoso y vulneración de derechos fundamentales.',
    items: [
      'Nulidad y despido injustificado',
      'Tutela laboral y discriminación',
      'Accidentes laborales',
      'Negociación de finiquitos',
      'Acoso laboral y sexual',
    ],
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&auto=format&fit=crop&q=70',
    imageAlt: 'Reunión profesional con dos personas estrechando la mano',
    background: 'ivory',
  },
  {
    index: '02',
    area: 'Penal',
    title: 'Detención, formalización y juicio.',
    subtitle: 'Defensa penal estratégica',
    description:
      'Asistencia inmediata 24/7. Defensa en delitos comunes y económicos, además de representación de víctimas en querellas particulares.',
    items: [
      'Audiencias de control de detención',
      'Querellas y formalización',
      'Defensa en juicio oral',
      'Delitos económicos',
      'Recursos de nulidad',
    ],
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200&auto=format&fit=crop&q=70',
    imageAlt: 'Sala de tribunal con bancas vacías',
    background: 'ink',
  },
  {
    index: '03',
    area: 'Tributario',
    title: 'SII, fiscalizaciones y litigios.',
    subtitle: 'Estrategia tributaria',
    description:
      'Defensa frente a fiscalizaciones del SII, citaciones, reclamos tributarios y planificación. Trabajamos con contadores y auditores.',
    items: [
      'Reclamos ante el TTA',
      'Citaciones y fiscalizaciones',
      'Defensa de operaciones IVA',
      'Recursos de reposición',
      'Auditorías tributarias',
    ],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&auto=format&fit=crop&q=70',
    imageAlt: 'Documentos contables y calculadora sobre escritorio',
    background: 'bone',
  },
  {
    index: '04',
    area: 'Civil',
    title: 'Contratos, herencias, arriendos.',
    subtitle: 'Patrimonio y obligaciones',
    description:
      'Redacción y litigio de contratos, posesión efectiva, cobranza ejecutiva, arriendos y desahucio, conflictos vecinales y vicios ocultos.',
    items: [
      'Posesión efectiva',
      'Cobranza ejecutiva',
      'Contratos de arriendo',
      'Indemnización de perjuicios',
      'Servidumbres y vecinales',
    ],
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&auto=format&fit=crop&q=70',
    imageAlt: 'Documentos legales y bolígrafo sobre mesa de madera',
    background: 'ivory',
  },
  {
    index: '05',
    area: 'Familia',
    title: 'Pensión, divorcio y VIF.',
    subtitle: 'Derecho de familia',
    description:
      'Pensión de alimentos, cuidado personal, relación directa y regular, divorcio, violencia intrafamiliar y compensación económica.',
    items: [
      'Pensión de alimentos',
      'Cuidado personal y RDR',
      'Divorcio y compensación',
      'Violencia intrafamiliar',
      'Filiación y reconocimientos',
    ],
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=70',
    imageAlt: 'Familia caminando tomada de la mano',
    background: 'bone',
  },
];

export function ServicesScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const mql = window.matchMedia('(min-width: 1024px)');
    if (!mql.matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.service-card');
      const totalScroll = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -totalScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          // Compress scroll — pinning is short; horizontal advance is brisk
          end: () => `+=${totalScroll() * 0.3}`,
          scrub: 0.3,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              cards.length - 1,
              Math.round(self.progress * (cards.length - 1))
            );
            setActive(idx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="services-scroll relative bg-ivory overflow-hidden"
      aria-label="Áreas de práctica"
    >
      {/* Progress rail — desktop only */}
      <div className="hidden lg:flex absolute top-8 left-1/2 -translate-x-1/2 z-30 items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-ink/70">
        <span className="opacity-50">II ·</span>
        <span>Áreas</span>
        <span className="block w-12 h-px bg-ink/30 ml-2" />
        <div className="flex items-center gap-2">
          {services.map((s, i) => (
            <span
              key={s.index}
              className={`transition-all ${
                active === i ? 'text-ink' : 'text-ink/30'
              }`}
            >
              {s.index}
              {i < services.length - 1 && <span className="ml-2 opacity-30">—</span>}
            </span>
          ))}
        </div>
      </div>

      <div ref={trackRef} className="services-track">
        {services.map((s, i) => (
          <ServiceCard key={s.index} service={s} isActive={active === i} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ service, isActive }: { service: Service; isActive: boolean }) {
  const bgClass =
    service.background === 'ink'
      ? 'bg-ink text-ivory'
      : service.background === 'bone'
      ? 'bg-bone text-ink'
      : 'bg-ivory text-ink';

  const isDark = service.background === 'ink';
  const eyebrowClass = isDark ? 'eyebrow eyebrow-gold' : 'eyebrow eyebrow-gold';
  const muteClass = isDark ? 'text-ivory/70' : 'text-graphite/70';
  const hairlineClass = isDark ? 'bg-ivory/15' : 'bg-ink/10';

  return (
    <article
      className={`service-card relative w-screen h-screen flex-none ${bgClass}`}
      data-active={isActive}
    >
      <GrainOverlay variant={isDark ? 'dark' : 'light'} />

      <div className="relative z-10 h-full container-main flex items-center py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 w-full items-center">
          {/* LEFT — image */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: 'grayscale(20%) contrast(105%)' }}
              />
              {/* Diagonal slice */}
              <div className="absolute inset-0 pointer-events-none border border-current/10" />
            </div>
            <p className={`mt-4 font-mono text-[10px] tracking-[0.28em] uppercase ${muteClass}`}>
              — Caso archivado · {service.area}
            </p>
          </div>

          {/* RIGHT — copy */}
          <div className="lg:col-span-7">
            <div className="flex items-baseline gap-6 mb-8">
              <span
                className={`font-display text-[clamp(5rem,12vw,11rem)] leading-none font-light ${
                  isDark ? 'text-gold' : 'text-gold'
                }`}
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 30' }}
              >
                {service.index}
              </span>
              <span className={`${eyebrowClass} pb-3`}>{service.subtitle}</span>
            </div>

            <h3
              className={`font-display text-[clamp(2rem,4.5vw,4rem)] leading-[1.02] tracking-[-0.02em] font-light mb-8`}
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 60' }}
            >
              {service.title.split(/(\s+)/).map((word, i) =>
                /penal|civil|laboral|tutela|tributario|familia|pensión|herencias|sii|tribunal|despidos/i.test(word) ? (
                  <span key={i} className="italic text-burgundy" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}>
                    {word}
                  </span>
                ) : (
                  <span key={i}>{word}</span>
                )
              )}
            </h3>

            <p className={`text-lg md:text-xl leading-relaxed max-w-2xl mb-10 ${muteClass}`}>
              {service.description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-2xl mb-12">
              {service.items.map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-gold flex-none">·</span>
                  <span className="font-display text-base md:text-lg font-light">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contacto"
                className={`btn-editorial ${isDark ? 'on-dark' : ''}`}
                data-cursor="magnetic"
              >
                <span>Agenda tu consulta</span>
                <span aria-hidden>→</span>
              </a>
              <a
                href={`https://wa.me/56955391302?text=Hola,%20necesito%20asesor%C3%ADa%20en%20${encodeURIComponent(service.area)}.`}
                target="_blank"
                rel="noopener"
                className={`btn-editorial-outline ${isDark ? 'border-ivory/40 text-ivory hover:bg-ivory hover:text-ink' : ''}`}
                data-cursor="magnetic"
              >
                <span>WhatsApp</span>
                <span aria-hidden>→</span>
              </a>
              <a
                href={`/areas/${service.area.toLowerCase()}`}
                className={`link-editorial font-mono text-[11px] tracking-[0.22em] uppercase ${isDark ? 'text-ivory/70' : 'text-graphite'}`}
                data-cursor="magnetic"
              >
                Ver área completa →
              </a>
            </div>

            <div className={`mt-12 h-px ${hairlineClass}`} />
            <div className={`mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.24em] uppercase ${muteClass}`}>
              <span>Área {service.index} / 05</span>
              <span>{service.area} · Atacama</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
