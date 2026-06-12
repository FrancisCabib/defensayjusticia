'use client';

import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StickyMobileBar } from '@/components/ui/StickyMobileBar';
import { PenalSubpageHero } from './blocks/PenalSubpageHero';
import { QuickDefinition } from './blocks/QuickDefinition';
import { AudienceSplitter } from './blocks/AudienceSplitter';
import { LegalDeadlines } from './blocks/LegalDeadlines';
import { PenalProcess } from './blocks/PenalProcess';
import { Documents } from './blocks/Documents';
import { LawyerSpotlight } from './blocks/LawyerSpotlight';
import { PenalResolvedCases } from './blocks/PenalResolvedCases';
import { PenalFAQ } from './blocks/PenalFAQ';
import { PenalCTA } from './blocks/PenalCTA';
import {
  getPenalSubpage,
  type PenalSubpageSlug,
} from '@/lib/areas/penal/subpages';

interface Props {
  slug: PenalSubpageSlug;
}

/**
 * Template orquestador de subpáginas penales.
 *
 * Es un client component que resuelve el config por slug — así los iconos
 * (`LucideIcon`, funciones React) no cruzan el límite server→client, que es
 * la única razón por la que no aceptamos la config como prop directamente.
 *
 * Compone los 10 bloques del esqueleto común (FORMATO_SUBPAGINAS_PENAL.md §5).
 * Bloque 6 (Documents) solo se renderiza si la config lo trae — defense-approach
 * lo omite por especificación.
 */
export function PenalSubpage({ slug }: Props) {
  const config = getPenalSubpage(slug);
  if (!config) notFound();

  const showDocuments =
    config.variants.subpageType !== 'defense-approach' && !!config.documents;

  return (
    <>
      <Header />
      <main>
        <PenalSubpageHero config={config} />          {/* 1 */}
        <QuickDefinition config={config} />           {/* 2 */}
        <AudienceSplitter config={config} />          {/* 3 */}
        <LegalDeadlines config={config} />            {/* 4 */}
        <PenalProcess config={config} />              {/* 5 */}
        {showDocuments && <Documents config={config} />} {/* 6 */}
        <LawyerSpotlight config={config} />           {/* 7 */}
        <PenalResolvedCases config={config} />        {/* 8 */}
        <PenalFAQ config={config} />                  {/* 9 */}
        <PenalCTA config={config} />                  {/* 10 */}
      </main>
      <Footer />
      <StickyMobileBar waMessage={config.hero.waMessage} />
    </>
  );
}
