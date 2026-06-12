'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  /**
   * Texto del heading. Si contiene `·`, divide en (plain · accent · end) y
   * envuelve el segundo segmento en `<span class="accent-italic text-gold-600">`.
   * Sin `·` se renderiza tal cual.
   */
  children: string;
  className?: string;
  /** Render como h1/h2/h3. Default h2. */
  as?: 'h1' | 'h2' | 'h3';
  /** Color del accent. Default accent-600 (azul, light bg). Dark backgrounds pasan gold-300. */
  accentClass?: string;
  /** Mostrar underline animado bajo el accent. Default true. */
  underline?: boolean;
  /** Wrap manual del primer segmento, ej. con <br/>. */
  plainWrapper?: (s: string) => ReactNode;
}

/**
 * Heading reutilizable para las subpáginas penales.
 *
 * Convención: el copy en config usa `·` (middle-dot) para marcar dónde empieza
 * y termina el accent italic. Esto unifica todos los h2 sin que cada bloque
 * tenga que hardcodear una palabra-pivot fragil.
 *
 * Ejemplos:
 *   "Los plazos · que tienes que conocer"
 *      → "Los plazos " + <i>"que tienes que conocer"</i>
 *
 *   "Cuéntanos qué pasó · te respondemos · según tu caso"
 *      → "Cuéntanos qué pasó " + <i>"te respondemos"</i> + " según tu caso"
 *
 *   "Tu defensor en este caso"  (sin ·)
 *      → renderiza plano
 */
export function AccentHeading({
  children,
  className = '',
  as = 'h2',
  accentClass = 'text-accent-600',
  underline = true,
  plainWrapper,
}: Props) {
  const Tag = as as 'h2';
  const parts = children.split('·').map((p) => p.trim());

  if (parts.length === 1) {
    return <Tag className={className}>{children}</Tag>;
  }

  const [plain, accent, ...rest] = parts;
  const end = rest.join(' · ');

  return (
    <Tag className={className}>
      {plainWrapper ? plainWrapper(plain) : plain}{' '}
      <span
        className={`accent-italic font-normal relative inline-block ${accentClass}`}
      >
        {accent}
        {underline && (
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-20% 0px' }}
            transition={{
              duration: 0.85,
              delay: 0.35,
              ease: [0.65, 0, 0.35, 1],
            }}
            style={{ originX: 0 }}
            className="absolute left-0 right-0 -bottom-1 h-[2px] bg-current opacity-60 rounded-full"
          />
        )}
      </span>
      {end && ` ${end}`}
    </Tag>
  );
}
