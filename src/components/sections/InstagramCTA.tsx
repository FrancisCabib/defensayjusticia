'use client';

import { Share2 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function InstagramCTA() {
  useScrollAnimation();

  return (
    <section className="section-padding bg-gradient-to-r from-pink-600/10 via-purple-600/10 to-pink-600/10 relative overflow-hidden">
      {/* Animated gradient blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="container-main relative z-10">
        <div className="max-w-3xl mx-auto text-center reveal">
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-full backdrop-blur-md">
            <Share2 className="w-5 h-5 text-pink-500" />
            <span className="font-semibold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text">
              @defensayjusticia
            </span>
          </div>

          <h2 className="text-h2 font-display font-bold mb-6 text-navy-900">
            Síguenos en Instagram
          </h2>

          <p className="text-gray-700 text-lg mb-8 leading-relaxed">
            Entérate de los últimos cambios legales, tips de defensa y casos resueltos en Atacama. Información jurídica útil, sin tecnicismos.
          </p>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 group"
          >
            <Share2 className="w-5 h-5" />
            Seguir en Instagram
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
