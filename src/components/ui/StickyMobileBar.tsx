'use client';

import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { waLink, TEL_HREF } from '@/lib/wa';

interface Props {
  /** Mensaje WhatsApp pre-poblado. Si no se pasa, usa fallback genérico. */
  waMessage?: string;
}

/**
 * Bloque 12 — Sticky bottom bar mobile con WhatsApp + Call.
 * Solo visible en `<md` y solo tras scrollear >300px (no tapa el hero CTA).
 */
export function StickyMobileBar({ waMessage }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-3 pb-3 pt-2 bg-gradient-to-t from-white via-white/95 to-white/0"
        >
          <div className="grid grid-cols-2 gap-2">
            <a
              href={waLink(waMessage ?? 'Hola, necesito asesoría legal en Copiapó.')}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1eb858] text-white font-semibold rounded-xl py-3 shadow-[0_8px_20px_-6px_rgba(37,211,102,0.5)] transition-colors"
              aria-label="Escribir por WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">WhatsApp</span>
            </a>
            <a
              href={TEL_HREF}
              className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-gold-600 text-white font-semibold rounded-xl py-3 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.4)] transition-colors"
              aria-label="Llamar al estudio"
            >
              <Phone className="w-5 h-5" />
              <span className="text-sm">Llamar</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
