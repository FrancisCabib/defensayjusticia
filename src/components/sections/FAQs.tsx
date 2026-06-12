'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: '¿Cuánto cuesta la primera consulta?',
    a: 'La consulta inicial tiene un costo definido que le comunicamos antes de agendar. En esa reunión evaluamos su caso, le entregamos una opinión jurídica y le explicamos los pasos a seguir con honorarios cerrados.',
  },
  {
    q: '¿En cuánto tiempo me responden?',
    a: 'Le respondemos en menos de 24 horas hábiles. Si su caso es urgente (detención, audiencia), atendemos por WhatsApp 24/7.',
  },
  {
    q: '¿Cómo cobran sus honorarios?',
    a: 'Antes de iniciar firmamos un mandato escrito con etapas, plazos y montos. Aceptamos pago a cuota fija, por etapa o cuota litis según el caso.',
  },
  {
    q: '¿Atienden casos fuera de Copiapó?',
    a: 'Sí. Atendemos toda la región de Atacama y, en casos específicos, otras regiones. Las reuniones pueden ser presenciales o por videollamada.',
  },
  {
    q: '¿Qué pasa si mi caso no es de su especialidad?',
    a: 'Le derivamos a un colega de confianza especializado en su área. No cobramos comisión por la derivación. Nunca dejamos a alguien sin orientación.',
  },
  {
    q: '¿Garantizan que vamos a ganar el caso?',
    a: 'Ningún abogado serio puede garantizar un resultado. Lo que sí garantizamos es una evaluación honesta, una estrategia clara y representación profesional en cada etapa.',
  },
];

export function FAQs() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="eyebrow is-blue mb-4">Preguntas frecuentes</div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-[1.1]">
              Lo que más nos{' '}
              <span className="accent-italic text-accent-600 font-normal">preguntan.</span>
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              Si tiene una duda que no aparece aquí, escríbanos por WhatsApp y le respondemos hoy.
            </p>
            <a
              href="https://wa.me/56955391302"
              target="_blank"
              rel="noopener"
              className="btn-wa mt-6 inline-flex"
            >
              Preguntar por WhatsApp
            </a>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left group"
                      aria-expanded={isOpen}
                    >
                      <span className="font-semibold text-slate-900 group-hover:text-accent-600 transition-colors">
                        {f.q}
                      </span>
                      <span className="flex-none w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-slate-600 leading-relaxed pr-12">{f.a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
