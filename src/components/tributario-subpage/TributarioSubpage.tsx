'use client';

import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StickyMobileBar } from '@/components/ui/StickyMobileBar';
import { SubpageHero } from './blocks/SubpageHero';
import { QuickDefinition } from './blocks/QuickDefinition';
import { Consequences } from './blocks/Consequences';
import { KeyDataTable } from './blocks/KeyDataTable';
import { DefenseProcess } from './blocks/DefenseProcess';
import { Documents } from './blocks/Documents';
import { LawyerSpotlight } from './blocks/LawyerSpotlight';
import { ResolvedCases } from './blocks/ResolvedCases';
import { SubpageFAQ } from './blocks/SubpageFAQ';
import { SubpageCTA } from './blocks/SubpageCTA';
import {
  getTributarioSubpage,
  type TributarioSubpageSlug,
} from '@/lib/areas/tributario/subpages';

interface Props {
  slug: TributarioSubpageSlug;
}

/**
 * Template orquestador de las subpáginas de Derecho Tributario.
 *
 * Client component que resuelve el config por slug — así los iconos
 * (`LucideIcon`) no cruzan el límite server→client, que es la única razón por
 * la que no recibimos la config como prop directa (mismo patrón que penal).
 *
 * Compone los 10 bloques. El bloque 6 (Documents) solo se renderiza si la
 * config lo trae — las páginas de "mecanismo" lo omiten.
 */
export function TributarioSubpage({ slug }: Props) {
  const config = getTributarioSubpage(slug);
  if (!config) notFound();

  return (
    <>
      <Header />
      <main>
        <SubpageHero config={config} />            {/* 1 */}
        <QuickDefinition config={config} />        {/* 2 */}
        <Consequences config={config} />           {/* 3 */}
        <KeyDataTable config={config} />           {/* 4 */}
        <DefenseProcess config={config} />         {/* 5 */}
        {config.documents && <Documents config={config} />} {/* 6 */}
        <LawyerSpotlight config={config} />        {/* 7 */}
        <ResolvedCases config={config} />          {/* 8 */}
        <SubpageFAQ config={config} />             {/* 9 */}
        <SubpageCTA config={config} />             {/* 10 */}
      </main>
      <Footer />
      <StickyMobileBar waMessage={config.hero.waMessage} />
    </>
  );
}
