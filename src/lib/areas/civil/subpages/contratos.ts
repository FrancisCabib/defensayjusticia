import {
  FileSearch,
  PenLine,
  Eye,
  ShieldAlert,
  Gavel,
} from 'lucide-react';
import type { CivilSubpageConfig } from './types';

/**
 * Subpágina civil · Contratos civiles.
 *
 * Tipo: redacción, revisión y litigación por incumplimiento de contratos
 * civiles. La tabla central son los 5 contratos civiles más frecuentes
 * (promesa de compraventa, mandato, cesión de derechos, reconocimiento de
 * deuda, comodato) con sus cláusulas críticas y el riesgo concreto si
 * fallan — el dato que diferencia una asesoría preventiva de pegar un
 * modelo.
 *
 * Reemplaza la página WP `/derecho-civil/contratos/`, que en el original
 * tenía contaminación cruzada con juicios ejecutivos y herencias.
 */
export const contratos: CivilSubpageConfig = {
  slug: 'contratos',
  url: '/derecho-civil/contratos',
  oldUrl: '/derecho-civil/contratos',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Abogado de Contratos en Copiapó | Redacción y Revisión',
    description:
      'Redacción, revisión y juicios por incumplimiento de contratos civiles en Copiapó: promesas, mandatos, cesiones y comodatos. Honorarios fijos.',
  },

  hero: {
    eyebrow: 'Derecho Civil · Contratos',
    titlePlain: 'Abogado de',
    titleAccent: 'contratos civiles',
    titleEnd: 'en Copiapó',
    subhead:
      'Un contrato bien redactado evita el juicio. Un contrato mal redactado lo provoca. La diferencia rara vez está en el texto del cuerpo: está en las cláusulas críticas —plazo, multa, garantías, jurisdicción— que la mayoría de los modelos genéricos omiten.\n\nRedactamos contratos civiles a medida, revisamos contratos que estás por firmar y litigamos por incumplimiento ante el Juzgado Civil de Copiapó.',
    trustChips: [
      'Redacción a medida',
      'Revisión antes de firmar',
      'Litigación por incumplimiento',
    ],
    stats: [
      { value: '5', label: 'Contratos\ntípicos' },
      { value: '48h', label: 'Plazo\nrevisión típica' },
      { value: 'Fijo', label: 'Honorario\npor contrato' },
    ],
    pullQuote:
      'La cláusula penal es 3 líneas que ahorran 3 años de juicio. Por eso no debe faltar.',
    waMessage:
      'Hola, necesito redactar / revisar / cobrar un contrato civil en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es un contrato civil',
    body:
      'Un **contrato civil** es un acuerdo por el cual dos o más partes se obligan recíprocamente, regulado por el **Libro IV del Código Civil**. Genera **obligaciones de dar, hacer o no hacer** cuyo incumplimiento abre tres vías: **exigir su cumplimiento forzado**, **resolverlo** con indemnización, o **cobrar la cláusula penal** pactada. La asesoría de un abogado interviene en tres momentos: **redactar** el contrato, **revisarlo** antes de firmar y **demandar** cuando el otro lo incumple. El estatuto se complementa con leyes especiales según el contrato (Ley 19.496 para consumidores, Ley 18.101 para arriendos, etc.).',
    sourceLink: {
      label: 'Código Civil · De los contratos (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=172986',
    },
  },

  consequences: {
    eyebrow: 'Por qué pagar a un abogado por un contrato',
    h2: 'Un modelo genérico · cuesta más que el ahorro de redactarlo bien',
    intro:
      'La mayoría de los conflictos contractuales que llegan a juicio venían anunciados en cláusulas mal redactadas, ambiguas u omitidas. Detectarlas antes de firmar cuesta una fracción de lo que cuesta litigarlas después.',
    alone: {
      title: 'Si firmas o redactas sin asesoría',
      points: [
        'Cláusulas estándar pegadas de internet que no aplican a tu caso.',
        'Sin cláusula penal: el incumplimiento se prueba con peritajes caros.',
        'Sin reconocimiento de deuda con título ejecutivo: tienes que ir a juicio ordinario.',
        'Jurisdicción mal pactada que te obliga a litigar en otra ciudad.',
        'Mandato con facultades demasiado amplias que el mandatario abusa.',
      ],
    },
    withUs: {
      title: 'Con un contrato hecho a medida',
      points: [
        'Redactamos las cláusulas críticas pensadas para tu negocio o transacción.',
        'Incluimos cláusula penal con monto pactado para evitar peritajes.',
        'Diseñamos el contrato como título ejecutivo cuando es posible.',
        'Pactamos competencia y arbitraje según tu interés.',
        'Te explicamos qué dice cada cláusula antes de firmar — sin letra chica.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Los 5 contratos civiles más frecuentes',
    h2: 'Qué cláusulas · no pueden faltar en tu contrato',
    intro:
      'Cada contrato civil tiene cláusulas críticas distintas. Omitir una sola puede transformar una transacción simple en años de juicio. Esta es la lista de las que más vemos faltar.',
    head: [
      'Contrato',
      'Cláusulas críticas',
      'Riesgo si fallan',
      'Qué hacemos',
    ],
    rows: [
      {
        cells: [
          'Promesa de compraventa',
          'Plazo, precio, multa por desistimiento, arras, condición.',
          'Pierdes el pie y no se concreta la compraventa.',
          'Cláusula penal + arras + plazo cierto + escritura definitiva.',
        ],
      },
      {
        cells: [
          'Mandato',
          'Facultades específicas vs. generales, gratuidad, revocación.',
          'El mandatario actúa más allá de lo querido y compromete tu patrimonio.',
          'Mandato con facultades acotadas y revocable por escritura pública.',
        ],
      },
      {
        cells: [
          'Cesión de derechos',
          'Causa, garantía, notificación al deudor cedido.',
          'La cesión resulta inoponible al deudor y no puedes cobrarle.',
          'Escritura pública + notificación válida al deudor.',
        ],
      },
      {
        cells: [
          'Reconocimiento de deuda',
          'Monto líquido, plazo, intereses, cláusula penal.',
          'Sin título ejecutivo, no hay embargo desde la demanda.',
          'Redactamos como título ejecutivo (escritura pública o pagaré anexo).',
        ],
        critical: true,
      },
      {
        cells: [
          'Comodato',
          'Plazo cierto, restitución, responsabilidad por daños.',
          'El comodatario no restituye y no hay obligación líquida que cobrar.',
          'Plazo cierto + cláusula de restitución con multa diaria.',
        ],
      },
    ],
    note:
      'Lista ilustrativa de los 5 contratos civiles más frecuentes que vemos en Copiapó. Cada contrato concreto se redacta a medida según las partes, la operación y la jurisdicción aplicable.',
  },

  process: {
    h2: 'Cómo redactamos · o litigamos tu contrato',
    intro:
      'Cinco pasos que cubren los tres servicios: redacción a medida, revisión antes de firmar y litigación por incumplimiento.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Conversamos qué necesitas: redactar, revisar o demandar. Definimos el alcance.',
        receive: 'Diagnóstico y presupuesto cerrado por escrito.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Redacción · 3-5 días',
        what: 'Redactamos el contrato con las cláusulas críticas para tu operación.',
        receive: 'Borrador con notas explicativas cláusula por cláusula.',
        icon: PenLine,
      },
      {
        num: '03',
        when: 'Revisión · 48h',
        what: 'Si traes un contrato a firmar, lo revisamos y proponemos cambios.',
        receive: 'Versión anotada con riesgos y modificaciones sugeridas.',
        icon: Eye,
      },
      {
        num: '04',
        when: 'Incumplimiento',
        what: 'Si la otra parte ya incumplió, enviamos requerimiento previo y, si no hay solución, demandamos.',
        receive: 'Demanda preparada con la cláusula penal o las acciones del CC.',
        icon: ShieldAlert,
      },
      {
        num: '05',
        when: 'Juicio',
        what: 'Litigamos ante el Juzgado Civil de Copiapó: cumplimiento forzado, resolución o cobro.',
        receive: 'Representación hasta sentencia y eventual ejecución forzada.',
        icon: Gavel,
      },
    ],
    waMessage:
      'Hola, necesito un abogado de contratos civiles en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos según el servicio',
    intro:
      'Lo que pidamos depende de si redactamos, revisamos o litigamos.',
    items: [
      'Para redactar: identificación de las partes, objeto y precio, plazos y garantías que tengas en mente.',
      'Para revisar: el borrador del contrato y el contexto de la operación.',
      'Para demandar: el contrato firmado y la prueba del incumplimiento.',
      'Si hay bienes en juego: inscripción del CBR o títulos de los bienes.',
      'Si hay comunicaciones previas: correos, mensajes, requerimientos enviados.',
      'RUT y datos de contacto de la otra parte.',
    ],
    fallbackNote:
      'Si solo tienes un acuerdo verbal o un papel firmado a mano sin formalidades, igual podemos trabajar: muchos contratos civiles son válidos sin solemnidad escrita.',
  },

  lawyer: {
    h2: 'Quién redacta · y litiga tu contrato',
    lead: {
      name: 'Jorge Véliz Muñoz',
      role: 'Abogado · Civil y Administrativo',
      image: '/equipo/jorge-veliz.webp',
      bio: 'Abogado especializado en Derecho Civil con práctica habitual en redacción y revisión de contratos civiles, y litigación por incumplimiento ante el Juzgado Civil de Copiapó. Redacta promesas de compraventa, mandatos, cesiones, reconocimientos de deuda y comodatos con cláusulas penales y mecanismos de salida claros.',
      emblematic:
        'Ha redactado promesas de compraventa con cláusulas penales que evitaron juicios de cumplimiento, y ha obtenido resoluciones favorables en demandas de cumplimiento contractual con cobro íntegro de la multa pactada.',
      credentials: [
        'Contratos civiles',
        'Juzgado Civil de Copiapó',
        'Redacción de escrituras',
        'Cláusula penal y arbitraje',
      ],
      waDirect:
        'Hola Jorge, vengo de la página de contratos civiles. Mi situación es:',
    },
    supportNote:
      'El estudio coordina con notarías de confianza para la suscripción de escrituras públicas y con árbitros cuando el contrato pacta resolución de conflictos por arbitraje.',
  },

  resolvedCases: {
    h2: 'Contratos que · evitaron o ganaron el juicio',
    intro:
      'Selección anonimizada de contratos redactados y litigados por el estudio. Datos modificados para proteger la confidencialidad de las partes.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Promesa de compraventa con cláusula penal alta',
        venue: 'Notaría · Copiapó',
        outcome: 'Multa pagada · cliente recuperó pie + diferencia',
        placeholder: true,
      },
      {
        date: 'Ene 2025',
        type: 'Demanda de cumplimiento de mandato',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Cumplimiento forzado decretado · rendición de cuentas',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Cesión de derechos con notificación al deudor',
        venue: 'Notaría + Juzgado Civil',
        outcome: 'Cesión oponible · cobro exitoso al deudor cedido',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Reconocimiento de deuda con título ejecutivo',
        venue: 'Notaría · Copiapó',
        outcome: 'Pago obtenido sin necesidad de juicio',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre contratos civiles',
    intro:
      'Si vas a firmar un contrato, lo estás redactando o ya te incumplieron, escríbenos por WhatsApp con el contexto. La primera orientación es sin compromiso.',
    items: [
      {
        q: '¿Vale la pena pagar por un contrato si hay modelos gratis en internet?',
        a: 'Los modelos genéricos cubren la estructura, pero rara vez incluyen las cláusulas críticas para tu caso concreto: cláusula penal con monto pactado, mecanismos de salida, jurisdicción, garantías. La diferencia entre un contrato hecho a medida y uno copiado se nota cuando hay un conflicto: el primero se cobra, el segundo va a juicio largo.',
      },
      {
        q: '¿Qué es la cláusula penal y por qué importa tanto?',
        a: 'La cláusula penal es un monto pactado de antemano que el incumplidor paga sin necesidad de probar el daño. Si el contrato no la tiene, hay que ir a juicio y probar peritajes mediante perjuicios y lucro cesante — caro y lento. Con cláusula penal, el monto está fijo y se cobra directo. Es la cláusula que más recomendamos en cualquier contrato relevante.',
      },
      {
        q: 'Estoy por firmar un contrato. ¿Cuánto demoran en revisarlo?',
        a: 'Una revisión típica de un contrato simple toma 48 horas; uno más complejo (cesiones masivas, contratos atípicos, contratos en idioma extranjero), 3 a 5 días hábiles. Entregamos una versión anotada con los riesgos detectados y las modificaciones sugeridas, lista para negociar con la contraparte.',
      },
      {
        q: '¿Necesito ir a notaría para que un contrato sea válido?',
        a: 'No siempre. La mayoría de los contratos civiles son consensuales: valen por el solo acuerdo de las partes. Sin embargo, ciertos contratos requieren escritura pública (compraventa de bienes raíces, hipoteca, sociedades) y otros conviene elevarlos a escritura pública para tener título ejecutivo. Lo evaluamos según el caso.',
      },
      {
        q: 'La otra parte incumplió. ¿Tengo que demandar o puedo terminar el contrato yo solo?',
        a: 'Depende. Si el contrato pacta una facultad resolutoria expresa (como la cláusula resolutoria), puedes terminarlo unilateralmente. Si no, hay que demandar la resolución ante el Juzgado Civil. Antes de ir a juicio, conviene enviar requerimiento previo: muchas veces basta para destrabar el cumplimiento o negociar una salida.',
      },
      {
        q: '¿Pueden redactar contratos en inglés o para operaciones internacionales?',
        a: 'Sí. Redactamos contratos bilingües y cláusulas de derecho aplicable y jurisdicción extranjera o arbitraje internacional cuando la operación lo justifica. Para contratos internacionales complejos, trabajamos con abogados corresponsales de la jurisdicción extranjera.',
      },
      {
        q: '¿Cuánto cuesta un contrato a medida?',
        a: 'Pactamos honorario fijo por escrito según la complejidad: contratos simples (mandatos, comodatos, reconocimientos de deuda) tienen un monto base; contratos complejos (promesas con condiciones, cesiones masivas, contratos atípicos) se cotizan caso a caso. Te entregamos el presupuesto antes de empezar.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Firma con certeza · o cobra con título ejecutivo',
    intro:
      'Cuéntanos si necesitas redactar, revisar o demandar. Te decimos qué cláusulas no pueden faltar, qué riesgos tiene lo que vas a firmar o qué acción procede por el incumplimiento.',
    waMessage:
      'Hola, necesito un abogado de contratos civiles en Copiapó. Mi situación es:',
    guarantees: [
      'Honorario fijo por escrito',
      'Revisión en 48 horas hábiles',
      'Notas cláusula por cláusula sin letra chica',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Un buen contrato', line2: 'es el seguro del negocio.' },
    relatedServices: [
      {
        href: '/derecho-civil/juicios-ejecutivos',
        title: 'Juicios ejecutivos',
        body: 'Cobro de la cláusula penal o del reconocimiento de deuda con embargo desde la demanda.',
      },
      {
        href: '/derecho-civil/juicios-de-arriendo',
        title: 'Juicios de arriendo',
        body: 'Cumplimiento o terminación del contrato de arriendo bajo Ley 18.101.',
      },
      {
        href: '/derecho-civil/responsabilidad-civil',
        title: 'Responsabilidad civil',
        body: 'Indemnización por incumplimiento contractual cuando no hay cláusula penal pactada.',
      },
    ],
  },
};
