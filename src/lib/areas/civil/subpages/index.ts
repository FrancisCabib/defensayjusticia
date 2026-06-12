import type { CivilSubpageConfig, CivilSubpageSlug } from './types';
import { herenciasYPosesionEfectiva } from './herencias-y-posesion-efectiva';
import { juiciosDeArriendo } from './juicios-de-arriendo';
import { juiciosEjecutivos } from './juicios-ejecutivos';
import { contratos } from './contratos';
import { responsabilidadCivil } from './responsabilidad-civil';
import { recursosAdministrativosYReclamaciones } from './recursos-administrativos-y-reclamaciones';

/**
 * Registry de las 6 subpáginas del área Civil. El route handler
 * `derecho-civil/[slug]` genera una ruta estática por cada una.
 *
 * El tipo `Record` (no `Partial`) obliga a que las 6 claves de
 * `CivilSubpageSlug` estén presentes — si faltara una, falla el type-check.
 */
export const civilSubpages: Record<CivilSubpageSlug, CivilSubpageConfig> = {
  'herencias-y-posesion-efectiva': herenciasYPosesionEfectiva,
  'juicios-de-arriendo': juiciosDeArriendo,
  'juicios-ejecutivos': juiciosEjecutivos,
  contratos,
  'responsabilidad-civil': responsabilidadCivil,
  'recursos-administrativos-y-reclamaciones': recursosAdministrativosYReclamaciones,
};

export function getCivilSubpage(slug: string): CivilSubpageConfig | undefined {
  return civilSubpages[slug as CivilSubpageSlug];
}

export type { CivilSubpageConfig, CivilSubpageSlug };
