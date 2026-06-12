import {
  FileSearch,
  Calculator,
  GitBranch,
  Send,
  Gavel,
} from 'lucide-react';
import type { TributarioSubpageConfig } from './types';

/**
 * Subpágina tributaria · Liquidaciones del SII mal calculadas.
 *
 * Tipo: impugnación de un acto (la liquidación). Time-critical por el plazo
 * de 90 días hábiles para reclamar ante el TTA → chip rojo en el hero.
 *
 * Reemplaza la página WP `/derecho-tributario/revisiones-del-servicio-de-
 * impuestos-internos-mal-liquidadas/` (slug largo → `liquidaciones-sii-mal-
 * calculadas`, con 301).
 */
export const liquidacionesSiiMalCalculadas: TributarioSubpageConfig = {
  slug: 'liquidaciones-sii-mal-calculadas',
  url: '/derecho-tributario/liquidaciones-sii-mal-calculadas',
  oldUrl: '/derecho-tributario/revisiones-del-servicio-de-impuestos-internos-mal-liquidadas',

  variants: { criticalDeadline: '90 días hábiles para reclamar' },

  meta: {
    title: 'Liquidación del SII mal calculada | Abogado en Copiapó',
    description:
      '¿El SII calculó mal tus impuestos? Revisamos cada partida y la reclamamos ante el Tribunal Tributario antes de que la deuda quede firme. Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Tributario · Liquidaciones',
    titlePlain: 'Abogado para',
    titleAccent: 'liquidaciones del SII',
    titleEnd: 'mal calculadas',
    subhead:
      'Una liquidación del SII no es infalible. Gastos rechazados sin fundamento, partidas duplicadas, períodos ya prescritos o interpretaciones forzadas hacen que muchas liquidaciones cobren más de lo que corresponde.\n\nRevisamos la liquidación partida por partida y la reclamamos ante el Tribunal Tributario y Aduanero de Atacama. No pagues una cifra antes de saber si está bien calculada.',
    trustChips: [
      'Revisión partida por partida',
      'Reclamo ante el TTA de Atacama',
      'RAV y vía judicial',
    ],
    stats: [
      { value: '90 días', label: 'Hábiles para\nreclamar' },
      { value: '30 días', label: 'Hábiles para\nla RAV' },
      { value: 'Art. 24', label: 'Código\nTributario' },
    ],
    pullQuote:
      'Antes de pagar una liquidación, conviene revisar si el SII calculó bien.',
    waMessage:
      'Hola, el SII me notificó una liquidación que creo que está mal calculada. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es una liquidación del SII',
    body:
      'La **liquidación** es el acto con que el SII determina formalmente el impuesto que estima adeudado, sumando reajustes, intereses y multas. Está regulada en el **Art. 24 del Código Tributario** y suele dictarse después de una citación. No es una deuda definitiva: el contribuyente puede pedir su corrección por la vía administrativa —la **Reposición Administrativa Voluntaria (Art. 123 bis)**— o reclamarla ante el **Tribunal Tributario y Aduanero** dentro de 90 días hábiles (Art. 124).',
    sourceLink: {
      label: 'Código Tributario · Art. 24 y 124 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=6374',
    },
  },

  consequences: {
    eyebrow: 'Por qué revisarla antes de pagar',
    h2: 'Aceptar una liquidación sin revisarla · puede costarte millones',
    intro:
      'Una liquidación se calcula con la información que el SII tiene, no siempre completa ni bien interpretada. Lo que hagas en los días siguientes define cuánto terminas pagando.',
    alone: {
      title: 'Si aceptas la liquidación sin revisarla',
      points: [
        'Pagas gastos rechazados que sí eran acreditables.',
        'Asumes partidas duplicadas o errores aritméticos del SII.',
        'No detectas que parte de los períodos liquidados ya estaban prescritos.',
        'Dejas pasar los 90 días hábiles y la liquidación queda firme.',
        'El monto pasa a giro y la Tesorería inicia el cobro con embargos.',
      ],
    },
    withUs: {
      title: 'Con una liquidación revisada por abogado',
      points: [
        'Revisamos cada partida y el cálculo de reajustes, intereses y multas.',
        'Acreditamos los gastos rechazados con respaldo contable y legal.',
        'Detectamos períodos prescritos que el SII no puede liquidar.',
        'Elegimos la mejor vía: corrección administrativa (RAV) o reclamo judicial.',
        'Reclamamos ante el TTA y pedimos suspender el cobro mientras dura el juicio.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Cómo se impugna la liquidación',
    h2: 'Las vías para · corregir una liquidación del SII',
    intro:
      'Frente a una liquidación mal calculada hay caminos concretos, cada uno con su plazo. Elegir bien —y a tiempo— es la diferencia entre corregirla y pagarla.',
    head: ['Vía', 'Plazo', 'Ante quién', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'RAV',
          '30 días hábiles',
          'El propio SII — Reposición Administrativa Voluntaria (Art. 123 bis CT).',
          'Pedimos corregir el error sin llegar a juicio cuando conviene.',
        ],
      },
      {
        cells: [
          'Reclamo judicial',
          '90 días hábiles',
          'Tribunal Tributario y Aduanero de Atacama (Art. 124 CT).',
          'Reclamamos la liquidación y pedimos suspender el cobro.',
        ],
        critical: true,
      },
      {
        cells: [
          'Sin reclamar',
          'Vencidos los plazos',
          'La liquidación queda firme y se transforma en deuda exigible.',
          'Evitamos este punto: actuamos siempre dentro de plazo.',
        ],
      },
      {
        cells: [
          'Giro',
          'Tras la liquidación firme',
          'La Tesorería General inicia el cobro de la deuda.',
          'Discutimos errores de cálculo y prescripción aun en cobranza.',
        ],
      },
    ],
    note:
      'Plazos del Código Tributario (Arts. 123 bis y 124). Interponer la RAV no hace perder el plazo para reclamar judicialmente. Cada liquidación debe revisarse en concreto.',
  },

  process: {
    h2: 'Cómo reclamamos · una liquidación mal calculada',
    intro:
      'Cinco pasos desde que nos muestras la liquidación hasta el reclamo resuelto. Trabajamos contra el plazo de 90 días.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Leemos la liquidación completa e identificamos qué partidas, períodos e impuestos incluye.',
        receive: 'Un diagnóstico de qué te está cobrando el SII y por qué.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Revisamos partida por partida: gastos rechazados, errores de cálculo, intereses y períodos prescritos.',
        receive: 'El detalle de qué se puede objetar y con qué fundamento.',
        icon: Calculator,
      },
      {
        num: '03',
        when: 'Semana 2',
        what: 'Definimos la vía: corrección administrativa por RAV o reclamo judicial ante el Tribunal Tributario.',
        receive: 'La estrategia elegida, con sus plazos y costos por escrito.',
        icon: GitBranch,
      },
      {
        num: '04',
        when: 'Dentro del plazo',
        what: 'Presentamos la RAV o el reclamo ante el TTA con la prueba documental y los argumentos.',
        receive: 'El reclamo ingresado dentro de plazo, con respaldo.',
        icon: Send,
      },
      {
        num: '05',
        when: 'Durante el juicio',
        what: 'Litigamos ante el TTA, presentamos prueba y pedimos suspender el cobro mientras dura el reclamo.',
        receive: 'Tu defensa sostenida y el cobro detenido.',
        icon: Gavel,
      },
    ],
    waMessage:
      'Hola, necesito que revisen una liquidación del SII que creo mal calculada. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu liquidación',
    intro:
      'Para revisar el cálculo del SII necesitamos la liquidación y el respaldo de las partidas observadas. Si te falta algo, escríbenos igual.',
    items: [
      'La liquidación del SII completa, con todas sus partidas y anexos.',
      'La citación previa y la respuesta que se haya presentado, si existen.',
      'Declaraciones de impuestos de los períodos liquidados (F22, F29).',
      'Facturas, boletas, contratos y respaldo de los gastos rechazados.',
      'Libros contables del período liquidado.',
      'Fecha exacta de notificación de la liquidación (define el plazo).',
    ],
    fallbackNote:
      'El dato más urgente es la fecha de notificación de la liquidación: desde ahí corren los 90 días para reclamar. Avísanos pronto y reunimos el resto contigo.',
  },

  lawyer: {
    h2: 'Quién reclama · tu liquidación ante el TTA',
    lead: {
      name: 'Iván Sáez Fernandoy',
      role: 'Abogado · Derecho Tributario y Penal Económico',
      image: '/equipo/ivan-saez.webp',
      bio: 'Abogado especializado en Derecho Tributario y Penal Económico, con práctica habitual ante el Tribunal Tributario y Aduanero de Atacama. Reclama liquidaciones de IVA, renta y gastos rechazados de contribuyentes y empresas de Copiapó, por la vía administrativa y judicial.',
      emblematic:
        'Ha logrado que el Tribunal Tributario de Atacama deje sin efecto partidas completas de liquidaciones del SII, rebajando de forma sustancial la deuda determinada.',
      credentials: [
        'Derecho Tributario',
        'Penal Económico',
        'Litigación ante el TTA',
      ],
      waDirect:
        'Hola Iván, vengo de la página de liquidaciones mal calculadas. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con contadores y auditores que recalculan cada partida y acreditan los gastos rechazados — clave para demostrar ante el TTA que la liquidación del SII está mal calculada.',
  },

  resolvedCases: {
    h2: 'Liquidaciones que · se corrigieron a tiempo',
    intro:
      'Selección anonimizada de reclamos de liquidaciones asumidos por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Abr 2025',
        type: 'Liquidación de IVA con crédito fiscal rechazado',
        venue: 'Tribunal Tributario y Aduanero de Atacama',
        outcome: 'Crédito acreditado · liquidación rebajada',
        placeholder: true,
      },
      {
        date: 'Ene 2025',
        type: 'Liquidación de renta con gastos rechazados',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'RAV acogida · gastos aceptados sin juicio',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Liquidación que incluía períodos prescritos',
        venue: 'Tribunal Tributario y Aduanero de Atacama',
        outcome: 'Períodos prescritos excluidos de la deuda',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Liquidación con error de cálculo de intereses',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Cálculo corregido · deuda reducida',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre liquidaciones del SII',
    intro:
      'Si recibiste una liquidación que no compartes, no la pagues sin revisarla. Escríbenos por WhatsApp y te orientamos.',
    items: [
      {
        q: '¿Qué hago si el SII me liquidó un monto que no comparto?',
        a: 'No la pagues de inmediato ni la ignores. Una liquidación se puede impugnar: tienes 30 días hábiles para pedir su corrección administrativa por la vía de la Reposición Administrativa Voluntaria (RAV) y 90 días hábiles para reclamarla ante el Tribunal Tributario. Lo primero es revisar partida por partida si el cálculo es correcto.',
      },
      {
        q: '¿Cuánto tiempo tengo para reclamar una liquidación?',
        a: '90 días hábiles desde la notificación de la liquidación para reclamar ante el Tribunal Tributario y Aduanero (Art. 124 del Código Tributario). Por la vía administrativa, la RAV tiene un plazo de 30 días hábiles. Vencidos los plazos, la liquidación queda firme y se transforma en una deuda exigible.',
      },
      {
        q: '¿Qué es la RAV y cuándo conviene?',
        a: 'La Reposición Administrativa Voluntaria (Art. 123 bis del Código Tributario) es una vía para pedirle al propio SII que corrija la liquidación, sin ir a juicio. Conviene cuando el error es claro y demostrable —un cálculo equivocado, una partida duplicada—. Interponerla no te hace perder el plazo para reclamar judicialmente si el SII no la acoge.',
      },
      {
        q: '¿Mientras reclamo, igual tengo que pagar?',
        a: 'No de forma inmediata. Al reclamar una liquidación ante el Tribunal Tributario se puede pedir la suspensión del cobro mientras dura el juicio. Eso evita que la Tesorería inicie embargos sobre la deuda discutida hasta que haya sentencia.',
      },
      {
        q: '¿Cuáles son los errores más comunes en una liquidación?',
        a: 'Los más frecuentes son gastos rechazados que sí eran acreditables, créditos fiscales de IVA desconocidos sin fundamento, partidas duplicadas, errores en el cálculo de reajustes e intereses, y la liquidación de períodos que ya estaban prescritos. Por eso la revisión partida por partida es el primer paso.',
      },
      {
        q: '¿Cuánto demora un reclamo ante el Tribunal Tributario?',
        a: 'Un reclamo en primera instancia ante el TTA suele tomar entre uno y dos años, según la complejidad del caso y la prueba involucrada. Mientras dura, si se obtuvo la suspensión del cobro, la deuda discutida no puede ejecutarse.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Revisa tu liquidación · antes de que quede firme',
    intro:
      'Tienes 90 días hábiles para reclamar. Cuéntanos qué te liquidó el SII y revisamos si el cálculo está bien hecho.',
    waMessage:
      'Hola, el SII me notificó una liquidación en Copiapó que creo mal calculada. Mi situación es:',
    guarantees: [
      'Diagnóstico inicial sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad tributaria absoluta',
    ],
    mantra: { line1: 'El SII calcula.', line2: 'El Tribunal corrige.' },
    relatedServices: [
      {
        href: '/derecho-tributario/defensa-ante-sii',
        title: 'Defensa ante el SII',
        body: 'Representación completa ante el Tribunal Tributario y Aduanero de Atacama en todas las instancias.',
      },
      {
        href: '/derecho-tributario/citaciones-sii',
        title: 'Citaciones del SII',
        body: 'La liquidación suele venir después de una citación. Si aún estás en esa etapa, todavía se puede evitar.',
      },
      {
        href: '/derecho-tributario/prescripcion-tributaria',
        title: 'Prescripción tributaria',
        body: 'Si la liquidación incluye períodos antiguos, revisamos si el SII llegó fuera de plazo.',
      },
    ],
  },
};
