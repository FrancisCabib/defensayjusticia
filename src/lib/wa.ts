/**
 * Helpers de WhatsApp. Conversión #1 del sitio según FORMATO_PAGINAS_PADRE.md.
 * Número único: +56 9 5539 1302 → wa.me/56955391302
 */

const FALLBACK_NUMBER = '56955391302';

export const WA_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? FALLBACK_NUMBER;

export const WA_BASE_URL = `https://wa.me/${WA_NUMBER}`;

/**
 * Construye un link wa.me con mensaje pre-poblado.
 * Si no se pasa mensaje, devuelve el chat vacío (evitar — siempre pre-poblar).
 */
export function waLink(message?: string): string {
  if (!message) return WA_BASE_URL;
  return `${WA_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * Teléfono formateado para `tel:` (sin código de país duplicado).
 */
export const TEL_HREF = 'tel:+56955391302';
export const TEL_DISPLAY = '+56 9 5539 1302';

/**
 * Correo de oficina. Es el primer contacto que debe recibir cada consulta
 * (el cliente lo prioriza sobre los correos individuales).
 */
export const EMAIL = 'contacto@defensayjusticia.cl';
export const MAILTO_HREF = `mailto:${EMAIL}`;
