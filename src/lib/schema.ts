/**
 * Helpers para Schema.org JSON-LD. Ver FORMATO_PAGINAS_PADRE.md §6.4.
 * 5 schemas obligatorios: LegalService, LocalBusiness/Organization, BreadcrumbList, FAQPage, Person.
 */

import type { AreaConfig, AreaFAQItem, AreaTeamMember, TeamLead } from './areas/types';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://defensayjusticia.cl';
const ORG_ID = `${SITE_URL}/#organization`;

// ─────────────────────────── Organization (un solo lugar en layout)

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': ORG_ID,
    name: 'Defensa & Justicia',
    url: SITE_URL,
    image: `${SITE_URL}/images/logo-og.png`,
    telephone: '+56955391302',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Mackenna #254',
      addressLocality: 'Copiapó',
      addressRegion: 'Atacama',
      addressCountry: 'CL',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -27.3668,
      longitude: -70.3322,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:30',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Copiapó' },
      { '@type': 'AdministrativeArea', name: 'Región de Atacama' },
    ],
  };
}

// ─────────────────────────── LegalService (por área)

export function legalServiceSchema(area: AreaConfig) {
  const cleanName = area.meta.title.split(' | ')[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: `Defensa & Justicia — ${cleanName}`,
    description: area.meta.description,
    url: `${SITE_URL}${area.url}/`,
    areaServed: [
      { '@type': 'City', name: 'Copiapó' },
      { '@type': 'AdministrativeArea', name: 'Región de Atacama' },
    ],
    serviceType: cleanName,
    provider: { '@id': ORG_ID },
    telephone: '+56955391302',
  };
}

// ─────────────────────────── BreadcrumbList

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.href ? { item: `${SITE_URL}${it.href}` } : {}),
    })),
  };
}

// ─────────────────────────── FAQPage

export function faqPageSchema(items: AreaFAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

// ─────────────────────────── Person (por abogado)

export function personSchema(
  person: TeamLead | AreaTeamMember,
  areaKnowsAbout?: string
) {
  const isLead = 'bio' in person;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    worksFor: { '@id': ORG_ID },
    image: person.image,
    ...(areaKnowsAbout ? { knowsAbout: areaKnowsAbout } : {}),
    ...(isLead && 'linkedin' in person && person.linkedin
      ? { sameAs: [person.linkedin] }
      : {}),
  };
}

// ─────────────────────────── Helper: combinar múltiples schemas

export function combineSchemas(...schemas: unknown[]): string {
  return JSON.stringify(schemas.filter(Boolean));
}
