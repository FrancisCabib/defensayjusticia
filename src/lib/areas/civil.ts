import {
  FileText,
  Home,
  Coins,
  Building2,
  FileSignature,
  Hammer,
  Award,
  Clock,
  Target,
  Scale,
} from 'lucide-react';
import type { AreaConfig } from './types';

export const civilArea: AreaConfig = {
  slug: 'civil',
  url: '/derecho-civil',
  identityIcon: FileText,

  meta: {
    title: 'Abogado Civil en Copiapó | Defensa y Justicia',
    description:
      'Derecho civil en Copiapó: herencias, juicios de arriendo, juicios ejecutivos, contratos, responsabilidad civil y recursos administrativos. Honorarios fijos.',
  },

  hero: {
    eyebrow: 'Derecho Civil',
    titlePlain: 'Soluciones civiles',
    titleAccent: 'claras',
    titleEnd: 'en Atacama',
    valueProp:
      '¿Tienes una herencia que tramitar, un arriendo que recuperar, una deuda que cobrar o una multa administrativa que impugnar? Representamos ante los Juzgados Civiles de Copiapó con honorarios cerrados y plazos definidos por escrito.',
    statChip: 'Honorarios fijos pactados',
    contactHint: 'Primer diagnóstico sin compromiso',
  },

  subservices: {
    eyebrow: 'Cómo te ayudamos',
    title: 'Asuntos civiles',
    titleAccent: 'que resolvemos',
    titleEnd: 'para ti',
    intro:
      'Cada conflicto civil tiene un procedimiento distinto. Estos son los seis tipos de casos que llevamos cada semana ante los Juzgados Civiles de Atacama, el Registro Civil y la Contraloría Regional.',
    items: [
      {
        slug: 'herencias-y-posesion-efectiva',
        icon: Scale,
        title: 'Herencias y posesión efectiva',
        oneliner:
          'Trámite intestado ante Registro Civil, testado ante Juzgado Civil y partición de bienes.',
        href: '/derecho-civil/herencias-y-posesion-efectiva',
      },
      {
        slug: 'juicios-de-arriendo',
        icon: Home,
        title: 'Juicios de arriendo',
        oneliner:
          'Restitución por no pago, terminación de contrato y cobro de rentas bajo Ley 18.101.',
        href: '/derecho-civil/juicios-de-arriendo',
      },
      {
        slug: 'juicios-ejecutivos',
        icon: Coins,
        title: 'Juicios ejecutivos (cobranza)',
        oneliner:
          'Pagarés, cheques, letras y facturas cedidas. Embargo desde la notificación.',
        href: '/derecho-civil/juicios-ejecutivos',
      },
      {
        slug: 'contratos',
        icon: FileSignature,
        title: 'Contratos civiles',
        oneliner:
          'Redacción, revisión y juicios por incumplimiento de obligaciones contractuales.',
        href: '/derecho-civil/contratos',
      },
      {
        slug: 'responsabilidad-civil',
        icon: Hammer,
        title: 'Responsabilidad civil',
        oneliner:
          'Indemnización por daño emergente, lucro cesante y daño moral.',
        href: '/derecho-civil/responsabilidad-civil',
      },
      {
        slug: 'recursos-administrativos-y-reclamaciones',
        icon: Building2,
        title: 'Recursos administrativos',
        oneliner:
          'Reposición, jerárquico, reclamación municipal y dictámenes de Contraloría.',
        href: '/derecho-civil/recursos-administrativos-y-reclamaciones',
      },
    ],
  },

  why: {
    eyebrow: 'Por qué con nosotros',
    title: 'Civil sin sorpresas:',
    titleAccent: 'precio claro',
    titleEnd: 'antes de empezar',
    intro:
      'La mayoría de los conflictos civiles tienen procedimientos predecibles. Lo justo es que tu abogado te diga cuánto, cuándo y qué etapas — por escrito y antes de empezar.',
    reasons: [
      {
        icon: Award,
        title: 'Honorario por trámite',
        body:
          'Cuota fija pactada por escrito por tipo de gestión: posesión efectiva, escritura, juicio. Sin cobros por hora ni por audiencia. En cobranzas, opción de cuota litis.',
      },
      {
        icon: Clock,
        title: 'Gestión judicial diaria',
        body:
          'Revisamos los expedientes electrónicos a diario en el portal del Poder Judicial. No se nos pasan resoluciones, plazos ni notificaciones.',
      },
      {
        icon: Target,
        title: 'Acuerdos antes que juicios',
        body:
          'Cuando hay condiciones, negociamos avenimientos extrajudiciales y reconocimientos de deuda con título ejecutivo. Ahorra años y dinero a ambas partes.',
      },
    ],
    metrics: [
      { num: '+1.000', label: 'Casos totales resueltos' },
      { num: '60%', label: 'Acuerdos extrajudiciales' },
      { num: '20+', label: 'Años de experiencia' },
      { num: 'Fijos', label: 'Honorarios por trámite' },
    ],
  },

  team: {
    eyebrow: 'Equipo especializado',
    title: 'El abogado que llevará',
    titleAccent: 'tu asunto civil',
    intro:
      'Equipo con experiencia ante el Juzgado Civil de Copiapó, el Registro Civil de Atacama, el Conservador de Bienes Raíces y la Contraloría Regional.',
    members: [
      {
        name: 'Jorge Véliz Muñoz',
        role: 'Abogado · Civil y Administrativo',
        image: '/equipo/jorge-veliz.webp',
      },
    ],
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que nos preguntan',
    titleAccent: 'sobre derecho civil',
    intro:
      'Si tu situación civil no calza con ninguna pregunta de aquí, escríbenos por WhatsApp.',
    items: [
      {
        q: '¿Cuánto demora una posesión efectiva?',
        a: 'Si todos los herederos están de acuerdo y la herencia es intestada (sin testamento), entre 2 y 4 meses ante el Registro Civil. Si hay testamento o desacuerdo entre herederos, se tramita ante el Juzgado Civil de Copiapó y demora 6 a 12 meses.',
      },
      {
        q: 'Mi arrendatario no paga, ¿cuándo puedo recuperar mi propiedad?',
        a: 'Tras 2 mensualidades impagas, la ley te habilita a demandar restitución por no pago bajo la Ley 18.101. Desde la notificación de la demanda hasta el lanzamiento con Carabineros, en promedio 4 a 8 meses si el arrendatario no se va antes.',
      },
      {
        q: 'Me deben dinero documentado en un pagaré, ¿cómo cobro?',
        a: 'Vía juicio ejecutivo. El pagaré es título ejecutivo, por lo que con la demanda ya se puede embargar bienes del deudor. Si no se opone, en 4-6 meses tienes orden de remate. Ojo: la acción ejecutiva del pagaré prescribe en 1 año.',
      },
      {
        q: '¿Pueden estudiar un título antes de que compre una propiedad?',
        a: 'Sí. Revisamos los últimos 10 años del Conservador de Bienes Raíces, deudas, gravámenes, prohibiciones y posibles vicios de origen. Es la diligencia mínima antes de pagar el pie de una compraventa.',
      },
      {
        q: 'Me llegó una multa o resolución municipal, ¿qué hago?',
        a: 'Tienes 5 días hábiles desde la notificación para presentar reposición y, en subsidio, jerárquico ante el superior. Si pasa el plazo, se vuelve firme y se cobra coactivamente. Presentamos los recursos el mismo día si llegas con plazo.',
      },
      {
        q: '¿Cobran por horas o por trámite?',
        a: 'Por trámite. Pactamos un monto cerrado al inicio según la complejidad. Cuando hay incertidumbre (juicios largos), pactamos por etapa: contestación, prueba, sentencia. En cobranzas grandes, ofrecemos también modalidad cuota litis.',
      },
    ],
  },

  relatedBlog: {
    eyebrow: 'Guías civiles',
    title: 'Aprende sobre',
    titleAccent: 'derecho civil',
    intro:
      'Guías prácticas escritas por nuestros abogados sobre los conflictos civiles más comunes.',
    posts: [
      {
        id: 1,
        title: 'Cesión de derechos: guía práctica',
        excerpt:
          'Qué es, cuándo conviene, qué riesgos asume el cesionario y qué cláusulas no pueden faltar.',
        date: '2026-03-10T00:00:00',
        slug: 'abogado-cesion-derechos-chile',
        readTime: '5 min',
        cover:
          'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 2,
        title: 'Garantía legal post-navidad: regalo defectuoso',
        excerpt:
          'La Ley del Consumidor protege a quien recibió el regalo. Cómo exigir cambio, devolución o reparación.',
        date: '2026-01-05T00:00:00',
        slug: 'garantia-legal-post-navidad-regalo-defectuoso',
        readTime: '4 min',
        cover:
          'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 3,
        title: 'Posesión efectiva en Chile paso a paso',
        excerpt:
          'Cuándo se hace ante el Registro Civil, cuándo ante el juzgado, costos y errores frecuentes.',
        date: '2025-07-30T00:00:00',
        slug: 'posesion-efectiva-paso-a-paso',
        readTime: '8 min',
        cover:
          'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&auto=format&fit=crop&q=70',
      },
    ],
  },
};
