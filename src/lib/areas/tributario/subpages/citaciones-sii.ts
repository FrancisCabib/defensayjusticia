import {
  FileSearch,
  ClipboardList,
  PenLine,
  Send,
  Scale,
} from 'lucide-react';
import type { TributarioSubpageConfig } from './types';

/**
 * Subpágina tributaria · Citaciones del SII.
 *
 * Tipo: etapa procedimental time-critical. La citación del Art. 63 CT abre un
 * plazo fatal de 1 mes — de ahí el chip rojo en el hero.
 *
 * Reemplaza la página WP `/derecho-tributario/recibiste-una-citacion-del-sii-
 * preparate-y-responde-a-tiempo/` (slug largo → `citaciones-sii`, con 301).
 */
export const citacionesSii: TributarioSubpageConfig = {
  slug: 'citaciones-sii',
  url: '/derecho-tributario/citaciones-sii',
  oldUrl: '/derecho-tributario/recibiste-una-citacion-del-sii-preparate-y-responde-a-tiempo',

  variants: { criticalDeadline: 'Tienes 1 mes para responder' },

  meta: {
    title: 'Citación del SII en Copiapó | Tienes 1 mes para responder',
    description:
      'Si el SII te citó, tienes 1 mes para responder por escrito. En Copiapó preparamos tu respuesta y la prueba antes de que la citación se convierta en liquidación.',
  },

  hero: {
    eyebrow: 'Derecho Tributario · Citaciones',
    titlePlain: 'Abogado para',
    titleAccent: 'citaciones del SII',
    titleEnd: 'en Copiapó',
    subhead:
      'Una citación del Servicio de Impuestos Internos no es una deuda todavía: es la última oportunidad de explicar tu situación antes de que el SII liquide. Pero el reloj ya está corriendo.\n\nTienes un mes para responder por escrito. Una respuesta apresurada —o el silencio— deja el camino libre para una liquidación. Preparamos tu respuesta con respaldo técnico y dentro del plazo.',
    trustChips: [
      'Respuesta dentro de plazo',
      'Antesala de la liquidación',
      'Art. 63 del Código Tributario',
    ],
    stats: [
      { value: '1 mes', label: 'Plazo para\nresponder' },
      { value: '+1 mes', label: 'Prórroga\nposible' },
      { value: 'Art. 63', label: 'Código\nTributario' },
    ],
    pullQuote:
      'Una citación bien respondida cierra el caso. Mal respondida, lo abre.',
    waMessage:
      'Hola, me llegó una citación del SII y necesito ayuda para responder a tiempo. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es una citación del SII',
    body:
      'La **citación** es la comunicación formal con que el SII pide al contribuyente confirmar, aclarar, rectificar o ampliar una declaración de impuestos. Está regulada en el **Art. 63 del Código Tributario** y otorga un plazo de **un mes para responder por escrito**, prorrogable hasta por un mes más. Es el trámite previo a la liquidación: si no se responde, o se responde de forma insuficiente, el SII queda habilitado para liquidar los impuestos que estime adeudados.',
    sourceLink: {
      label: 'Código Tributario · Art. 63 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=6374',
    },
  },

  consequences: {
    eyebrow: 'Por qué importa responder bien',
    h2: 'Una citación mal respondida · es una liquidación anunciada',
    intro:
      'La citación es el punto donde aún se puede convencer al SII. Lo que entregues —o dejes de entregar— define si el caso se cierra o escala.',
    alone: {
      title: 'Si respondes sin asesoría',
      points: [
        'Entregas documentos que confirman la observación del SII en tu contra.',
        'Dejas pasar el plazo de un mes y el SII liquida sin oírte.',
        'Reconoces partidas o períodos que podían defenderse.',
        'La citación se transforma en liquidación con intereses, reajustes y multas.',
        'Pierdes la prórroga por no pedirla antes del vencimiento.',
      ],
    },
    withUs: {
      title: 'Con una respuesta preparada por abogado',
      points: [
        'Revisamos exactamente qué períodos y partidas observa el SII.',
        'Reunimos solo el respaldo que conviene presentar.',
        'Redactamos una respuesta técnica que desactiva las observaciones.',
        'Pedimos la prórroga a tiempo cuando el caso necesita más prueba.',
        'Si igualmente se liquida, llegamos al reclamo con la defensa ya armada.',
      ],
    },
  },

  keyData: {
    eyebrow: 'El reloj de la citación',
    h2: 'Los plazos que · corren desde la notificación',
    intro:
      'Desde que el SII te notifica la citación, cada etapa tiene su plazo. El primero es fatal: vencido sin respuesta, el SII puede liquidar.',
    head: ['Plazo', 'Etapa', 'Qué ocurre', 'Qué hacemos'],
    rows: [
      {
        cells: [
          '1 mes',
          'Desde la notificación de la citación.',
          'Plazo para responder por escrito ante el SII (Art. 63 CT).',
          'Preparamos la respuesta y la prueba documental dentro del plazo.',
        ],
        critical: true,
      },
      {
        cells: [
          '+1 mes',
          'Prórroga solicitada antes del vencimiento del plazo.',
          'El SII puede ampliar el plazo de respuesta hasta por un mes más.',
          'Pedimos la prórroga cuando el caso necesita reunir más antecedentes.',
        ],
      },
      {
        cells: [
          'Sin respuesta',
          'Vencido el plazo sin contestar la citación.',
          'El SII queda habilitado para liquidar los impuestos observados.',
          'Evitamos llegar a este punto: respondemos siempre dentro de plazo.',
        ],
      },
      {
        cells: [
          '+3 meses',
          'Efecto de la citación sobre la prescripción.',
          'Aumenta en 3 meses el plazo de prescripción de las partidas citadas.',
          'Controlamos los plazos para no perder defensas por prescripción.',
        ],
      },
    ],
    note:
      'Plazos del Art. 63 del Código Tributario. La prórroga debe solicitarse antes del vencimiento. Una citación puede observar varios períodos y partidas, cada una con su propio respaldo.',
  },

  process: {
    h2: 'Cómo preparamos · tu respuesta al SII',
    intro:
      'Cinco pasos desde que nos escribes hasta que el SII recibe tu respuesta. Trabajamos contra el plazo desde el primer día.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Leemos la citación completa e identificamos qué períodos, impuestos y partidas observa el SII.',
        receive: 'Un diagnóstico claro de qué te está pidiendo el SII y por qué.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Definimos la estrategia y reunimos el respaldo documental que conviene presentar para cada partida observada.',
        receive: 'La lista exacta de documentos a aportar — y los que no.',
        icon: ClipboardList,
      },
      {
        num: '03',
        when: 'Semanas 2 a 3',
        what: 'Redactamos la respuesta a la citación: argumentación técnica y legal partida por partida.',
        receive: 'El escrito de respuesta listo para presentar al SII.',
        icon: PenLine,
      },
      {
        num: '04',
        when: 'Antes del vencimiento',
        what: 'Presentamos la respuesta dentro del plazo o, si el caso lo exige, solicitamos la prórroga a tiempo.',
        receive: 'Respuesta ingresada al SII con constancia de plazo cumplido.',
        icon: Send,
      },
      {
        num: '05',
        when: 'Después de responder',
        what: 'Hacemos seguimiento. Si el SII igualmente liquida, reclamamos ante el Tribunal Tributario con la defensa ya construida.',
        receive: 'Una hoja de ruta clara de lo que viene en tu caso.',
        icon: Scale,
      },
    ],
    waMessage:
      'Hola, necesito que me ayuden a responder una citación del SII en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para responder la citación',
    intro:
      'Para construir tu respuesta necesitamos partir por la citación y el respaldo de los períodos observados. Si te falta algo, escríbenos igual.',
    items: [
      'La citación del SII completa, con todas sus hojas.',
      'Declaraciones de impuestos de los períodos citados (F22, F29).',
      'Libros contables y registros del período observado.',
      'Facturas, boletas y contratos que respalden las partidas cuestionadas.',
      'Cartolas bancarias relacionadas con los movimientos observados.',
      'Cualquier notificación o requerimiento previo del SII sobre el mismo caso.',
    ],
    fallbackNote:
      'Lo urgente es avisarnos apenas recibas la citación: el plazo de un mes empieza a correr de inmediato. La documentación la ordenamos contigo en los días siguientes.',
  },

  lawyer: {
    h2: 'Quién responde · la citación contigo',
    lead: {
      name: 'Iván Sáez Fernandoy',
      role: 'Abogado · Derecho Tributario y Penal Económico',
      image: '/equipo/ivan-saez.webp',
      bio: 'Abogado especializado en Derecho Tributario y Penal Económico, con práctica habitual ante el SII y el Tribunal Tributario y Aduanero de Atacama. Ha respondido citaciones de IVA, renta y gastos rechazados de contribuyentes y empresas de Copiapó, evitando que escalen a liquidación.',
      emblematic:
        'Ha logrado que el SII desestime observaciones completas tras la respuesta a la citación, cerrando el proceso sin liquidación ni deuda para el contribuyente.',
      credentials: [
        'Derecho Tributario',
        'Penal Económico',
        'Litigación ante el TTA',
      ],
      waDirect:
        'Hola Iván, vengo de la página de citaciones del SII. Me llegó una citación y mi situación es:',
    },
    supportNote:
      'El estudio trabaja con contadores y auditores que reconstruyen el respaldo de cada partida observada — clave para que la respuesta a la citación se sostenga con prueba sólida y no solo con argumentos.',
  },

  resolvedCases: {
    h2: 'Citaciones que no · terminaron en deuda',
    intro:
      'Selección anonimizada de citaciones del SII respondidas por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Citación por diferencias de IVA crédito fiscal',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Observaciones desestimadas · sin liquidación',
        placeholder: true,
      },
      {
        date: 'Dic 2024',
        type: 'Citación por gastos rechazados de empresa',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Gastos acreditados · partidas rebajadas',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Citación por ingresos no declarados (renta)',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Respuesta acogida · diferencia reducida al mínimo',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Citación con prórroga por falta de respaldo',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Prórroga obtenida · caso cerrado sin deuda',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre la citación del SII',
    intro:
      'Si el SII te citó, no esperes: el plazo de un mes ya está corriendo. Escríbenos por WhatsApp y te orientamos.',
    items: [
      {
        q: 'Me llegó una citación del SII, ¿qué hago primero?',
        a: 'Lo primero es no responder a la rápida ni ignorarla. La citación abre un plazo de un mes para contestar por escrito. Revisa qué períodos y partidas observa el SII, no entregues documentos sin antes evaluar qué dicen, y busca asesoría de inmediato: ese mes pasa rápido y define el resto del proceso.',
      },
      {
        q: '¿Cuánto tiempo tengo para responder una citación?',
        a: 'Un mes desde la notificación, según el Art. 63 del Código Tributario. Ese plazo se puede prorrogar hasta por un mes más, pero la prórroga debe solicitarse antes de que venza el plazo original. Vencido el plazo sin respuesta, el SII queda habilitado para liquidar.',
      },
      {
        q: '¿Qué pasa si no respondo la citación?',
        a: 'Si no respondes, o si tu respuesta es insuficiente, el SII puede liquidar los impuestos que estime adeudados. La liquidación incorpora reajustes, intereses y, según el caso, multas. A partir de ahí la defensa se traslada al Tribunal Tributario y el caso se vuelve más largo y costoso.',
      },
      {
        q: '¿Una citación significa que ya tengo una deuda?',
        a: 'No. La citación no es una deuda ni una liquidación: es una solicitud de aclaración. Es, de hecho, la última instancia para explicar tu situación antes de que el SII determine algo. Una buena respuesta puede cerrar el caso sin que llegue a generarse deuda alguna.',
      },
      {
        q: '¿Conviene pedir la prórroga del plazo?',
        a: 'Depende. La prórroga conviene cuando el caso necesita reunir más respaldo o reconstruir contabilidad, porque permite presentar una respuesta más sólida. No conviene pedirla por inercia: lo evaluamos según los períodos observados y el respaldo disponible. Lo importante es solicitarla antes del vencimiento.',
      },
      {
        q: '¿Atienden citaciones de personas y de empresas?',
        a: 'Sí. Respondemos citaciones de personas naturales (segunda categoría, boletas de honorarios, ingresos no declarados) y de empresas (IVA, renta de primera categoría, gastos rechazados, diferencias de crédito fiscal). En casos de empresa coordinamos con tu contador externo.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Responde la citación · con estrategia, no a ciegas',
    intro:
      'El plazo de un mes ya empezó a correr. Cuéntanos qué dice tu citación y preparamos tu respuesta antes de que se transforme en liquidación.',
    waMessage:
      'Hola, me llegó una citación del SII en Copiapó y necesito responder a tiempo. Mi situación es:',
    guarantees: [
      'Diagnóstico inicial sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad tributaria absoluta',
    ],
    mantra: { line1: 'Una citación tiene plazo.', line2: 'Tu defensa empieza hoy.' },
    relatedServices: [
      {
        href: '/derecho-tributario/fiscalizacion-sii',
        title: 'Fiscalización del SII',
        body: 'La citación es una etapa de la fiscalización. Mira el proceso completo de principio a fin.',
      },
      {
        href: '/derecho-tributario/liquidaciones-sii-mal-calculadas',
        title: 'Liquidaciones mal calculadas',
        body: 'Si la citación ya derivó en una liquidación, revisamos cada partida y reclamamos lo que no corresponde.',
      },
      {
        href: '/derecho-tributario/defensa-ante-sii',
        title: 'Defensa ante el SII',
        body: 'Representación ante el Tribunal Tributario y Aduanero de Atacama si el caso escala a juicio.',
      },
    ],
  },
};
