import type { FamiliarSubpageConfig, FamiliarSubpageSlug } from './types';
import { pensionDeAlimentos } from './pension-de-alimentos';
import { divorcio } from './divorcio';
import { cuidadoPersonalTuicion } from './cuidado-personal-tuicion';
import { regimenDeVisitas } from './regimen-de-visitas';
import { adopcionYMedidasDeProteccion } from './adopcion-y-medidas-de-proteccion';
import { violenciaIntrafamiliar } from './violencia-intrafamiliar';

/**
 * Registry de las 6 subpáginas del área Familiar. El route handler
 * `derecho-familiar/[slug]` genera una ruta estática por cada una.
 *
 * El tipo `Record` (no `Partial`) obliga a que las 6 claves de
 * `FamiliarSubpageSlug` estén presentes — si faltara una, falla el type-check.
 */
export const familiarSubpages: Record<
  FamiliarSubpageSlug,
  FamiliarSubpageConfig
> = {
  'pension-de-alimentos': pensionDeAlimentos,
  divorcio,
  'cuidado-personal-tuicion': cuidadoPersonalTuicion,
  'regimen-de-visitas': regimenDeVisitas,
  'adopcion-y-medidas-de-proteccion': adopcionYMedidasDeProteccion,
  'violencia-intrafamiliar': violenciaIntrafamiliar,
};

export function getFamiliarSubpage(
  slug: string,
): FamiliarSubpageConfig | undefined {
  return familiarSubpages[slug as FamiliarSubpageSlug];
}

export type { FamiliarSubpageConfig, FamiliarSubpageSlug };
