import type { LucideIcon } from 'lucide-react';

/**
 * Tipos de las 11 subpáginas penales (FORMATO_SUBPAGINAS_PENAL.md §10.1).
 *
 * Una sola interfaz `PenalSubpageConfig` describe los 10 bloques de la subpágina.
 * Las diferencias entre subpáginas se expresan en `variants` (3 enums) — el
 * template las consume para activar/ocultar contenido sin duplicar componentes.
 */

export type PenalSubpageSlug =
  | 'defensa-activa'
  | 'resguardo-de-derechos'
  | 'control-de-detencion'
  | 'querellas'
  | 'delitos-sexuales'
  | 'delitos-contra-las-personas'
  | 'delitos-contra-la-propiedad'
  | 'delitos-de-la-ley-de-transito'
  | 'manejo-en-estado-de-ebriedad'
  | 'ley-20-000-drogas'
  | 'delitos-contra-la-funcion-publica';

export interface PenalSubpageVariants {
  subpageType: 'defense-approach' | 'specific-crime' | 'procedural-stage';
  audience: 'imputado' | 'victima' | 'both';
  /** Texto del chip rojo en hero. null si no aplica. */
  criticalDeadline: string | null;
  /** 'high' agrega disclaimer extra de anonimato y reserva. */
  sensitivity: 'high' | 'standard';
}

// ─────────────────────────── Bloque 1 — Hero

export interface PenalSubpageHero {
  eyebrow: string;
  titlePlain: string;
  titleAccent: string;
  titleEnd: string;
  /** 2 párrafos separados por \n\n */
  subhead: string;
  trustChips: string[];
  waMessage: string;
}

// ─────────────────────────── Bloque 3 — Audience splitter

export interface AudienceCard {
  icon: LucideIcon;
  audience: 'imputado' | 'victima' | 'familia';
  title: string;
  body: string;
  ctaLabel: string;
  waMessage: string;
  /** Link opcional a subpágina más específica. */
  detailLink?: { label: string; href: string };
  /** Acento de color por card: rojo para urgencia, gold para neutralidad, slate para reflexión. */
  accent: 'urgent' | 'gold' | 'slate';
}

// ─────────────────────────── Bloque 4 — Plazos legales

export interface PlazoRow {
  plazo: string;
  from: string;
  whatHappens: string;
  whatWeDo: string;
}

export interface CrimeSentenceRow {
  figure: string;
  baseSentence: string;
  aggravators: string;
  mitigators: string;
}

// ─────────────────────────── Bloque 5 — Proceso

export interface ProcessStepPenal {
  num: string;
  when: string;
  what: string;
  receive: string;
  icon?: LucideIcon;
}

// ─────────────────────────── Bloque 7 — Lead lawyer

export interface PenalLawyer {
  name: string;
  role: string;
  image: string;
  bio: string;
  emblematic: string;
  linkedin?: string;
  waDirect?: string;
}

// ─────────────────────────── Bloque 8 — Casos resueltos

export interface ResolvedCasePenal {
  date: string;
  type: string;
  venue: string;
  outcome: string;
  /** Marca como ejemplo mientras el cliente no entregue casos reales. */
  placeholder?: boolean;
}

// ─────────────────────────── Bloque 10 — CTA final / related

export interface RelatedSubpage {
  href: string;
  title: string;
  body: string;
}

// ─────────────────────────── ROOT

export interface PenalSubpageConfig {
  slug: PenalSubpageSlug;
  url: string;
  /** Para redirect 301 desde URL antigua WP. */
  oldUrl?: string;

  variants: PenalSubpageVariants;

  meta: {
    title: string;
    description: string;
    ogImage?: string;
  };

  hero: PenalSubpageHero;

  /** Bloque 2 — Definición rápida (50-80 palabras citables por LLMs). */
  quickDefinition: {
    h2: string;
    body: string;
    /** Link a fuente oficial (bcn.cl, pjud.cl, dpp.cl). */
    sourceLink?: { label: string; href: string };
  };

  /** Bloque 3 — Splitter audiencia. 2-3 cards según variants.audience. */
  audienceSplitter: {
    h2: string;
    intro?: string;
    cards: AudienceCard[];
  };

  /** Bloque 4 — Tabla plazos legales. */
  legalDeadlines: {
    h2: string;
    intro: string;
    rows: PlazoRow[];
    sentenceTable?: {
      h3: string;
      rows: CrimeSentenceRow[];
    };
  };

  /** Bloque 5 — Cómo defendemos. 4-6 pasos. */
  process: {
    h2: string;
    intro?: string;
    steps: ProcessStepPenal[];
    /** Mensaje WA del paso 1. */
    waMessage: string;
  };

  /** Bloque 6 — Documentos necesarios. Solo si subpageType !== 'defense-approach'. */
  documents?: {
    h2: string;
    intro: string;
    items: string[];
    fallbackNote: string;
  };

  /** Bloque 7 — Lead lawyer. */
  lawyer: {
    h2: string;
    lead: PenalLawyer;
    investigatorNote: string;
  };

  /** Bloque 8 — Casos resueltos del subservicio. */
  resolvedCases: {
    h2: string;
    intro: string;
    cases: ResolvedCasePenal[];
  };

  /** Bloque 9 — FAQ específico. 6-8 preguntas con FAQPage schema. */
  faq: {
    h2: string;
    intro?: string;
    items: { q: string; a: string }[];
  };

  /** Bloque 10 — CTA final + servicios relacionados. */
  ctaFinal: {
    h2: string;
    intro: string;
    waMessage: string;
    confidentialityDisclaimer?: string;
    relatedServices: RelatedSubpage[];
  };
}
