import type { LucideIcon } from 'lucide-react';

/**
 * Tipos de las 8 subpáginas de Derecho Laboral.
 *
 * Una sola interfaz `LaboralSubpageConfig` describe los 10 bloques de la
 * subpágina. Espeja la arquitectura de `PenalSubpageConfig`, pero el área
 * laboral tiene su propia identidad: el eje de conversión es el RELOJ —
 * los plazos del Código del Trabajo (60 días hábiles para demandar) — y
 * el dinero recuperable, expresado en la tabla de indemnizaciones que
 * sustituye a la `sentenceTable` penal (allá se muestra lo que se arriesga;
 * aquí, lo que se recupera).
 */

export type LaboralSubpageSlug =
  | 'nulidad-del-despido'
  | 'despidos-por-necesidades-de-la-empresa'
  | 'despidos-injustificados'
  | 'autodespidos'
  | 'acoso-sexual'
  | 'acoso-laboral'
  | 'defensa-de-trabajadores-a-honorarios'
  | 'juicios-de-tutela-laboral';

export interface LaboralSubpageVariants {
  /** Familia del caso — agrupa semánticamente las 8 subpáginas. */
  caseType: 'despido' | 'acoso' | 'honorarios' | 'tutela';
  /** Destinatario principal — define el tono del hero y del splitter. */
  audience: 'despedido' | 'acosado' | 'honorario';
  /** Texto del chip rojo en hero (plazo crítico). null si no aplica. */
  criticalDeadline: string | null;
  /** 'high' agrega disclaimer extra de anonimato y reserva (acoso). */
  sensitivity: 'high' | 'standard';
}

// ─────────────────────────── Bloque 1 — Hero

export interface LaboralSubpageHero {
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
  audience: 'despedido' | 'acosado' | 'honorario' | 'activo' | 'familia';
  title: string;
  body: string;
  ctaLabel: string;
  waMessage: string;
  /** Link opcional a subpágina laboral más específica. */
  detailLink?: { label: string; href: string };
  /** urgent = plazo corriendo (rojo) · primary = acción principal (azul) · slate = consulta/reflexión. */
  accent: 'urgent' | 'primary' | 'slate';
}

// ─────────────────────────── Bloque 4 — Plazos legales

export interface PlazoRow {
  plazo: string;
  from: string;
  whatHappens: string;
  whatWeDo: string;
}

/** Tabla de indemnizaciones — equivalente laboral de la `sentenceTable` penal. */
export interface CompensationRow {
  /** Concepto recuperable: "Indemnización por años de servicio". */
  concept: string;
  /** Cómo se calcula. */
  basis: string;
  /** En qué casos aplica. */
  applies: string;
  /** Referencia legal o tope. */
  reference: string;
}

// ─────────────────────────── Bloque 5 — Proceso

export interface ProcessStepLaboral {
  num: string;
  when: string;
  what: string;
  receive: string;
  icon?: LucideIcon;
}

// ─────────────────────────── Bloque 7 — Abogado líder

export interface LaboralLawyer {
  name: string;
  role: string;
  image: string;
  bio: string;
  emblematic: string;
  linkedin?: string;
  waDirect?: string;
}

// ─────────────────────────── Bloque 8 — Casos resueltos

export interface ResolvedCaseLaboral {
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

export interface LaboralSubpageConfig {
  slug: LaboralSubpageSlug;
  url: string;
  /** Para redirect 301 desde URL antigua WP. */
  oldUrl?: string;

  variants: LaboralSubpageVariants;

  meta: {
    title: string;
    description: string;
    ogImage?: string;
  };

  hero: LaboralSubpageHero;

  /** Bloque 2 — Definición rápida (50-80 palabras citables por LLMs). */
  quickDefinition: {
    h2: string;
    body: string;
    /** Link a fuente oficial (bcn.cl, dt.gob.cl, pjud.cl). */
    sourceLink?: { label: string; href: string };
  };

  /** Bloque 3 — Splitter por situación del trabajador. 2-3 cards. */
  audienceSplitter: {
    h2: string;
    intro?: string;
    cards: AudienceCard[];
  };

  /** Bloque 4 — Tabla de plazos + tabla de indemnizaciones recuperables. */
  legalDeadlines: {
    h2: string;
    intro: string;
    rows: PlazoRow[];
    compensationTable?: {
      h3: string;
      intro?: string;
      rows: CompensationRow[];
    };
  };

  /** Bloque 5 — Cómo trabajamos el caso. 5-6 pasos. */
  process: {
    h2: string;
    intro?: string;
    steps: ProcessStepLaboral[];
    /** Mensaje WA del paso 1. */
    waMessage: string;
  };

  /** Bloque 6 — Antecedentes que necesitamos del trabajador. */
  documents?: {
    h2: string;
    intro: string;
    items: string[];
    fallbackNote: string;
  };

  /** Bloque 7 — Abogada/o líder del caso. */
  lawyer: {
    h2: string;
    lead: LaboralLawyer;
    /** Nota de apoyo procesal/probatorio — equivalente del `investigatorNote` penal. */
    supportNote: string;
  };

  /** Bloque 8 — Casos resueltos del subservicio. */
  resolvedCases: {
    h2: string;
    intro: string;
    cases: ResolvedCaseLaboral[];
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
