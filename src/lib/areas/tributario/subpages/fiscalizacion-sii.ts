import {
  FileSearch,
  FolderOpen,
  Search,
  PenLine,
  Scale,
} from 'lucide-react';
import type { TributarioSubpageConfig } from './types';

/**
 * Subpágina tributaria · Fiscalización del SII.
 *
 * Tipo: proceso paraguas. Es el sub-hub del clúster SII — su tabla central
 * es el flujo completo de la fiscalización (notificación → revisión →
 * citación → liquidación → giro), y enlaza a las páginas de cada etapa.
 *
 * Reemplaza la página WP `/derecho-tributario/fiscalizacion-sii-copiapo/`
 * (slug → `fiscalizacion-sii`, con 301).
 */
export const fiscalizacionSii: TributarioSubpageConfig = {
  slug: 'fiscalizacion-sii',
  url: '/derecho-tributario/fiscalizacion-sii',
  oldUrl: '/derecho-tributario/fiscalizacion-sii-copiapo',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Fiscalización del SII en Copiapó | Abogado Tributario',
    description:
      '¿El SII te notificó una fiscalización? En Copiapó te acompañamos en todo el proceso: revisión, citación, liquidación y giro, para evitar cobros indebidos.',
  },

  hero: {
    eyebrow: 'Derecho Tributario · Fiscalización',
    titlePlain: 'Abogado para la',
    titleAccent: 'fiscalización del SII',
    titleEnd: 'en Copiapó',
    subhead:
      'Cuando el SII te notifica una fiscalización, no es una revisión de rutina: es un proceso formal que puede avanzar hasta una liquidación, un giro y el cobro por la Tesorería. Cada respuesta que entregas queda en el expediente.\n\nTe acompañamos en todas las etapas —desde la primera notificación hasta el giro— para que no reconozcas deudas que no te corresponden ni pierdas plazos por el camino.',
    trustChips: [
      'Acompañamiento en todo el proceso',
      'Revisión, citación y liquidación',
      'Tribunal Tributario de Atacama',
    ],
    stats: [
      { value: '5', label: 'Etapas del\nproceso' },
      { value: '1 mes', label: 'Plazo de\nla citación' },
      { value: '90 días', label: 'Para reclamar\nla liquidación' },
    ],
    pullQuote:
      'En una fiscalización, cada documento que entregas puede defenderte o acusarte.',
    waMessage:
      'Hola, el SII me notificó una fiscalización y necesito asesoría. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es un proceso de fiscalización del SII',
    body:
      'La **fiscalización** es el procedimiento con que el SII revisa si un contribuyente declaró y pagó correctamente sus impuestos. Puede ser una revisión masiva (Operación Renta u Operación IVA), una auditoría en profundidad o una fiscalización en terreno. Avanza por etapas: notificación, revisión de antecedentes, **citación** (Art. 63 del Código Tributario), **liquidación** (Art. 24) y **giro** (Art. 37). Si no se controla a tiempo, termina en una deuda cobrada por la Tesorería General de la República.',
    sourceLink: {
      label: 'Código Tributario (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=6374',
    },
  },

  consequences: {
    eyebrow: 'Por qué no enfrentarla solo',
    h2: 'Una fiscalización sin defensa · avanza siempre en tu contra',
    intro:
      'El SII conoce el procedimiento; el contribuyente, casi nunca. Esa asimetría se nota en cada etapa de la fiscalización.',
    alone: {
      title: 'Si enfrentas la fiscalización solo',
      points: [
        'Entregas documentación de más, que abre nuevas observaciones.',
        'Respondes requerimientos sin saber qué busca realmente el SII.',
        'Dejas pasar el plazo de la citación y el caso escala a liquidación.',
        'Aceptas un giro sin revisar si el cálculo es correcto.',
        'Llegas tarde al reclamo: la deuda queda firme e incobrable de revertir.',
      ],
    },
    withUs: {
      title: 'Con un abogado en cada etapa del proceso',
      points: [
        'Revisamos el alcance real del requerimiento antes de entregar nada.',
        'Ordenamos qué documentación conviene aportar y cuál no.',
        'Respondemos la citación dentro de plazo y con respaldo técnico.',
        'Detectamos errores de cálculo en la liquidación y el giro.',
        'Reclamamos a tiempo ante el Tribunal Tributario y suspendemos el cobro.',
      ],
    },
  },

  keyData: {
    eyebrow: 'El flujo de la fiscalización',
    h2: 'Las cinco etapas · de una fiscalización del SII',
    intro:
      'Toda fiscalización recorre el mismo camino. Saber en qué etapa estás define qué plazo corre y qué se puede hacer. Esto es lo que ocurre y lo que hacemos en cada una.',
    head: ['Etapa', 'En qué consiste', 'Plazo / riesgo', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Notificación',
          'El SII te requiere antecedentes, libros o declaraciones.',
          'El plazo lo fija la notificación; no es opcional responder.',
          'Revisamos el alcance del requerimiento y ordenamos la entrega.',
        ],
      },
      {
        cells: [
          'Revisión / auditoría',
          'El SII analiza tu contabilidad y declaraciones en detalle.',
          'Puede durar meses; define el resto del proceso.',
          'Acompañamos cada respuesta para no aportar prueba en contra.',
        ],
      },
      {
        cells: [
          'Citación',
          'El SII formaliza por escrito las diferencias detectadas.',
          '1 mes para responder, prorrogable (Art. 63 CT).',
          'Contestamos la citación con respaldo técnico y legal.',
        ],
        critical: true,
      },
      {
        cells: [
          'Liquidación',
          'El SII determina el impuesto, reajustes, intereses y multas.',
          '90 días hábiles para reclamar ante el TTA (Art. 124 CT).',
          'Reclamamos la liquidación ante el Tribunal Tributario.',
        ],
      },
      {
        cells: [
          'Giro y cobro',
          'La deuda pasa a la Tesorería para su cobro.',
          'Habilita embargos si no se reclamó a tiempo.',
          'Frenamos el cobro y discutimos errores y prescripción.',
        ],
      },
    ],
    note:
      'Etapas del Código Tributario (Arts. 63, 24, 37 y 124). No toda fiscalización llega al giro: el objetivo de la defensa es cerrarla lo antes posible y al menor costo.',
  },

  process: {
    h2: 'Cómo te acompañamos · en la fiscalización',
    intro:
      'Cinco pasos que siguen el ritmo del SII. En cada etapa sabes qué hacemos por ti y qué obtienes.',
    steps: [
      {
        num: '01',
        when: 'Al recibir la notificación',
        what: 'Analizamos qué impuestos y períodos revisa el SII y qué tipo de fiscalización es.',
        receive: 'Un diagnóstico del alcance real del proceso.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primeras semanas',
        what: 'Ordenamos y preparamos la documentación, definiendo qué conviene aportar en cada requerimiento.',
        receive: 'Tu carpeta de antecedentes lista y revisada.',
        icon: FolderOpen,
      },
      {
        num: '03',
        when: 'Durante la revisión',
        what: 'Acompañamos cada respuesta al SII y controlamos que no se abran observaciones nuevas.',
        receive: 'Interlocución técnica con el SII en cada paso.',
        icon: Search,
      },
      {
        num: '04',
        when: 'Si llega una citación',
        what: 'Respondemos la citación dentro de plazo, con argumentación partida por partida.',
        receive: 'Respuesta presentada a tiempo y por escrito.',
        icon: PenLine,
      },
      {
        num: '05',
        when: 'Si se liquida o gira',
        what: 'Reclamamos la liquidación ante el Tribunal Tributario y pedimos suspender el cobro.',
        receive: 'Tu defensa ante el TTA y el cobro detenido.',
        icon: Scale,
      },
    ],
    waMessage:
      'Hola, estoy en un proceso de fiscalización del SII en Copiapó y necesito asesoría. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para acompañar tu fiscalización',
    intro:
      'Para tomar el caso desde donde está, necesitamos ver lo que el SII ya te notificó y el respaldo del período revisado.',
    items: [
      'Todas las notificaciones y requerimientos recibidos del SII.',
      'Declaraciones de impuestos de los períodos fiscalizados (F22, F29).',
      'Libros contables y registros del período en revisión.',
      'Facturas, boletas y contratos de respaldo de las operaciones.',
      'Citación, liquidación o giro, si el proceso ya avanzó.',
      'Tu RUT y, si es empresa, datos del contador que lleva la contabilidad.',
    ],
    fallbackNote:
      'No importa en qué etapa esté tu fiscalización: podemos tomar el caso desde la primera notificación o desde una liquidación ya emitida. Escríbenos y vemos por dónde entrar.',
  },

  lawyer: {
    h2: 'Quién dirige · tu defensa en la fiscalización',
    lead: {
      name: 'Iván Sáez Fernandoy',
      role: 'Abogado · Derecho Tributario y Penal Económico',
      image: '/equipo/ivan-saez.webp',
      bio: 'Abogado especializado en Derecho Tributario y Penal Económico, con práctica habitual ante el SII y el Tribunal Tributario y Aduanero de Atacama. Acompaña fiscalizaciones de IVA y renta de contribuyentes y empresas de Copiapó desde la primera notificación hasta el cierre del proceso.',
      emblematic:
        'Ha cerrado fiscalizaciones de empresa sin que llegaran a liquidación, ordenando la documentación y respondiendo cada requerimiento del SII de forma controlada.',
      credentials: [
        'Derecho Tributario',
        'Penal Económico',
        'Litigación ante el TTA',
      ],
      waDirect:
        'Hola Iván, vengo de la página de fiscalización del SII. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con contadores y auditores que revisan la contabilidad en paralelo a la fiscalización — clave para anticipar qué observará el SII y responder con prueba ordenada.',
  },

  resolvedCases: {
    h2: 'Fiscalizaciones que · cerramos a tiempo',
    intro:
      'Selección anonimizada de fiscalizaciones del SII asumidas por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Feb 2025',
        type: 'Auditoría de IVA a empresa de servicios',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Proceso cerrado sin liquidación',
        placeholder: true,
      },
      {
        date: 'Nov 2024',
        type: 'Fiscalización de renta a persona natural',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Diferencia reducida tras respuesta a citación',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Revisión Operación Renta con devolución retenida',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Devolución liberada al contribuyente',
        placeholder: true,
      },
      {
        date: 'May 2024',
        type: 'Fiscalización en terreno a pyme de comercio',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Observaciones aclaradas · sin multas',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre la fiscalización del SII',
    intro:
      'Si el SII te notificó una fiscalización, conviene actuar desde la primera carta. Escríbenos por WhatsApp y te orientamos.',
    items: [
      {
        q: '¿Qué significa que el SII me esté fiscalizando?',
        a: 'Significa que el SII está revisando si declaraste y pagaste correctamente tus impuestos. Puede tratarse de una revisión masiva (como la Operación Renta), una auditoría en profundidad o una fiscalización en terreno. No implica todavía una deuda, pero sí abre un proceso formal que conviene controlar desde el inicio.',
      },
      {
        q: '¿Cuánto dura una fiscalización del SII?',
        a: 'Depende del tipo y la complejidad. Una revisión masiva puede resolverse en semanas; una auditoría de empresa puede extenderse varios meses. Lo que define la duración no es solo el SII, sino también cómo se responde: una documentación ordenada y respuestas precisas acortan el proceso.',
      },
      {
        q: '¿Estoy obligado a entregar todo lo que el SII me pide?',
        a: 'Debes responder los requerimientos del SII dentro de los plazos que fija, pero eso no significa entregar documentación indiscriminadamente. Hay que aportar lo que respalda tu situación, de forma ordenada y entendible. Entregar de más, sin criterio, suele abrir observaciones nuevas.',
      },
      {
        q: '¿En qué se diferencia la citación de la liquidación?',
        a: 'La citación es una solicitud de aclaración: el SII te pide explicar diferencias y te da un mes para responder. La liquidación es la determinación formal del impuesto que el SII estima adeudado, con reajustes, intereses y multas. La citación es la etapa para evitar la liquidación; la liquidación es la etapa para reclamar ante el Tribunal Tributario.',
      },
      {
        q: '¿Una fiscalización puede terminar en una querella penal?',
        a: 'En la mayoría de los casos no: la fiscalización busca determinar y cobrar impuestos. Solo cuando el SII estima que hubo delito tributario —por ejemplo, uso de facturas falsas— puede derivar en una querella. Por eso conviene tener defensa desde el inicio: una respuesta bien construida evita que el caso escale.',
      },
      {
        q: '¿Conviene un abogado o basta con el contador?',
        a: 'El contador es indispensable para ordenar la contabilidad, y trabajamos con él. Pero la fiscalización es un procedimiento legal con plazos fatales y etapas que terminan en tribunales. El abogado define la estrategia, controla los plazos y asume la defensa ante el SII y el Tribunal Tributario. Lo ideal es que ambos trabajen coordinados.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Enfrenta la fiscalización · con un abogado al lado',
    intro:
      'No esperes a la liquidación para buscar defensa. Cuéntanos en qué etapa está tu fiscalización y te decimos qué se puede hacer hoy.',
    waMessage:
      'Hola, el SII me notificó una fiscalización en Copiapó y necesito asesoría. Mi situación es:',
    guarantees: [
      'Diagnóstico inicial sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad tributaria absoluta',
    ],
    mantra: { line1: 'Una fiscalización', line2: 'no se enfrenta a solas.' },
    relatedServices: [
      {
        href: '/derecho-tributario/citaciones-sii',
        title: 'Citaciones del SII',
        body: 'La etapa clave de la fiscalización. Tienes 1 mes para responder y evitar la liquidación.',
      },
      {
        href: '/derecho-tributario/liquidaciones-sii-mal-calculadas',
        title: 'Liquidaciones mal calculadas',
        body: 'Si la fiscalización derivó en una liquidación, revisamos cada partida y reclamamos lo que no corresponde.',
      },
      {
        href: '/derecho-tributario/prescripcion-tributaria',
        title: 'Prescripción tributaria',
        body: 'El SII no puede revisar períodos prescritos. Verificamos si parte de lo fiscalizado ya está fuera de plazo.',
      },
    ],
  },
};
