import type { Metadata } from 'next';
import { AreaPage } from '@/components/areas/AreaPage';
import { areas } from '@/lib/areas';
import {
  legalServiceSchema,
  breadcrumbSchema,
  faqPageSchema,
  personSchema,
  combineSchemas,
} from '@/lib/schema';

const area = areas.tributario;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://defensayjusticia.cl';
const canonicalUrl = `${siteUrl}${area.url}/`;

export const metadata: Metadata = {
  title: area.meta.title,
  description: area.meta.description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: area.meta.title,
    description: area.meta.description,
    url: canonicalUrl,
    siteName: 'Defensa & Justicia',
    locale: 'es_CL',
    type: 'website',
    images: area.meta.ogImage
      ? [
          {
            url: area.meta.ogImage,
            width: 1200,
            height: 630,
            alt: area.meta.title,
          },
        ]
      : undefined,
  },
  twitter: {
    card: 'summary_large_image',
    title: area.meta.title,
    description: area.meta.description,
    images: area.meta.ogImage ? [area.meta.ogImage] : undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

const schemas = combineSchemas(
  legalServiceSchema(area),
  breadcrumbSchema([
    { name: 'Inicio', href: '/' },
    { name: 'Áreas legales' },
    { name: area.hero.eyebrow, href: area.url },
  ]),
  faqPageSchema(area.faq.items),
  area.team.lead ? personSchema(area.team.lead, area.hero.eyebrow) : null,
);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemas }}
      />
      <AreaPage slug="tributario" />
    </>
  );
}
