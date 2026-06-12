import type { LucideIcon } from 'lucide-react';

export type AreaSlug = 'laboral' | 'penal' | 'tributario' | 'civil' | 'familiar';

// ─────────────────────────── Subservices

export interface SubserviceItem {
  slug: string;
  icon: LucideIcon;
  title: string;
  oneliner: string;
  href: string;
}

// ─────────────────────────── Why this area

export interface WhyReason {
  icon: LucideIcon;
  title: string;
  body: string;
  /** Marca esta razón como #1 (usado cuando variants.priceTransparency === 'lead'). */
  lead?: boolean;
}

export interface AreaMetric {
  num: string;
  label: string;
}

// ─────────────────────────── Team

export interface AreaTeamMember {
  name: string;
  role: string;
  image: string;
}

export interface TeamLead {
  name: string;
  role: string;
  image: string;
  bio: string;
  emblematic: string;
  linkedin?: string;
  waDirect?: string;
}

// ─────────────────────────── FAQ

export interface AreaFAQItem {
  q: string;
  a: string;
  category?: 'plazo' | 'precio' | 'alternativa' | 'proceso' | 'documentos' | 'otros';
}

// ─────────────────────────── Related blog (legacy + used by Resources)

export interface RelatedBlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  readTime: string;
  cover: string;
}

// ─────────────────────────── NEW — Variants by intent

export interface AreaVariants {
  /** Activa badge pulsante verde "Atención 24/7" en Hero (Penal). */
  urgency24x7: boolean;
  /** Activa badge "100% confidencial" en Hero + disclaimer en CTAForm (Penal/Familiar). */
  confidentialityFirst: boolean;
  /** Chip rojo con plazo legal en Hero (Laboral 60d, Tributario 30d). null si no aplica. */
  deadlineCountdown: string | null;
  /** Peso visual del bloque "consecuencias". */
  consequenceWeight: 'low' | 'med' | 'high';
  /** Civil tiene 'lead' (honorarios fijos como diferenciador #1). El resto 'support'. */
  priceTransparency: 'lead' | 'support';
}

export const DEFAULT_VARIANTS: AreaVariants = {
  urgency24x7: false,
  confidentialityFirst: false,
  deadlineCountdown: null,
  consequenceWeight: 'med',
  priceTransparency: 'support',
};

// ─────────────────────────── NEW — Bloque 3: Consequence (loss aversion)

export interface ConsequenceItem {
  icon: LucideIcon;
  title: string;
  body: string;
}

export interface AreaConsequence {
  eyebrow: string;
  title: string;
  titleAccent: string;
  titleEnd?: string;
  subhead?: string;
  items: ConsequenceItem[]; // 1-3 según consequenceWeight
  waMessage: string;
}

// ─────────────────────────── NEW — Bloque 4: Process (parametrizado por área)

export interface ProcessStep {
  when: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface AreaProcess {
  eyebrow: string;
  title: string;
  titleAccent: string;
  titleEnd?: string;
  intro?: string;
  steps: ProcessStep[]; // 5-6
  waMessage: string;
}

// ─────────────────────────── NEW — Bloque 7: Resolved cases (Hall of Fame)

export interface ResolvedCase {
  date: string;
  type: string;
  venue: string;
  outcome: string;
  placeholder?: boolean;
}

export interface AreaResolvedCases {
  eyebrow: string;
  title: string;
  titleAccent: string;
  titleEnd?: string;
  intro: string;
  cases: ResolvedCase[]; // 3-6
}

// ─────────────────────────── NEW — Bloque 9: Resources (cluster + tools)

export interface AreaResource {
  type: 'calculator' | 'pdf' | 'external-tool';
  title: string;
  href: string;
  description?: string;
  placeholder?: boolean;
}

export interface AreaResources {
  eyebrow: string;
  title: string;
  titleAccent: string;
  titleEnd?: string;
  intro: string;
  blogCategorySlug?: string;
  posts: RelatedBlogPost[]; // fallback hardcoded mientras WP no esté cableado
  tools: AreaResource[]; // 1-2
}

// ─────────────────────────── NEW — Bloque 10: CTA final

export interface AreaCTAFinal {
  eyebrow: string;
  title: string;
  titleAccent: string;
  titleEnd?: string;
  intro: string;
  waMessage: string;
  guarantees: string[]; // 4
}

// ─────────────────────────── ROOT

export interface AreaConfig {
  slug: AreaSlug;
  url: string;
  identityIcon: LucideIcon;

  meta: {
    title: string;
    description: string;
    ogImage?: string;
  };

  hero: {
    eyebrow: string;
    titlePlain: string;
    titleAccent: string;
    titleEnd: string;
    valueProp: string;
    statChip: string;
    contactHint: string;
    /** Mensaje WA pre-poblado para el CTA del Hero. Si falta, se infiere. */
    waMessage?: string;
    /** 3 chips de confianza visibles en el Hero (V2). Si falta, se usa statChip. */
    trustChips?: string[];
  };

  subservices: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    titleEnd: string;
    intro: string;
    items: SubserviceItem[];
  };

  why: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    titleEnd: string;
    intro: string;
    reasons: WhyReason[];
    metrics: AreaMetric[];
  };

  team: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    /** Estructura V1 (legacy): grid plano de 3 miembros. */
    members: AreaTeamMember[];
    /** V2: lead destacado con bio + caso emblemático. Opcional. */
    lead?: TeamLead;
    /** V2: equipo de soporte (sustituye `members` si `lead` está presente). */
    support?: AreaTeamMember[];
  };

  faq: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    items: AreaFAQItem[];
  };

  /** @deprecated Usar `resources` (V2). Se mantiene para compatibilidad con áreas no migradas. */
  relatedBlog: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    posts: RelatedBlogPost[];
  };

  // ─────── V2 — todos opcionales para migración progresiva por área ───────

  variants?: AreaVariants;
  consequence?: AreaConsequence;
  process?: AreaProcess;
  resolvedCases?: AreaResolvedCases;
  resources?: AreaResources;
  ctaFinal?: AreaCTAFinal;
}
