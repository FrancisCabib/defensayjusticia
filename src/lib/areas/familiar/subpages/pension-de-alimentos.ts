import {
  FileSearch,
  ClipboardList,
  Send,
  Scale,
  HandCoins,
} from 'lucide-react';
import type { FamiliarSubpageConfig } from './types';

/**
 * Subpágina familiar · Pensión de alimentos.
 *
 * Tipo: derecho de los hijos + acción de cobro. La tabla central son los
 * mecanismos para cobrar una pensión impaga (retención, Registro de Deudores,
 * apremios) — el intent más buscado: «no me pagan la pensión».
 *
 * Reemplaza la página WP `/derecho-familiar/pension-de-alimentos/`, que tenía
 * H2 contaminados por copy-paste de otras subpáginas.
 */
export const pensionDeAlimentos: FamiliarSubpageConfig = {
  slug: 'pension-de-alimentos',
  url: '/derecho-familiar/pension-de-alimentos',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Pensión de Alimentos en Copiapó | Defensa & Justicia',
    description:
      '¿No pagan la pensión o necesitas fijarla? Abogada de pensión de alimentos en Copiapó: demanda, retención y cobro ante el Tribunal de Familia.',
  },

  hero: {
    eyebrow: 'Derecho Familiar · Pensión de alimentos',
    titlePlain: 'Abogada de',
    titleAccent: 'pensión de alimentos',
    titleEnd: 'en Copiapó',
    subhead:
      'La pensión de alimentos no es un favor entre adultos: es un derecho de los hijos. Cuando no se fija o no se paga, son ellos quienes quedan sin lo que la ley les garantiza.\n\nTe ayudamos a demandar la pensión, a fijar un monto justo según las necesidades reales de tus hijos y, si el otro padre no paga, a cobrarla con todas las herramientas que da la ley.',
    trustChips: [
      'Demanda y fijación de pensión',
      'Cobro de pensiones impagas',
      'Tribunal de Familia de Copiapó',
    ],
    stats: [
      { value: '40%', label: 'Mínimo legal\n1 hijo' },
      { value: '30%', label: 'Mínimo legal\n2+ hijos' },
      { value: 'Ley 14.908', label: 'Pago de\nalimentos' },
    ],
    pullQuote:
      'Detrás de cada pensión impaga hay un niño que dejó de recibir lo que le corresponde.',
    waMessage:
      'Hola, necesito ayuda con la pensión de alimentos de mis hijos. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la pensión de alimentos',
    body:
      'La **pensión de alimentos** es el aporte económico que un padre o madre debe entregar para cubrir las necesidades de sus hijos: alimentación, salud, educación, vivienda y vestuario. La fija el **Tribunal de Familia** y se regula en la **Ley 14.908**. La ley establece montos mínimos —no menos del 40% de un ingreso mínimo remuneracional por un hijo, y 30% por cada uno si son dos o más— y el total de las pensiones no puede superar el 50% de las rentas del alimentante.',
    sourceLink: {
      label: 'Ley 14.908 sobre Pago de Pensiones de Alimentos (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=27977',
    },
  },

  consequences: {
    eyebrow: 'Por qué actuar ahora',
    h2: 'Cada mes sin pensión · es un mes que tus hijos no recuperan',
    intro:
      'Una pensión que no se fija o no se cobra no se recupera sola. Mientras esperas, son los hijos los que cargan con la diferencia.',
    alone: {
      title: 'Si no demandas o lo intentas sin abogada',
      points: [
        'Tus hijos siguen sin recibir lo que la ley les garantiza.',
        'Aceptas un monto «de palabra» que el otro padre cambia o deja de pagar.',
        'La deuda de pensión se acumula sin que nadie la haga exigible.',
        'No usas las herramientas de cobro: retención, Registro de Deudores, apremios.',
        'Pierdes tiempo en acuerdos informales que no tienen valor ante el tribunal.',
      ],
    },
    withUs: {
      title: 'Con una demanda de alimentos bien llevada',
      points: [
        'Fijamos un monto acorde a las necesidades reales de tus hijos.',
        'Pedimos pensión provisoria para que el aporte parta cuanto antes.',
        'Si no pagan, activamos la retención directa de la remuneración.',
        'Inscribimos al deudor en el Registro Nacional de Deudores de Alimentos.',
        'Gestionamos retención de fondos y apremios hasta que la pensión se cumpla.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Cómo se cobra una pensión impaga',
    h2: 'Las herramientas para · que la pensión se pague',
    intro:
      'Cuando hay una pensión fijada y el otro padre no paga, la ley entrega vías concretas de cobro. Estas son las que usamos según el caso.',
    head: ['Vía de cobro', 'Cómo funciona', 'Efecto', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Retención por el empleador',
          'El tribunal ordena descontar la pensión directo de la remuneración.',
          'El pago queda asegurado mes a mes en la fuente.',
          'Pedimos la retención apenas hay sentencia o acuerdo aprobado.',
        ],
      },
      {
        cells: [
          'Registro de Deudores',
          'Inscripción en el Registro Nacional de Deudores de Pensiones de Alimentos.',
          'Bloquea licencia, pasaporte, traspasos y beneficios del deudor.',
          'Solicitamos la inscripción del deudor conforme a la Ley 21.389.',
        ],
      },
      {
        cells: [
          'Retención de fondos',
          'Retención de la devolución de impuestos y de fondos del deudor.',
          'Esos fondos se imputan directamente a la deuda de alimentos.',
          'Gestionamos la retención de la devolución anual de renta.',
        ],
      },
      {
        cells: [
          'Apremios',
          'Arraigo y arresto nocturno cuando el deudor persiste en no pagar.',
          'Medidas de presión legal para forzar el cumplimiento.',
          'Solicitamos los apremios cuando las demás vías no resultan.',
        ],
      },
    ],
    note:
      'Vías de cobro de la Ley 14.908 y de la Ley 21.389 (Registro Nacional de Deudores). Los montos mínimos y los apremios dependen de cada caso y deben revisarse en concreto.',
  },

  process: {
    h2: 'Cómo llevamos · tu caso de pensión',
    intro:
      'Cinco pasos, ya sea para fijar la pensión por primera vez o para cobrar una que no se está pagando.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Evaluamos tu caso: si hay que fijar la pensión por primera vez o cobrar una ya fijada que no se paga.',
        receive: 'Un diagnóstico claro de qué acción corresponde.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Reunimos los antecedentes: las necesidades de los hijos y los ingresos y bienes del alimentante.',
        receive: 'El expediente de tu caso, listo para el tribunal.',
        icon: ClipboardList,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Presentamos la demanda ante el Tribunal de Familia y, cuando corresponde, solicitamos pensión provisoria.',
        receive: 'Tu demanda ingresada y la pensión provisoria pedida.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Audiencia',
        what: 'Comparecemos a la audiencia y negociamos o litigamos el monto según las necesidades de tus hijos.',
        receive: 'El monto de la pensión fijado por el tribunal.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cobro',
        what: 'Si la pensión no se paga, activamos la retención, el Registro de Deudores y los apremios.',
        receive: 'El cumplimiento de la pensión asegurado.',
        icon: HandCoins,
      },
    ],
    waMessage:
      'Hola, quiero demandar o cobrar una pensión de alimentos en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu caso de pensión',
    intro:
      'Con estos antecedentes podemos calcular un monto justo y armar la demanda. Si no los tienes todos, escríbenos igual.',
    items: [
      'Certificado de nacimiento de cada hijo.',
      'Tu cédula de identidad y, si lo tienes, el RUT del otro padre.',
      'Antecedentes de los ingresos del alimentante: contrato, liquidaciones, giro.',
      'Detalle de los gastos mensuales de los hijos (colegio, salud, etc.).',
      'Resolución o acuerdo de pensión anterior, si ya existía uno.',
      'Comprobantes de los pagos que sí se hayan hecho, si los hay.',
    ],
    fallbackNote:
      'No necesitas probar cuánto gana el otro padre antes de partir: el tribunal puede requerir esa información. Lo importante es iniciar el caso.',
  },

  lawyer: {
    h2: 'Quién lleva · tu caso de pensión',
    lead: {
      name: 'Marcela Iriarte Arias',
      role: 'Abogada · Derecho de Familia',
      image: '/equipo/marcela-iriarte.webp',
      bio: 'Abogada especializada en Derecho de Familia, con práctica habitual ante el Tribunal de Familia de Copiapó. Lleva causas de pensión de alimentos, cuidado personal, régimen de visitas, divorcio y violencia intrafamiliar, con un enfoque centrado en el interés superior de los niños.',
      emblematic:
        'Ha logrado fijar pensiones de alimentos acordes a las necesidades reales de los hijos y cobrar deudas arrastradas por años, recurriendo a la retención y al Registro Nacional de Deudores.',
      credentials: [
        'Derecho de Familia',
        'Tribunal de Familia',
        'Mediación familiar',
      ],
      waDirect:
        'Hola Marcela, vengo de la página de pensión de alimentos. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con profesionales del área psicosocial cuando el caso lo requiere — útil para acreditar ante el Tribunal de Familia las necesidades reales de los hijos.',
  },

  resolvedCases: {
    h2: 'Pensiones que · sí se terminaron pagando',
    intro:
      'Selección anonimizada de causas de pensión de alimentos del estudio. Datos modificados para proteger la confidencialidad de cada familia.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Demanda de alimentos sin pensión previa',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Pensión fijada · retención por empleador',
        placeholder: true,
      },
      {
        date: 'Ene 2025',
        type: 'Cobro de pensión impaga de varios años',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Deuda liquidada · deudor inscrito en el Registro',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Aumento de pensión por nuevas necesidades',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Monto de la pensión aumentado',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Pensión provisoria por urgencia económica',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Pensión provisoria decretada en semanas',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre pensión de alimentos',
    intro:
      'Si no te pagan la pensión o necesitas fijarla, escríbenos por WhatsApp y te orientamos sin compromiso.',
    items: [
      {
        q: '¿Cuál es el monto mínimo de una pensión de alimentos?',
        a: 'La Ley 14.908 fija mínimos: la pensión para un hijo no puede ser inferior al 40% de un ingreso mínimo remuneracional, y al 30% por cada hijo si son dos o más. Además, el total de las pensiones no puede superar el 50% de las rentas del alimentante. El monto concreto lo fija el tribunal según las necesidades de los hijos y la capacidad de quien debe pagar.',
      },
      {
        q: '¿Qué pasa si el otro padre no paga la pensión?',
        a: 'La ley entrega varias herramientas de cobro: retención de la pensión directamente de la remuneración, inscripción en el Registro Nacional de Deudores de Pensiones de Alimentos, retención de la devolución de impuestos y, si persiste el incumplimiento, apremios como el arraigo y el arresto nocturno. Las activamos según el caso hasta lograr el pago.',
      },
      {
        q: '¿Qué es el Registro Nacional de Deudores de Pensiones de Alimentos?',
        a: 'Es un registro público, creado por la Ley 21.389, donde se inscribe a quienes adeudan pensiones de alimentos. Estar inscrito tiene consecuencias concretas: bloquea la renovación de la licencia de conducir y el pasaporte, impide traspasos de vehículos e inmuebles y condiciona la entrega de ciertos beneficios estatales. Es una de las vías de cobro más efectivas.',
      },
      {
        q: '¿Puedo pedir pensión si nunca se fijó una formalmente?',
        a: 'Sí. Aunque nunca haya existido una pensión fijada por un tribunal o por acuerdo, puedes demandarla. De hecho, mientras no haya una resolución, no hay un monto exigible. Presentar la demanda es el paso que convierte la obligación en algo que se puede cobrar.',
      },
      {
        q: '¿Se puede modificar una pensión ya fijada?',
        a: 'Sí. La pensión se puede aumentar o rebajar cuando cambian las circunstancias: nuevas necesidades de los hijos, variación en los ingresos del alimentante, nacimiento de otros hijos. Se solicita al Tribunal de Familia acreditando el cambio. No se modifica sola: hay que pedirlo.',
      },
      {
        q: '¿Cuánto demora obtener una pensión de alimentos?',
        a: 'Depende de la carga del tribunal y de si hay acuerdo entre las partes. Lo importante es que, al presentar la demanda, se puede solicitar una pensión provisoria: un monto que el tribunal fija de forma temprana para que los hijos no queden sin aporte mientras dura el juicio.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Asegura la pensión · que tus hijos necesitan',
    intro:
      'Cuéntanos tu situación y te decimos cómo fijar o cobrar la pensión de alimentos. La primera orientación es sin compromiso.',
    waMessage:
      'Hola, necesito ayuda con la pensión de alimentos de mis hijos en Copiapó. Mi situación es:',
    guarantees: [
      'Primera orientación sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'La pensión', line2: 'es un derecho de tus hijos.' },
    relatedServices: [
      {
        href: '/derecho-familiar/cuidado-personal-tuicion',
        title: 'Cuidado personal (tuición)',
        body: 'Define legalmente con quién viven los hijos. Suele tramitarse junto con la pensión.',
      },
      {
        href: '/derecho-familiar/regimen-de-visitas',
        title: 'Régimen de visitas',
        body: 'El derecho del padre o madre que no tiene el cuidado personal a mantener contacto con los hijos.',
      },
      {
        href: '/derecho-familiar/divorcio',
        title: 'Divorcio',
        body: 'Si la pensión surge de una separación, regularizamos también el divorcio y sus acuerdos.',
      },
    ],
  },
};
