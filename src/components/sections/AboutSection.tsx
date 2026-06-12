'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export function AboutSection() {
  useScrollAnimation();

  const stats = [
    { value: 1000, suffix: '+', label: 'casos resueltos', accent: 'from-blue-400 to-blue-600' },
    { value: 5, label: 'áreas de práctica', accent: 'from-amber-400 to-amber-600' },
    { value: 20, suffix: '+', label: 'años de experiencia', accent: 'from-emerald-400 to-emerald-600' },
    { value: 7, label: 'abogados especializados', accent: 'from-rose-400 to-rose-600' },
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-amber-100/30 to-blue-100/30 rounded-full blur-3xl -z-10"></div>

      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Logo + About */}
          <div className="reveal-left">
            <h2 className="text-h2 font-display font-bold mb-6 text-navy-900">
              Más de 1.000 casos resueltos en Copiapó y la Región de Atacama
            </h2>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              Defensa & Justicia es un equipo multidisciplinario de abogados con presencia constante en los tribunales de Copiapó — el Juzgado de Garantía, el Tribunal Oral en lo Penal, el Tribunal de Familia, el Tribunal del Trabajo y el Tribunal Tributario y Aduanero de Atacama.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Nuestro equipo incluye un ex detective de la Policía de Investigaciones (PDI) con más de 20 años de trayectoria, lo que nos permite anticipar estrategias y actuar con rapidez desde el primer contacto.
            </p>
          </div>

          {/* Right: Stats Grid */}
          <div className="reveal-right">
            <p className="text-gray-600 text-lg mb-12 leading-relaxed">
              Nuestros números hablan por sí solos. Décadas de experiencia, múltiples áreas de especialización y un equipo dedicado a resolver tus problemas legales.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="group relative p-6 rounded-2xl border border-gray-200 hover:border-amber-400/50 transition-all duration-300"
                >
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.accent} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>

                  <div className="relative z-10">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      duration={2.5}
                      className={`text-4xl font-bold bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent mb-2`}
                    />
                    <p className="text-sm text-gray-600 font-semibold">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
