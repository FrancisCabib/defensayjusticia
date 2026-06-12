import type { LaboralSubpageConfig, LaboralSubpageSlug } from './types';
import { nulidadDelDespido } from './nulidad-del-despido';
import { despidosPorNecesidadesDeLaEmpresa } from './despidos-por-necesidades-de-la-empresa';
import { despidosInjustificados } from './despidos-injustificados';
import { autodespidos } from './autodespidos';
import { acosoSexual } from './acoso-sexual';
import { acosoLaboral } from './acoso-laboral';
import { defensaDeTrabajadoresAHonorarios } from './defensa-de-trabajadores-a-honorarios';
import { juiciosDeTutelaLaboral } from './juicios-de-tutela-laboral';

/**
 * Registry de las 8 subpáginas del área de Derecho Laboral. El route handler
 * `derecho-laboral/[slug]` genera una ruta estática por cada una.
 *
 * El tipo `Record` (no `Partial`) obliga a que las 8 claves de
 * `LaboralSubpageSlug` estén presentes — si faltara una, falla el type-check.
 */
export const laboralSubpages: Record<LaboralSubpageSlug, LaboralSubpageConfig> = {
  'nulidad-del-despido': nulidadDelDespido,
  'despidos-por-necesidades-de-la-empresa': despidosPorNecesidadesDeLaEmpresa,
  'despidos-injustificados': despidosInjustificados,
  autodespidos,
  'acoso-sexual': acosoSexual,
  'acoso-laboral': acosoLaboral,
  'defensa-de-trabajadores-a-honorarios': defensaDeTrabajadoresAHonorarios,
  'juicios-de-tutela-laboral': juiciosDeTutelaLaboral,
};

export function getLaboralSubpage(
  slug: string,
): LaboralSubpageConfig | undefined {
  return laboralSubpages[slug as LaboralSubpageSlug];
}

export type { LaboralSubpageConfig, LaboralSubpageSlug };
