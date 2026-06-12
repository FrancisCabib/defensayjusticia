'use client';

import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StickyMobileBar } from '@/components/ui/StickyMobileBar';
import { LaboralSubpageHero } from './blocks/LaboralSubpageHero';
import { QuickDefinition } from './blocks/QuickDefinition';
import { AudienceSplitter } from './blocks/AudienceSplitter';
import { LegalDeadlines } from './blocks/LegalDeadlines';
import { LaboralProcess } from './blocks/LaboralProcess';
import { Documents } from './blocks/Documents';
import { LawyerSpotlight } from './blocks/LawyerSpotlight';
import { LaboralResolvedCases } from './blocks/LaboralResolvedCases';
import { LaboralFAQ } from './blocks/LaboralFAQ';
import { LaboralCTA } from './blocks/LaboralCTA';
import {
  getLaboralSubpage,
  type LaboralSubpageSlug,
} from '@/lib/areas/laboral/subpages';

interface Props {
  slug: LaboralSubpageSlug;
}

/**
 * Template orquestador de las subpáginas de Derecho Laboral.
 *
 * Client component que resuelve el config por slug — así los iconos
 * (`LucideIcon`, funciones React) no cruzan el límite server→client.
 *
 * Compone los 10 bloques del esqueleto común. El Bloque 6 (Documents) solo
 * se renderiza si la config lo trae.
 */
export function LaboralSubpage({ slug }: Props) {
  const config = getLaboralSubpage(slug);
  if (!config) notFound();

  return (
    <>
      <Header />
      <main>
        <LaboralSubpageHero config={config} />        {/* 1 */}
        <QuickDefinition config={config} />           {/* 2 */}
        <AudienceSplitter config={config} />          {/* 3 */}
        <LegalDeadlines config={config} />            {/* 4 */}
        <LaboralProcess config={config} />            {/* 5 */}
        {config.documents && <Documents config={config} />} {/* 6 */}
        <LawyerSpotlight config={config} />           {/* 7 */}
        <LaboralResolvedCases config={config} />      {/* 8 */}
        <LaboralFAQ config={config} />                {/* 9 */}
        <LaboralCTA config={config} />                {/* 10 */}
      </main>
      <Footer />
      <StickyMobileBar waMessage={config.hero.waMessage} />
    </>
  );
}
