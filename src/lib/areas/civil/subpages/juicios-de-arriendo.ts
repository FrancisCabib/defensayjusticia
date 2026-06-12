import {
  FileSearch,
  Mail,
  Send,
  Gavel,
  DoorOpen,
} from 'lucide-react';
import type { CivilSubpageConfig } from './types';

/**
 * Subpágina civil · Juicios de arriendo.
 *
 * Tipo: procedimiento especial de la Ley 18.101. La tabla central son las 4
 * acciones del arrendador (restitución por no pago, terminación por
 * incumplimiento, cobro ejecutivo de rentas y reajuste de gastos comunes)
 * con plazos efectivos hasta el lanzamiento. Es el dato que más se busca:
 * «¿cuánto demora desalojar?».
 *
 * Reemplaza la página WP `/derecho-civil/juicios-de-arriendo/`, que en el
 * original tenía contaminación cruzada con responsabilidad civil.
 */
export const juiciosDeArriendo: CivilSubpageConfig = {
  slug: 'juicios-de-arriendo',
  url: '/derecho-civil/juicios-de-arriendo',
  oldUrl: '/derecho-civil/juicios-de-arriendo',

  variants: { criticalDeadline: '2 meses impagos: ya puedes demandar' },

  meta: {
    title: 'Abogado Juicio de Arriendo Copiapó | Desalojo y Cobro',
    description:
      'Abogado de juicios de arriendo en Copiapó: restitución por no pago, cobro de rentas y lanzamiento. Procedimiento Ley 18.101. Honorarios fijos.',
  },

  hero: {
    eyebrow: 'Derecho Civil · Arriendo',
    titlePlain: 'Abogado de',
    titleAccent: 'juicios de arriendo',
    titleEnd: 'en Copiapó',
    subhead:
      'Un arrendatario que no paga, que dañó el inmueble o que no quiere desocupar bloquea tu propiedad y tus rentas todos los meses. La ley te da herramientas para recuperarla, pero el procedimiento exige plazos, notificaciones y prueba precisa.\n\nLitigamos el procedimiento especial de la Ley 18.101 ante el Juzgado Civil de Copiapó: demanda, audiencia única, sentencia y lanzamiento. Te decimos antes de empezar cuánto demora y cuánto cuesta.',
    trustChips: [
      'Procedimiento especial Ley 18.101',
      'Juzgado Civil de Copiapó',
      'Hasta el lanzamiento del inmueble',
    ],
    stats: [
      { value: '4-8', label: 'Meses\nhasta lanzamiento' },
      { value: '2', label: 'Rentas impagas\npara demandar' },
      { value: '1', label: 'Audiencia\núnica' },
    ],
    pullQuote:
      'Cada mes sin demandar es una renta perdida. La ley es clara: 2 mensualidades impagas habilitan la restitución.',
    waMessage:
      'Hola, tengo un arrendatario que no paga / no quiere desocupar en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el juicio de arriendo',
    body:
      'El **juicio de arriendo** es el procedimiento judicial mediante el cual el arrendador exige al arrendatario la **restitución del inmueble**, el **cobro de las rentas adeudadas** o la **terminación del contrato**. Se rige por la **Ley 18.101**, que establece un procedimiento especial más rápido que el ordinario: una sola **audiencia** concentra contestación, prueba y conciliación. Lo conoce el **Juzgado Civil de Copiapó**. Si la sentencia ordena restitución y el arrendatario no se va, procede el **lanzamiento** con auxilio de Carabineros.',
    sourceLink: {
      label: 'Ley 18.101 sobre Arrendamiento de Predios Urbanos (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=29381',
    },
  },

  consequences: {
    eyebrow: 'Por qué actuar tras la segunda renta impaga',
    h2: 'Esperar más · no recupera el inmueble más rápido',
    intro:
      'Mientras el arrendatario no pague, las rentas siguen acumulándose pero también se acumulan los meses que tomará el juicio. Demandar a tiempo es la única forma real de cortar la sangría.',
    alone: {
      title: 'Si esperas o intentas desalojar sin abogado',
      points: [
        'Cada mes que esperas es una renta más que probablemente no recuperarás.',
        'Si haces cambio de chapa o cortas servicios, cometes delito de coacción.',
        'Las cartas notariales sin demanda no producen ningún efecto procesal.',
        'Sin demanda formal, no puedes pedir embargo sobre bienes del arrendatario.',
        'El día del lanzamiento, la fuerza pública solo actúa con orden judicial.',
      ],
    },
    withUs: {
      title: 'Con la demanda bien planteada',
      points: [
        'Te decimos en la primera reunión qué causal corresponde y cuánto demora.',
        'Notificamos por receptor judicial y citamos a la audiencia única.',
        'Cobramos en el mismo juicio las rentas adeudadas y los reajustes.',
        'Solicitamos al tribunal el lanzamiento con Carabineros si no se va.',
        'Coordinamos un cerrajero el día del lanzamiento para entregarte el inmueble.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Las 4 acciones del arrendador',
    h2: 'Qué demanda · corresponde a tu caso',
    intro:
      'No todos los conflictos de arriendo se demandan igual. Elegir la causal correcta define cuánto demora la sentencia y qué se puede cobrar en el mismo juicio.',
    head: [
      'Causal',
      'Cuándo procede',
      'Plazo hasta lanzamiento',
      'Qué hacemos',
    ],
    rows: [
      {
        cells: [
          'Restitución por no pago',
          'Dos o más mensualidades adeudadas (Art. 1977 CC).',
          '4 a 8 meses',
          'Demanda, audiencia única, sentencia y lanzamiento con fuerza pública.',
        ],
        critical: true,
      },
      {
        cells: [
          'Terminación por incumplimiento',
          'Daños al inmueble, subarriendo no autorizado o destino distinto al pactado.',
          '6 a 10 meses',
          'Acreditamos el incumplimiento con prueba (fotos, peritajes) y pedimos restitución.',
        ],
      },
      {
        cells: [
          'Cobro ejecutivo de rentas',
          'Contrato escrito + rentas líquidas y exigibles.',
          '4 a 7 meses',
          'Demanda ejecutiva con embargo sobre bienes del arrendatario.',
        ],
      },
      {
        cells: [
          'Reajuste y gastos comunes',
          'El contrato los prevé y el arrendatario no los paga.',
          '4 a 6 meses',
          'Cobro acumulado con las rentas en la misma demanda.',
        ],
      },
    ],
    note:
      'Plazos referenciales para el Juzgado Civil de Copiapó bajo la Ley 18.101. El lanzamiento exige sentencia firme y orden judicial — nunca se hace por la propia mano del arrendador.',
  },

  process: {
    h2: 'Cómo tramitamos · tu juicio de arriendo',
    intro:
      'Cinco pasos desde el segundo mes impago hasta la entrega del inmueble. En cada etapa sabes qué hacemos y qué obtienes.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos el contrato, las rentas adeudadas y el estado del inmueble.',
        receive: 'Diagnóstico de la causal y proyección de plazos y costos.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Enviamos requerimiento notarial al arrendatario constituyéndolo en mora.',
        receive: 'Mora formalizada · base para la demanda y los intereses.',
        icon: Mail,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Ingresamos la demanda al Juzgado Civil de Copiapó y notificamos por receptor.',
        receive: 'Demanda admitida con fecha de audiencia única.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Audiencia',
        what: 'Comparecemos a la audiencia única: contestación, conciliación y prueba.',
        receive: 'Representación con prueba documental y testifical preparada.',
        icon: Gavel,
      },
      {
        num: '05',
        when: 'Lanzamiento',
        what: 'Con sentencia firme, pedimos el lanzamiento y coordinamos Carabineros y cerrajero.',
        receive: 'Inmueble entregado · acta de recepción a tu nombre.',
        icon: DoorOpen,
      },
    ],
    waMessage:
      'Hola, quiero demandar a un arrendatario en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu demanda',
    intro:
      'Con estos antecedentes podemos preparar la demanda. Si te falta alguno, lo gestionamos.',
    items: [
      'Contrato de arriendo (escrito; si no lo hay, registros de pago).',
      'Comprobantes de pago de rentas y de las rentas impagas.',
      'Cédulas de identidad o datos del arrendatario.',
      'Inscripción de dominio del inmueble (CBR).',
      'Boletas de servicios básicos al día (si el contrato lo exige).',
      'Fotografías o peritajes si hay daños al inmueble.',
    ],
    fallbackNote:
      'Si el contrato fue verbal o no encuentras los pagos, igual podemos demandar: el sistema bancario y la posesión material del inmueble sirven como prueba.',
  },

  lawyer: {
    h2: 'Quién litiga · tu juicio de arriendo',
    lead: {
      name: 'Jorge Véliz Muñoz',
      role: 'Abogado · Civil y Administrativo',
      image: '/equipo/jorge-veliz.webp',
      bio: 'Abogado especializado en Derecho Civil con litigación habitual ante el Juzgado Civil de Copiapó. Tramita restituciones por no pago, terminaciones de contrato y cobros ejecutivos de rentas bajo la Ley 18.101, hasta el lanzamiento con fuerza pública y la entrega material del inmueble.',
      emblematic:
        'Ha obtenido restituciones por no pago en plazos cercanos al mínimo de la Ley 18.101, con sentencias que ordenan también el cobro de rentas adeudadas, reajustes e intereses.',
      credentials: [
        'Ley 18.101 de Arrendamientos',
        'Juzgado Civil de Copiapó',
        'Procedimiento ejecutivo',
        'Lanzamientos con fuerza pública',
      ],
      waDirect:
        'Hola Jorge, vengo de la página de juicios de arriendo. Mi situación es:',
    },
    supportNote:
      'El estudio coordina con receptores judiciales propios y con cerrajeros de confianza el día del lanzamiento, para que la entrega material no dependa de terceros.',
  },

  resolvedCases: {
    h2: 'Arriendos que · volvieron al arrendador',
    intro:
      'Selección anonimizada de juicios de arriendo tramitados por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Abr 2025',
        type: 'Restitución por no pago · 5 mensualidades adeudadas',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Lanzamiento ejecutado · rentas cobradas',
        placeholder: true,
      },
      {
        date: 'Feb 2025',
        type: 'Terminación por daños y subarriendo no autorizado',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Inmueble restituido · daños indemnizados',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Cobro ejecutivo de rentas con contrato escrito',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Embargo sobre bienes · pago efectivo',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Restitución con arrendatario residente fuera de la región',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Sentencia favorable · entrega coordinada',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre juicios de arriendo',
    intro:
      'Si tienes un arrendatario que no paga o que no quiere desocupar, escríbenos por WhatsApp. La primera orientación es sin compromiso.',
    items: [
      {
        q: 'Mi arrendatario no paga, ¿cuándo puedo demandar?',
        a: 'Desde la segunda mensualidad impaga puedes ejercer la acción de restitución por no pago del artículo 1977 del Código Civil. Antes de demandar, conviene enviarle un requerimiento notarial constituyéndolo en mora — eso refuerza el cobro de intereses y reajustes.',
      },
      {
        q: '¿Puedo cambiar la chapa o cortar la luz si no paga?',
        a: 'No. Hacerlo configura los delitos de coacción y de turbación de la posesión. La única vía legal para recuperar el inmueble es la demanda ante el Juzgado Civil, con sentencia y orden de lanzamiento. Cualquier otro camino le entrega al arrendatario una defensa penal contra ti.',
      },
      {
        q: '¿Cuánto demora desde la demanda hasta el lanzamiento?',
        a: 'En el procedimiento especial de la Ley 18.101, entre 4 y 8 meses si el arrendatario no opone defensas mayores. Si las opone, puede llegar a 10 meses. El lanzamiento mismo, una vez firme la sentencia, se ejecuta en pocas semanas con Carabineros.',
      },
      {
        q: '¿Puedo cobrar las rentas adeudadas en el mismo juicio?',
        a: 'Sí. La demanda de restitución por no pago puede acumular el cobro de las rentas vencidas y de las que se vayan venciendo durante el juicio, más reajustes e intereses. Lo común es pedir todo en una sola demanda para evitar dos juicios.',
      },
      {
        q: '¿Sirve un contrato de arriendo verbal?',
        a: 'Sí, pero hay que probarlo. La transferencia mensual al arrendador, el corte de servicios a nombre del arrendatario y la posesión material del inmueble son medios de prueba aceptados. Lo ideal es siempre tener contrato escrito, pero su ausencia no impide demandar.',
      },
      {
        q: '¿Y si el arrendatario tiene hijos menores o adulto mayor?',
        a: 'No suspende el juicio ni el lanzamiento. Sí puede ampliar el plazo que el tribunal otorgue al arrendatario para desocupar (hasta 60 días después de la sentencia, según la Ley 18.101). Lo evaluamos al diseñar la estrategia.',
      },
      {
        q: '¿Cuánto cuesta el juicio de arriendo?',
        a: 'Pactamos honorario fijo por escrito, con la opción de cobrar parte al inicio y parte al obtener sentencia o lanzamiento. A esto se suman gastos efectivos: receptor judicial, cerrajero, eventualmente bodegaje. Te entregamos un presupuesto cerrado antes de empezar.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Recupera tu inmueble · sin pasos en falso',
    intro:
      'Cuéntanos cuántas rentas se adeudan, si tienes contrato escrito y desde cuándo. Te decimos qué causal corresponde, cuánto demora y cuánto cuesta antes de empezar.',
    waMessage:
      'Hola, necesito demandar un juicio de arriendo en Copiapó. Mi situación es:',
    guarantees: [
      'Honorario fijo por escrito',
      'Plazos y gastos del juicio por adelantado',
      'Cobro de rentas + lanzamiento en el mismo juicio',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Tu inmueble de vuelta', line2: 'por el camino legal.' },
    relatedServices: [
      {
        href: '/derecho-civil/juicios-ejecutivos',
        title: 'Juicios ejecutivos',
        body: 'Cobro de las rentas adeudadas cuando hay garantía o aval del arrendatario.',
      },
      {
        href: '/derecho-civil/contratos',
        title: 'Contratos civiles',
        body: 'Redacción de contratos de arriendo con cláusulas que evitan el conflicto.',
      },
      {
        href: '/derecho-civil/responsabilidad-civil',
        title: 'Responsabilidad civil',
        body: 'Indemnización por daños al inmueble más allá del depósito en garantía.',
      },
    ],
  },
};
