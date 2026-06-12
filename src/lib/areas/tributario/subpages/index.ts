import type { TributarioSubpageConfig, TributarioSubpageSlug } from './types';
import { prescripcionTributaria } from './prescripcion-tributaria';
import { citacionesSii } from './citaciones-sii';
import { fiscalizacionSii } from './fiscalizacion-sii';
import { liquidacionesSiiMalCalculadas } from './liquidaciones-sii-mal-calculadas';
import { defensaAnteSii } from './defensa-ante-sii';
import { estatutosSocietariosDefectuosos } from './estatutos-societarios-defectuosos';
import { fiscalizacionesInspeccionDelTrabajo } from './fiscalizaciones-inspeccion-del-trabajo';

/**
 * Registry de las 7 subpáginas del área Tributaria. El route handler
 * `derecho-tributario/[slug]` genera una ruta estática por cada una.
 *
 * El tipo `Record` (no `Partial`) obliga a que las 7 claves de
 * `TributarioSubpageSlug` estén presentes — si faltara una, falla el type-check.
 */
export const tributarioSubpages: Record<
  TributarioSubpageSlug,
  TributarioSubpageConfig
> = {
  'prescripcion-tributaria': prescripcionTributaria,
  'citaciones-sii': citacionesSii,
  'fiscalizacion-sii': fiscalizacionSii,
  'liquidaciones-sii-mal-calculadas': liquidacionesSiiMalCalculadas,
  'defensa-ante-sii': defensaAnteSii,
  'estatutos-societarios-defectuosos': estatutosSocietariosDefectuosos,
  'fiscalizaciones-inspeccion-del-trabajo': fiscalizacionesInspeccionDelTrabajo,
};

export function getTributarioSubpage(
  slug: string,
): TributarioSubpageConfig | undefined {
  return tributarioSubpages[slug as TributarioSubpageSlug];
}

export type { TributarioSubpageConfig, TributarioSubpageSlug };
