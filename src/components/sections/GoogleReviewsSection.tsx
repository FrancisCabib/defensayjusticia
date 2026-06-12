'use client';

import { Star } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function GoogleReviewsSection() {
  useScrollAnimation();

  const reviews = [
    {
      id: 1,
      author: 'Juan Pérez',
      rating: 5,
      text: 'Excelente atención, muy profesionales. Resolvieron mi caso de despido en tiempo récord.',
      date: 'hace 2 meses',
    },
    {
      id: 2,
      author: 'María García',
      rating: 5,
      text: 'Los mejores abogados en Copiapó. Nos ayudaron con nuestra herencia sin problemas.',
      date: 'hace 1 mes',
    },
    {
      id: 3,
      author: 'Carlos López',
      rating: 5,
      text: 'Muy atentos a los detalles. Ganamos el juicio de arriendo. Totalmente recomendados.',
      date: 'hace 3 semanas',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-slate-950 via-navy-900 to-slate-950 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container-main relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span className="text-sm font-semibold text-amber-400">Reseñas verificadas</span>
          </div>
          <h2 className="text-h2 font-display font-bold mb-4 bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            37 reseñas de clientes satisfechos con calificación excelente en Google
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={review.id}
              className={`reveal stagger-${(idx % 3) + 1} group`}
            >
              <div className="glass-dark p-8 rounded-2xl h-full flex flex-col hover:border-amber-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-gray-200 text-sm leading-relaxed mb-6 flex-grow">
                  "{review.text}"
                </p>

                {/* Author */}
                <div className="border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{review.author}</p>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <a
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold transition-colors"
          >
            Ver todas las reseñas en Google →
          </a>
        </div>
      </div>
    </section>
  );
}
