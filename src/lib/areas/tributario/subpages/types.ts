import type { LucideIcon } from 'lucide-react';

/**
 * Tipos de las 7 subpáginas de Derecho Tributario.
 *
 * Una sola interfaz `TributarioSubpageConfig` describe los 10 bloques. La
 * diferenciación entre páginas NO está en la estructura sino en el contenido:
 * cada `keyData` (tabla central) es genuinamente distinta — ese es el
 * antídoto contra el contenido casi-duplicado detectado en la auditoría del
 * WP original (las 6 subpáginas SII compartían esqueleto de H2 idéntico).
 *
 * Modelo arquitectónico: subpáginas penales (`lib/areas/penal/subpages`).
 */

export type TributarioSubpageSlug =
  | 'prescripcion-tributaria'
  | 'citaciones-sii'
  | 'fiscalizacion-sii'
  | 'liquidaciones-sii-mal-calculadas'
  | 'defensa-ante-sii'
  | 'estatutos-societarios-defectuosos'
  | 'fiscalizaciones-inspeccion-del-trabajo';

export interface TributarioSubpageVariants {
  /** Texto del chip rojo del hero. null si la página no es time-critical. */
  criticalDeadline: string | null;
}

// ─────────────────────────── Bloque 1 — Hero

export interface SubpageStat {
  value: string;
  label: string;
}

export interface TributarioHero {
  eyebrow: string;
  titlePlain: string;
  titleAccent: string;
  titleEnd: string;
  /** 2 párrafos separados por \n\n */
  subhead: string;
  trustChips: string[];
  /** 3 cifras del card lateral del hero. */
  stats: SubpageStat[];
  /** Pull-quote del card lateral. */
  pullQuote: string;
  waMessage: string;
}

// ─────────────────────────── Bloque 2 — Definición citable (GEO)

export interface QuickDefinitionBlock {
  h2: string;
  /** 50-90 palabras citables por LLMs. **negrita** con doble asterisco. */
  body: string;
  /** Link a fuente oficial (bcn.cl, sii.cl, dt.gob.cl). */
  sourceLink?: { label: string; href: string };
}

// ─────────────────────────── Bloque 3 — Consecuencias (split antes/después)

export interface ConsequencesColumn {
  title: string;
  points: string[];
}

export interface ConsequencesBlock {
  eyebrow: string;
  /** Usa `·` para marcar el acento italic (ver AccentHeading). */
  h2: string;
  intro?: string;
  /** Columna roja — qué pasa si enfrenta el problema sin asesoría. */
  alone: ConsequencesColumn;
  /** Columna oscura/gold — qué cambia con Defensa & Justicia. */
  withUs: ConsequencesColumn;
}

// ─────────────────────────── Bloque 4 — Tabla de datos clave

export interface KeyDataRow {
  /** Tantas celdas como columnas en `head`. La 1ª se renderiza como "stamp". */
  cells: string[];
  /** Fila crítica → destacada en rojo. */
  critical?: boolean;
}

export interface KeyDataBlock {
  eyebrow: string;
  h2: string;
  intro: string;
  /** Cabeceras de columna (3 o 4). La última se estiliza como "qué hacemos". */
  head: string[];
  rows: KeyDataRow[];
  /** Disclaimer al pie (cifras referenciales, fuente legal). */
  note?: string;
}

// ─────────────────────────── Bloque 5 — Proceso de defensa

export interface ProcessStep {
  num: string;
  when: string;
  what: string;
  receive: string;
  icon?: LucideIcon;
}

export interface ProcessBlock {
  h2: string;
  intro?: string;
  steps: ProcessStep[];
  waMessage: string;
}

// ─────────────────────────── Bloque 6 — Documentos (condicional)

export interface DocumentsBlock {
  h2: string;
  intro: string;
  items: string[];
  fallbackNote: string;
}

// ─────────────────────────── Bloque 7 — Abogado a cargo

export interface SubpageLawyer {
  name: string;
  role: string;
  image: string;
  bio: string;
  emblematic: string;
  /** Credenciales / áreas de especialización en chips. */
  credentials: string[];
  linkedin?: string;
  waDirect?: string;
}

export interface LawyerBlock {
  h2: string;
  lead: SubpageLawyer;
  /** Nota del apoyo multidisciplinario (contadores / auditores). */
  supportNote: string;
}

// ─────────────────────────── Bloque 8 — Casos resueltos

export interface ResolvedCase {
  date: string;
  type: string;
  venue: string;
  outcome: string;
  /** Marca como ejemplo mientras el cliente no entregue casos reales. */
  placeholder?: boolean;
}

export interface ResolvedCasesBlock {
  h2: string;
  intro: string;
  cases: ResolvedCase[];
}

// ─────────────────────────── Bloque 9 — FAQ

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqBlock {
  h2: string;
  intro?: string;
  /** 6-8 preguntas. El route handler emite FAQPage schema desde aquí. */
  items: FaqItem[];
}

// ─────────────────────────── Bloque 10 — CTA final + relacionados

export interface RelatedSubpage {
  href: string;
  title: string;
  body: string;
}

export interface CtaBlock {
  h2: string;
  intro: string;
  waMessage: string;
  /** 4 garantías de conversión (sin costo, por escrito, etc.). */
  guarantees: string[];
  /** Mantra de cierre editorial. */
  mantra: { line1: string; line2: string };
  relatedServices: RelatedSubpage[];
}

// ─────────────────────────── ROOT

export interface TributarioSubpageConfig {
  slug: TributarioSubpageSlug;
  url: string;
  /** URL antigua del WP para el redirect 301. */
  oldUrl?: string;

  variants: TributarioSubpageVariants;

  meta: {
    title: string;
    description: string;
    ogImage?: string;
  };

  hero: TributarioHero;
  quickDefinition: QuickDefinitionBlock;
  consequences: ConsequencesBlock;
  keyData: KeyDataBlock;
  process: ProcessBlock;
  /** Bloque 6 — solo si la página lo trae (páginas procedimentales). */
  documents?: DocumentsBlock;
  lawyer: LawyerBlock;
  resolvedCases: ResolvedCasesBlock;
  faq: FaqBlock;
  ctaFinal: CtaBlock;
}
