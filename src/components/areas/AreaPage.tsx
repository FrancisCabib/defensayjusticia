'use client';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CTAForm } from '@/components/sections/CTAForm';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { SectionDivider } from '@/components/ui/motion/SectionDivider';
import { StickyMobileBar } from '@/components/ui/StickyMobileBar';
import { ServiceHero } from './ServiceHero';
import { SubservicesGrid } from './SubservicesGrid';
import { Consequence } from './Consequence';
import { WhyThisArea } from './WhyThisArea';
import { AreaTeam } from './AreaTeam';
import { ResolvedCases } from './ResolvedCases';
import { AreaFAQ } from './AreaFAQ';
import { Resources } from './Resources';
import { RelatedBlog } from './RelatedBlog';
import { AreaProcessTimeline } from './AreaProcessTimeline';
import { AreaCTA } from './AreaCTA';
import { areas, type AreaSlug } from '@/lib/areas';
import { notFound } from 'next/navigation';

interface Props {
  slug: AreaSlug;
}

/**
 * Template unificado para las 5 páginas padre.
 *
 * Renderiza condicionalmente los bloques V2 (Consequence, ResolvedCases, Resources,
 * AreaCTA, AreaProcessTimeline) solo si el config del área los tiene definidos.
 * Las áreas no migradas siguen funcionando con los bloques V1 (ProcessTimeline genérico,
 * RelatedBlog legacy, CTAForm compartido).
 *
 * Referencia: analisis ui/FORMATO_PAGINAS_PADRE.md (12 bloques).
 */
export function AreaPage({ slug }: Props) {
  const area = areas[slug];
  if (!area) notFound();

  // V2 flags por área (presencia de config => renderizar)
  const hasConsequence = !!area.consequence;
  const hasProcess = !!area.process;
  const hasResolvedCases = !!area.resolvedCases;
  const hasResources = !!area.resources;
  const hasCTAFinal = !!area.ctaFinal;

  return (
    <>
      <Header />
      <main>
        {/* 1 — Hero */}
        <ServiceHero area={area} />

        {/* 2 — Subservicios */}
        <SubservicesGrid area={area} />

        {/* Divider white → navy si hay Consequence */}
        {hasConsequence && (
          <div className="bg-white">
            <SectionDivider />
          </div>
        )}

        {/* 3 — Consequence (NUEVO · solo V2) */}
        {hasConsequence && <Consequence area={area} />}

        {/* Divider navy → cloud */}
        {hasConsequence && (
          <div className="bg-slate-900">
            <SectionDivider dark />
          </div>
        )}

        {/* 4 — Process (V2 parametrizado o V1 genérico fallback) */}
        {hasProcess ? <AreaProcessTimeline area={area} /> : <ProcessTimeline />}

        {/* Divider cloud → navy */}
        <div className="bg-cloud">
          <SectionDivider />
        </div>

        {/* 5 — Why this area (navy) */}
        <WhyThisArea area={area} />

        {/* Divider navy → white */}
        <div className="bg-slate-900">
          <SectionDivider dark />
        </div>

        {/* 6 — Team (lead + soporte V2, o grid legacy V1) */}
        <AreaTeam area={area} />

        {/* 7 — Resolved cases (NUEVO · solo V2) */}
        {hasResolvedCases && (
          <>
            <div className="bg-white">
              <SectionDivider variant="line" />
            </div>
            <ResolvedCases area={area} />
          </>
        )}

        {/* Divider antes de FAQ */}
        <div className={hasResolvedCases ? 'bg-cloud' : 'bg-white'}>
          <SectionDivider variant="line" />
        </div>

        {/* 8 — FAQ */}
        <AreaFAQ area={area} />

        {/* Divider antes de recursos */}
        <div className="bg-white">
          <SectionDivider variant="line" />
        </div>

        {/* 9 — Resources (V2 con tools) o RelatedBlog (V1 legacy) */}
        {hasResources ? <Resources area={area} /> : <RelatedBlog area={area} />}

        {/* Divider antes de CTA final */}
        <div className={hasResources ? 'bg-white' : 'bg-cloud'}>
          <SectionDivider />
        </div>

        {/* 10 — CTA final (V2 con WA específico) o CTAForm genérico (V1) */}
        {hasCTAFinal ? <AreaCTA area={area} /> : <CTAForm />}
      </main>

      {/* 11 — Footer */}
      <Footer />

      {/* 12 — Sticky mobile bar (solo si hay V2) */}
      {hasCTAFinal && <StickyMobileBar waMessage={area.ctaFinal!.waMessage} />}
    </>
  );
}
