'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Magnetic } from '@/components/ui/motion/MagneticButton';

export function StickyContact() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.4);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.85 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5"
        >
          <Magnetic strength={0.2} as="div">
            <motion.a
              href="https://wa.me/56955391302?text=Hola,%20necesito%20asesor%C3%ADa%20legal."
              target="_blank"
              rel="noopener"
              aria-label="WhatsApp"
              whileHover={
                reduced
                  ? undefined
                  : {
                      scale: 1.04,
                      boxShadow: '0 20px 35px -8px rgba(37,211,102,0.55)',
                    }
              }
              whileTap={reduced ? undefined : { scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1eb858] text-white rounded-full pl-4 pr-5 py-3 shadow-[0_10px_25px_-5px_rgba(37,211,102,0.45)] relative overflow-hidden"
            >
              {/* Subtle pulse ring */}
              {!reduced && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-[#25D366]"
                  initial={{ scale: 1, opacity: 0.4 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                />
              )}
              <motion.span
                animate={
                  reduced
                    ? undefined
                    : { rotate: [0, -10, 10, -6, 0] }
                }
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.6 }}
                className="relative inline-flex"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.span>
              <span className="font-semibold text-sm hidden sm:inline relative">
                Escríbenos
              </span>
            </motion.a>
          </Magnetic>

          <Magnetic strength={0.2} as="div">
            <motion.a
              href="#contacto"
              whileHover={reduced ? undefined : { scale: 1.04 }}
              whileTap={reduced ? undefined : { scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-gold-600 text-white rounded-full pl-4 pr-5 py-3 shadow-[0_10px_25px_-5px_rgba(15,23,42,0.4)] text-sm font-semibold transition-colors duration-300"
            >
              <span className="relative flex w-1.5 h-1.5">
                {!reduced && (
                  <span
                    className="absolute inline-flex h-full w-full rounded-full bg-gold-300 opacity-75"
                    style={{
                      animation: 'ping 1.6s cubic-bezier(0,0,0.2,1) infinite',
                    }}
                  />
                )}
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gold-300" />
              </span>
              Agenda tu consulta
            </motion.a>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
