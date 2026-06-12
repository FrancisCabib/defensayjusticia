import type { PenalSubpageConfig, PenalSubpageSlug } from './types';
import { defensaActiva } from './defensa-activa';
import { resguardoDeDerechos } from './resguardo-de-derechos';
import { controlDeDetencion } from './control-de-detencion';
import { querellas } from './querellas';
import { delitosSexuales } from './delitos-sexuales';
import { delitosContraLasPersonas } from './delitos-contra-las-personas';
import { delitosContraLaPropiedad } from './delitos-contra-la-propiedad';
import { delitosDeLaLeyDeTransito } from './delitos-de-la-ley-de-transito';
import { manejoEnEstadoDeEbriedad } from './manejo-en-estado-de-ebriedad';
import { ley20000Drogas } from './ley-20-000-drogas';
import { delitosContraLaFuncionPublica } from './delitos-contra-la-funcion-publica';

/**
 * Registry de las 11 subpáginas del área Penal. Todas implementadas: el route
 * handler `derecho-penal/[slug]` genera una ruta estática por cada una.
 *
 * El tipo `Record` (no `Partial`) obliga a que las 11 claves de
 * `PenalSubpageSlug` estén presentes — si faltara una, falla el type-check.
 */
export const penalSubpages: Record<PenalSubpageSlug, PenalSubpageConfig> = {
  'defensa-activa': defensaActiva,
  'resguardo-de-derechos': resguardoDeDerechos,
  'control-de-detencion': controlDeDetencion,
  querellas,
  'delitos-sexuales': delitosSexuales,
  'delitos-contra-las-personas': delitosContraLasPersonas,
  'delitos-contra-la-propiedad': delitosContraLaPropiedad,
  'delitos-de-la-ley-de-transito': delitosDeLaLeyDeTransito,
  'manejo-en-estado-de-ebriedad': manejoEnEstadoDeEbriedad,
  'ley-20-000-drogas': ley20000Drogas,
  'delitos-contra-la-funcion-publica': delitosContraLaFuncionPublica,
};

export function getPenalSubpage(slug: string): PenalSubpageConfig | undefined {
  return penalSubpages[slug as PenalSubpageSlug];
}

export type { PenalSubpageConfig, PenalSubpageSlug };
