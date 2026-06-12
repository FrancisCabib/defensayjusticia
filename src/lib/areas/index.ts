import { laboralArea } from './laboral';
import { penalArea } from './penal';
import { tributarioArea } from './tributario';
import { civilArea } from './civil';
import { familiarArea } from './familiar';
import type { AreaConfig, AreaSlug } from './types';

export const areas: Record<AreaSlug, AreaConfig> = {
  laboral: laboralArea,
  penal: penalArea,
  tributario: tributarioArea,
  civil: civilArea,
  familiar: familiarArea,
};

export const areaSlugs: AreaSlug[] = Object.keys(areas) as AreaSlug[];

export function getArea(slug: string): AreaConfig | null {
  return (areas as Record<string, AreaConfig>)[slug] ?? null;
}

export type {
  AreaConfig,
  AreaSlug,
  AreaVariants,
  SubserviceItem,
  WhyReason,
  AreaMetric,
  AreaTeamMember,
  TeamLead,
  AreaFAQItem,
  RelatedBlogPost,
  ConsequenceItem,
  AreaConsequence,
  ProcessStep,
  AreaProcess,
  ResolvedCase,
  AreaResolvedCases,
  AreaResource,
  AreaResources,
  AreaCTAFinal,
} from './types';

export { DEFAULT_VARIANTS } from './types';
