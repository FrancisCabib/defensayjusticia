import {
  Calculator,
  Receipt,
  FileText,
  AlertTriangle,
  Building,
  Briefcase,
  ClipboardCheck,
  Calendar,
  Award,
  Clock,
  Target,
} from 'lucide-react';
import type { AreaConfig } from './types';

export const tributarioArea: AreaConfig = {
  slug: 'tributario',
  url: '/derecho-tributario',
  identityIcon: Calculator,

  meta: {
    title: 'Abogado Tributario en Copiapó | Defensa y Justicia',
    description:
      'Defensa ante el SII en Copiapó: citaciones, liquidaciones, fiscalizaciones y prescripción tributaria. Hemos rebajado deudas tributarias hasta en 92%.',
  },

  hero: {
    eyebrow: 'Derecho Tributario',
    titlePlain: 'Defensa ante el',
    titleAccent: 'SII',
    titleEnd: 'y la Tesorería',
    valueProp:
      '¿Te llegó una citación del SII, una liquidación mal calculada o un giro impagable? Frenamos los recargos, revisamos la prescripción y armamos la defensa ante el Tribunal Tributario y Aduanero de Atacama.',
    statChip: 'Rebajas hasta 92%',
    contactHint: 'Diagnóstico tributario sin compromiso',
  },

  subservices: {
    eyebrow: 'Cómo te ayudamos',
    title: 'Defensa tributaria',
    titleAccent: 'integral',
    titleEnd: 'en Atacama',
    intro:
      'Cada notificación del SII tiene un plazo y una estrategia. Estos son los procedimientos en los que más intervenimos.',
    items: [
      {
        slug: 'citaciones-sii',
        icon: AlertTriangle,
        title: 'Citaciones del SII',
        oneliner: 'Tienes 1 mes para responder. Una mala respuesta termina en liquidación.',
        href: '/derecho-tributario/citaciones-sii',
      },
      {
        slug: 'liquidaciones-sii-mal-calculadas',
        icon: Receipt,
        title: 'Liquidaciones mal calculadas',
        oneliner: 'Revisamos cada partida y reclamamos lo que no corresponde antes de que pase a giro.',
        href: '/derecho-tributario/liquidaciones-sii-mal-calculadas',
      },
      {
        slug: 'fiscalizacion-sii',
        icon: ClipboardCheck,
        title: 'Procesos de fiscalización del SII',
        oneliner: 'Acompañamiento durante toda la fiscalización: documentación, plazos y declaraciones.',
        href: '/derecho-tributario/fiscalizacion-sii',
      },
      {
        slug: 'prescripcion-tributaria',
        icon: Calendar,
        title: 'Prescripción tributaria',
        oneliner: '3 o 6 años según el caso. Si el SII llegó tarde, la deuda muere por sí sola.',
        href: '/derecho-tributario/prescripcion-tributaria',
      },
      {
        slug: 'defensa-ante-sii',
        icon: FileText,
        title: 'Defensa de casos ante el SII',
        oneliner: 'Reclamo de liquidaciones, giros y resoluciones ante el TTA de Atacama.',
        href: '/derecho-tributario/defensa-ante-sii',
      },
      {
        slug: 'estatutos-societarios-defectuosos',
        icon: Building,
        title: 'Estatutos societarios defectuosos',
        oneliner: 'Corregimos defectos formales que el SII detecta y usa para impugnar gastos.',
        href: '/derecho-tributario/estatutos-societarios-defectuosos',
      },
      {
        slug: 'fiscalizaciones-inspeccion-del-trabajo',
        icon: Briefcase,
        title: 'Fiscalizaciones de la Inspección del Trabajo',
        oneliner: 'Defensa de la empresa ante actas y multas de la Dirección del Trabajo.',
        href: '/derecho-tributario/fiscalizaciones-inspeccion-del-trabajo',
      },
    ],
  },

  why: {
    eyebrow: 'Por qué con nosotros',
    title: 'Conocemos al SII de',
    titleAccent: 'Atacama',
    titleEnd: 'por dentro',
    intro:
      'Litigamos cada mes en el Tribunal Tributario y Aduanero de la Región. Sabemos cómo construye prueba el SII y cómo se desarma.',
    reasons: [
      {
        icon: Award,
        title: 'Estrategia desde la citación',
        body:
          'No esperamos a la liquidación. Intervenir desde la citación (30 días) evita que la deuda se consolide y reduce el monto final hasta en 90%.',
      },
      {
        icon: Clock,
        title: 'Manejo de plazos',
        body:
          'Los plazos tributarios son fatales y no admiten prórroga. Llevamos control estricto desde el primer día para no perder etapas procesales.',
      },
      {
        icon: Target,
        title: 'Defensa documental',
        body:
          'Reconstruimos contabilidad, respaldamos gastos rechazados y pedimos peritajes contables cuando el SII los aplica de forma artificiosa.',
      },
    ],
    metrics: [
      { num: '92%', label: 'Rebaja máxima lograda' },
      { num: '30 días', label: 'Plazo para responder citación' },
      { num: '3 años', label: 'Prescripción ordinaria' },
      { num: '6 años', label: 'Prescripción extraordinaria' },
    ],
  },

  team: {
    eyebrow: 'Equipo especializado',
    title: 'El abogado que llevará',
    titleAccent: 'tu defensa tributaria',
    intro:
      'Un abogado tributarista con experiencia ante el SII y el Tribunal Tributario y Aduanero de Atacama, apoyado por contadores cuando el caso lo requiere.',
    members: [
      {
        name: 'Iván Sáez Fernandoy',
        role: 'Abogado · Derecho Tributario y Penal Económico',
        image: '/equipo/ivan-saez.webp',
      },
    ],
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que nos preguntan',
    titleAccent: 'sobre el SII',
    intro:
      'Si te llegó una notificación del SII, no esperes. Los plazos tributarios son fatales.',
    items: [
      {
        q: 'Me llegó una citación del SII, ¿qué hago?',
        a: 'La citación es la antesala de la liquidación. Tienes 30 días para responder por escrito justificando las partidas observadas. Una mala respuesta convierte la citación en deuda firme. Lo primero es revisar qué períodos y partidas observa el SII y reunir respaldo documental.',
      },
      {
        q: '¿Qué es la prescripción tributaria y cuándo aplica?',
        a: 'El SII tiene 3 años para revisar declaraciones presentadas y 6 años si no presentaste o si la declaración fue maliciosamente falsa. Cumplido el plazo sin actuación válida, la deuda muere. Muchas deudas pueden defenderse sólo por prescripción.',
      },
      {
        q: '¿Conviene firmar el "Acta de Conciliación" con el SII?',
        a: 'Depende. La conciliación obliga al SII a rebajar parte del monto si reconoces el resto. Si vas a perder en juicio, conviene. Si tu defensa es sólida, mejor reclamar al TTA. Lo evaluamos caso a caso con números encima.',
      },
      {
        q: '¿Cuánto demora un reclamo en el Tribunal Tributario?',
        a: 'Entre 12 y 24 meses en primera instancia, dependiendo de la complejidad. La buena noticia es que mientras dura el reclamo, no se puede cobrar la deuda ni iniciar embargos.',
      },
      {
        q: 'Ya pagué pero pagué de más, ¿puedo recuperarlo?',
        a: 'Sí, dentro de 3 años desde el pago. Se solicita devolución administrativa y, si el SII niega, se reclama en el TTA. Recuperamos pagos indebidos de IVA, renta y patentes municipales.',
      },
      {
        q: '¿Atienden empresas o sólo personas?',
        a: 'Atendemos ambas. Llevamos casos de personas naturales (boleteo, segunda categoría) y empresas (IVA, renta, gastos rechazados, multas por no emisión). Para empresas grandes coordinamos con sus contadores externos.',
      },
    ],
  },

  relatedBlog: {
    eyebrow: 'Guías tributarias',
    title: 'Aprende sobre',
    titleAccent: 'tributación y SII',
    intro:
      'Guías prácticas escritas por nuestros abogados sobre procedimientos tributarios reales.',
    posts: [
      {
        id: 1,
        title: 'Citaciones del SII: cómo responder a tiempo y bien',
        excerpt:
          'Plazo de 30 días, qué documentos pedir y los errores más comunes que terminan en liquidación.',
        date: '2025-08-20T00:00:00',
        slug: 'recibiste-una-citacion-del-sii-preparate-y-responde-a-tiempo',
        readTime: '6 min',
        cover:
          'https://images.unsplash.com/photo-1554224155-1696413565d3?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 2,
        title: 'Prescripción tributaria: cuándo "muere" tu deuda',
        excerpt:
          'Los 3 y 6 años, qué interrumpe el plazo y cómo se prueba la prescripción en el TTA.',
        date: '2025-07-12T00:00:00',
        slug: 'prescripcion-tributaria-guia',
        readTime: '8 min',
        cover:
          'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 3,
        title: 'Fiscalizaciones del SII en Copiapó: qué esperar',
        excerpt:
          'Cómo funciona una fiscalización en terreno y de gabinete, qué piden y qué pueden exigir.',
        date: '2025-06-05T00:00:00',
        slug: 'fiscalizacion-sii-copiapo',
        readTime: '7 min',
        cover:
          'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=900&auto=format&fit=crop&q=70',
      },
    ],
  },
};
