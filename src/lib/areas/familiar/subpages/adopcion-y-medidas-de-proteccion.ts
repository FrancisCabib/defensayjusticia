import {
  FileSearch,
  ClipboardList,
  Send,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { FamiliarSubpageConfig } from './types';

/**
 * Subpágina familiar · Adopción y medidas de protección.
 *
 * Tipo: bienestar del menor. La tabla central son las medidas que puede
 * dictar el Tribunal de Familia para proteger a un niño; la fila de
 * prohibición de acercamiento va marcada como crítica.
 *
 * Reemplaza la página WP `/derecho-familiar/adopcion-y-medidas-de-proteccion/`,
 * que tenía la meta description vacía y un title de 89 caracteres.
 */
export const adopcionYMedidasDeProteccion: FamiliarSubpageConfig = {
  slug: 'adopcion-y-medidas-de-proteccion',
  url: '/derecho-familiar/adopcion-y-medidas-de-proteccion',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Adopción y Medidas de Protección en Copiapó | Abogada',
    description:
      'Abogada de adopción y medidas de protección en Copiapó. Resguardo de niños en riesgo y procesos de adopción ante el Tribunal de Familia.',
  },

  hero: {
    eyebrow: 'Derecho Familiar · Protección del menor',
    titlePlain: 'Abogada de',
    titleAccent: 'adopción y medidas de protección',
    titleEnd: 'en Copiapó',
    subhead:
      'Cuando un niño vive una situación de riesgo o vulneración, o cuando se busca darle un entorno familiar estable y definitivo, el derecho entrega dos caminos: las medidas de protección y la adopción.\n\nTe orientamos y representamos en ambos ante el Tribunal de Familia de Copiapó, con un solo criterio guiando cada decisión: el interés superior del niño.',
    trustChips: [
      'Medidas de protección urgentes',
      'Procesos de adopción',
      'Interés superior del niño',
    ],
    stats: [
      { value: 'Ley', label: '19.620\nde adopción' },
      { value: 'Tribunal', label: 'de Familia\nCopiapó' },
      { value: 'Niño', label: 'Su protección\ncomo eje' },
    ],
    pullQuote:
      'Ningún trámite es más urgente que poner a un niño a salvo.',
    waMessage:
      'Hola, necesito orientación sobre medidas de protección o adopción de un niño. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son las medidas de protección y la adopción',
    body:
      'Las **medidas de protección** son resoluciones que dicta el **Tribunal de Familia** para resguardar a un niño, niña o adolescente cuyos derechos están siendo vulnerados o que se encuentra en riesgo. La **adopción**, regulada en la **Ley 19.620**, es un procedimiento distinto y más extenso: otorga a un niño una familia de forma permanente cuando sus padres no pueden hacerse cargo de él. Ambos caminos se guían por un mismo principio rector: el **interés superior del niño**.',
    sourceLink: {
      label: 'Ley 19.620 sobre Adopción de Menores (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=140084',
    },
  },

  consequences: {
    eyebrow: 'Por qué actuar con respaldo',
    h2: 'Frente al riesgo de un niño · improvisar no es una opción',
    intro:
      'Tanto proteger a un niño en riesgo como darle una familia estable son procesos delicados, donde un paso mal dado retrasa o debilita el resultado.',
    alone: {
      title: 'Si enfrentas el proceso sin asesoría',
      points: [
        'No sabes qué medida pedir ni con qué urgencia frente a un riesgo concreto.',
        'Presentas la solicitud sin los antecedentes que el tribunal necesita.',
        'El proceso de adopción se alarga por errores formales evitables.',
        'No logras acreditar la idoneidad del adulto que quiere cuidar al niño.',
        'El niño permanece más tiempo del necesario en una situación de riesgo.',
      ],
    },
    withUs: {
      title: 'Con representación ante el Tribunal de Familia',
      points: [
        'Pedimos las medidas de protección con la urgencia que el caso exige.',
        'Presentamos el caso con los antecedentes y la prueba bien ordenados.',
        'Acompañamos el proceso de adopción en cada una de sus etapas.',
        'Acreditamos la idoneidad del adulto que asumirá el cuidado del niño.',
        'Mantenemos el interés superior del niño como eje de toda la estrategia.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Medidas del Tribunal de Familia',
    h2: 'Las medidas para · proteger a un niño',
    intro:
      'Ante la vulneración de derechos de un niño, el Tribunal de Familia puede dictar distintas medidas. Estas son las más frecuentes y cómo las gestionamos.',
    head: ['Medida', 'Qué dispone', 'Cuándo se aplica', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Ingreso a programa',
          'Deriva al niño y a su familia a un programa de apoyo especializado.',
          'Hay una vulneración que requiere intervención y acompañamiento.',
          'Solicitamos la medida y hacemos seguimiento de su cumplimiento.',
        ],
      },
      {
        cells: [
          'Cuidado por un tercero',
          'Confía el cuidado del niño a un familiar o adulto idóneo.',
          'El entorno inmediato no garantiza la seguridad del niño.',
          'Proponemos al adulto idóneo y acreditamos su idoneidad.',
        ],
      },
      {
        cells: [
          'Prohibición de acercamiento',
          'Aleja del niño a quien lo vulnera o pone en riesgo.',
          'Existe un riesgo directo para la integridad del niño.',
          'Pedimos la medida cautelar con la máxima urgencia.',
        ],
        critical: true,
      },
      {
        cells: [
          'Susceptibilidad de adopción',
          'Declara al niño legalmente habilitado para ser adoptado.',
          'Los padres no pueden o no están en condiciones de hacerse cargo.',
          'Tramitamos el procedimiento conforme a la Ley 19.620.',
        ],
      },
    ],
    note:
      'Medidas de protección de la Ley 19.968 (Tribunales de Familia) y procedimiento de adopción de la Ley 19.620. Cada medida se evalúa en función del interés superior del niño.',
  },

  process: {
    h2: 'Cómo acompañamos · la protección del niño',
    intro:
      'Cinco pasos, tanto para una medida de protección urgente como para acompañar un proceso de adopción.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Evaluamos la situación del niño y el nivel de urgencia: protección inmediata o proceso de adopción.',
        receive: 'Un diagnóstico claro de la vía y su urgencia.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primeros días',
        what: 'Reunimos los antecedentes que acreditan la situación del niño y el entorno propuesto.',
        receive: 'El expediente del caso, ordenado para el tribunal.',
        icon: ClipboardList,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Presentamos la solicitud de medida de protección o la gestión de adopción ante el tribunal.',
        receive: 'El caso ingresado, con las medidas urgentes pedidas.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Audiencias',
        what: 'Comparecemos a las audiencias y acreditamos lo que mejor resguarda al niño.',
        receive: 'Representación en cada etapa del procedimiento.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Seguimiento',
        what: 'Hacemos seguimiento del cumplimiento de las medidas o del avance del proceso de adopción.',
        receive: 'Acompañamiento hasta que la situación del niño esté resuelta.',
        icon: ShieldCheck,
      },
    ],
    waMessage:
      'Hola, necesito orientación sobre la protección o la adopción de un niño en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para el caso del niño',
    intro:
      'Con estos antecedentes podemos evaluar y presentar el caso. Si te falta alguno, lo vemos contigo.',
    items: [
      'Certificado de nacimiento del niño, niña o adolescente.',
      'Tu cédula de identidad y tu vínculo o relación con el niño.',
      'Antecedentes de la situación que motiva la protección o la adopción.',
      'Informes de colegio, salud o del área psicosocial, si existen.',
      'Denuncias o resoluciones previas relacionadas con el niño, si las hay.',
      'Datos del adulto que asumiría el cuidado, cuando corresponda.',
    ],
    fallbackNote:
      'Si hay un riesgo actual para el niño, no esperes a reunir todo: escríbenos de inmediato. Hay medidas de protección que se pueden pedir con urgencia.',
  },

  lawyer: {
    h2: 'Quién acompaña · el caso del niño',
    lead: {
      name: 'Marcela Iriarte Arias',
      role: 'Abogada · Derecho de Familia',
      image: '/equipo/marcela-iriarte.webp',
      bio: 'Abogada especializada en Derecho de Familia, con práctica habitual ante el Tribunal de Familia de Copiapó. Lleva causas de medidas de protección, cuidado personal y adopción, y procesos de violencia intrafamiliar, con el interés superior del niño como criterio central de cada decisión.',
      emblematic:
        'Ha obtenido medidas de protección urgentes para resguardar a niños en situación de riesgo y ha acompañado a familias en procesos de adopción hasta darle al niño un entorno estable y definitivo.',
      credentials: [
        'Derecho de Familia',
        'Tribunal de Familia',
        'Protección de la infancia',
      ],
      waDirect:
        'Hola Marcela, vengo de la página de adopción y medidas de protección. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con psicólogos y profesionales del área psicosocial — clave para acreditar ante el tribunal la situación del niño y la idoneidad del entorno que se propone.',
  },

  resolvedCases: {
    h2: 'Niños que · quedaron protegidos',
    intro:
      'Selección anonimizada de causas de protección y adopción del estudio. Datos modificados para proteger la confidencialidad de cada familia.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Medida de protección urgente por vulneración',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Medida cautelar decretada · niño resguardado',
        placeholder: true,
      },
      {
        date: 'Dic 2024',
        type: 'Cuidado del niño confiado a un familiar idóneo',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Cuidado provisorio otorgado al familiar',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Acompañamiento en proceso de adopción',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Adopción tramitada · familia constituida',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Ingreso a programa de apoyo especializado',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Medida de protección · seguimiento activo',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre protección y adopción',
    intro:
      'Si un niño está en riesgo o buscas información sobre adopción, escríbenos por WhatsApp. La primera orientación es sin compromiso.',
    items: [
      {
        q: '¿Quién puede pedir una medida de protección para un niño?',
        a: 'Puede solicitarla un familiar, un adulto cercano, el propio niño o adolescente, o las instituciones que detectan la vulneración (colegio, salud, programas). Lo importante es que, cuando hay un niño en riesgo, cualquiera que conozca la situación puede dar la alerta y pedir que el Tribunal de Familia intervenga.',
      },
      {
        q: '¿Cuándo se debe pedir una medida de protección?',
        a: 'Cuando los derechos de un niño están siendo vulnerados o existe un riesgo para su integridad física o psíquica: maltrato, negligencia grave, abandono, exposición a violencia. Si el riesgo es actual, la medida puede pedirse con carácter urgente, y el tribunal puede resolver con rapidez.',
      },
      {
        q: '¿En qué se diferencia una medida de protección de la adopción?',
        a: 'Una medida de protección busca resguardar al niño frente a una situación de riesgo, y suele ser temporal y reversible. La adopción es un procedimiento distinto y permanente: constituye legalmente una nueva familia para un niño cuyos padres no pueden hacerse cargo. Una situación de desprotección prolongada puede derivar en un proceso de adopción, pero son cosas distintas.',
      },
      {
        q: '¿Cuánto demora un proceso de adopción?',
        a: 'La adopción es un proceso extenso, con varias etapas: la evaluación de idoneidad de los postulantes, la declaración de que el niño es susceptible de ser adoptado y el procedimiento de adopción propiamente tal. Los tiempos varían según cada caso. Lo que sí evita demoras es presentar cada etapa bien preparada y sin errores formales.',
      },
      {
        q: '¿Se puede adoptar al hijo del cónyuge o de la pareja?',
        a: 'Sí. La ley contempla la adopción del hijo o hija del cónyuge, una de las situaciones más frecuentes. Tiene requisitos y un procedimiento propios. Lo evaluamos según tu caso y te explicamos qué se necesita y cómo se tramita.',
      },
      {
        q: '¿El niño participa en estos procesos?',
        a: 'Sí. El Tribunal de Familia debe oír al niño, niña o adolescente y considerar su opinión según su edad y madurez. Tanto en las medidas de protección como en la adopción, la voz del niño es un antecedente central, siempre dentro del resguardo de su interés superior.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Pon a salvo · a quien más lo necesita',
    intro:
      'Cuéntanos la situación del niño y te orientamos sobre las medidas de protección o el proceso de adopción. La primera orientación es sin compromiso.',
    waMessage:
      'Hola, necesito orientación sobre la protección o la adopción de un niño en Copiapó. Mi situación es:',
    guarantees: [
      'Primera orientación sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Un niño protegido', line2: 'es la prioridad de todos.' },
    relatedServices: [
      {
        href: '/derecho-familiar/cuidado-personal-tuicion',
        title: 'Cuidado personal (tuición)',
        body: 'Definir con quién vive el niño es muchas veces el primer paso para protegerlo.',
      },
      {
        href: '/derecho-familiar/violencia-intrafamiliar',
        title: 'Violencia intrafamiliar',
        body: 'Cuando la vulneración del niño nace de un entorno de violencia, actuamos con medidas urgentes.',
      },
      {
        href: '/derecho-familiar/pension-de-alimentos',
        title: 'Pensión de alimentos',
        body: 'Quien asume el cuidado del niño puede demandar la pensión de alimentos correspondiente.',
      },
    ],
  },
};
