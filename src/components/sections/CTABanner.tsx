'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export function CTABanner() {
  useScrollAnimation();

  return (
    <section className="bg-navy-900 text-white py-16 md:py-24 texture-grain relative">
      <div className="container-main relative-z">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Stats */}
          <div className="reveal-left text-center md:text-left">
            <AnimatedCounter
              value={1000}
              suffix="+"
              duration={2.5}
              className="text-gradient-amber text-4xl md:text-5xl font-display font-bold mb-2"
            />
            <p className="text-gray-300 text-sm md:text-base">Casos resueltos con éxito</p>
          </div>

          <div className="reveal text-center">
            <AnimatedCounter
              value={15}
              suffix="+"
              duration={2.5}
              className="text-gradient-amber text-4xl md:text-5xl font-display font-bold mb-2"
            />
            <p className="text-gray-300 text-sm md:text-base">Años de experiencia</p>
          </div>

          <div className="reveal-right text-center md:text-right">
            <AnimatedCounter
              value={5}
              duration={2.5}
              className="text-gradient-amber text-4xl md:text-5xl font-display font-bold mb-2"
            />
            <p className="text-gray-300 text-sm md:text-base">Áreas de especialización</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto text-center reveal">
          <h2 className="text-h2 font-display font-bold mb-8">
            Agenda tu consulta con un abogado en Copiapó
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            Cuéntanos tu situación y un abogado especialista te responde a la brevedad. Atendemos presencialmente en Copiapó y por videollamada en toda la Región de Atacama.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/56955391302?text=Hola%20Defensa%20y%20Justicia,%20quiero%20consultar%20sobre..."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hover:shadow-lg"
            >
              Escribir por WhatsApp
            </a>
            <button className="glass text-white font-semibold px-6 py-3 rounded-md hover:bg-white/15 transition-all duration-200">
              Llenar formulario
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
