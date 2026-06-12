import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FamiliarSubpage } from '@/components/familiar-subpage/FamiliarSubpage';
import {
  familiarSubpages,
  getFamiliarSubpage,
  type FamiliarSubpageSlug,
} from '@/lib/areas/familiar/subpages';

import {
  breadcrumbSchema,
  faqPageSchema,
  combineSchemas,
} from '@/lib/schema';

interface RouteProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://defensayjusticia.cl';
const ORG_ID = `${SITE_URL}/#organization`;

export async function generateStaticParams() {
  return Object.keys(familiarSubpages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getFamiliarSubpage(slug);
  if (!config) return {};
  return {
    title: config.meta.title,
    description: config.meta.description,
    alternates: { canonical: `${SITE_URL}${config.url}/` },
    openGraph: {
      title: config.meta.title,
      description: config.meta.description,
      url: `${SITE_URL}${config.url}/`,
      siteName: 'Defensa & Justicia',
      locale: 'es_CL',
      type: 'article',
      images: config.meta.ogImage
        ? [
            {
              url: config.meta.ogImage,
              width: 1200,
              height: 630,
              alt: config.meta.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: config.meta.title,
      description: config.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
      },
    },
  };
}

export default async function Page({ params }: RouteProps) {
  const { slug } = await params;
  const config = getFamiliarSubpage(slug);
  if (!config) notFound();

  const cleanName = config.meta.title.split(' | ')[0];

  const schemas = combineSchemas(
    {
      '@context': 'https://schema.org',
      '@type': 'LegalService',
      name: `Defensa & Justicia — ${cleanName}`,
      description: config.meta.description,
      url: `${SITE_URL}${config.url}/`,
      provider: { '@id': ORG_ID },
      serviceType: config.hero.eyebrow,
      areaServed: [
        { '@type': 'City', name: 'Copiapó' },
        { '@type': 'AdministrativeArea', name: 'Región de Atacama' },
      ],
      telephone: '+56955391302',
    },
    breadcrumbSchema([
      { name: 'Inicio', href: '/' },
      { name: 'Áreas legales' },
      { name: 'Derecho Familiar', href: '/derecho-familiar' },
      { name: config.hero.titleAccent, href: config.url },
    ]),
    faqPageSchema(config.faq.items),
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: config.lawyer.lead.name,
      jobTitle: config.lawyer.lead.role,
      worksFor: { '@id': ORG_ID },
      image: config.lawyer.lead.image,
      knowsAbout: config.hero.eyebrow,
      ...(config.lawyer.lead.linkedin
        ? { sameAs: [config.lawyer.lead.linkedin] }
        : {}),
    },
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemas }}
      />
      <FamiliarSubpage slug={slug as FamiliarSubpageSlug} />
    </>
  );
}
