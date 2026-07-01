/**
 * Fondo compartido del hero: foto del equipo + overlays de legibilidad.
 * Se usa en todos los heros (áreas y subpáginas) para que la imagen sea idéntica
 * en todo el sitio. Es decorativo (aria-hidden); la home lleva su propio hero con
 * alt descriptivo para SEO.
 *
 * Colocar como último elemento antes del contenedor de contenido (`relative z-10`)
 * para que cubra los blobs decorativos que existan en cada hero.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0 z-0 overflow-hidden">
      <img
        src="/equipo/equipo-grupo.webp"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-[50%_30%]"
      />
      {/* Oscurece más el lado de la copia y aclara hacia el equipo/tarjeta */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-slate-900/72 to-slate-900/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
    </div>
  );
}
