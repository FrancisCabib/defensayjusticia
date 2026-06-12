import {
  ClipboardCheck,
  GitBranch,
  Send,
  Gavel,
  Landmark,
} from 'lucide-react';
import type { TributarioSubpageConfig } from './types';

/**
 * Subpágina tributaria · Defensa de casos ante el SII.
 *
 * Tipo: litigación / representación. Es la página más amplia del clúster:
 * cubre la defensa ante el Tribunal Tributario y Aduanero en todas sus
 * instancias. Su tabla central son las instancias y recursos.
 *
 * Reemplaza la página WP `/derecho-tributario/defensa-ante-sii/` (mantiene
 * slug). Corrige el error de copy del WP que la llamaba "abogado laboralista".
 */
export const defensaAnteSii: TributarioSubpageConfig = {
  slug: 'defensa-ante-sii',
  url: '/derecho-tributario/defensa-ante-sii',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Defensa Tributaria ante el SII | Abogado en Copiapó',
    description:
      'Representación ante el Tribunal Tributario y Aduanero de Atacama: reclamos de liquidaciones, giros y procesos sancionatorios del SII. Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Tributario · Defensa ante el SII',
    titlePlain: 'Abogado para tu',
    titleAccent: 'defensa ante el SII',
    titleEnd: 'en Copiapó',
    subhead:
      'Cuando un caso con el SII ya no se resuelve conversando —hay una liquidación, un giro, una resolución que niega una devolución o un proceso sancionatorio— la defensa se traslada al Tribunal Tributario y Aduanero.\n\nAsumimos tu representación en todas las instancias: reclamo ante el TTA de Atacama, apelación ante la Corte y casación ante la Corte Suprema. Construimos la estrategia con prueba y articulado, no con improvisación.',
    trustChips: [
      'Reclamos ante el TTA de Atacama',
      'Apelación y casación',
      'Procesos sancionatorios del SII',
    ],
    stats: [
      { value: '3', label: 'Instancias\njudiciales' },
      { value: 'TTA', label: 'Tribunal\nde Atacama' },
      { value: 'Art. 124', label: 'Código\nTributario' },
    ],
    pullQuote:
      'El SII determina la deuda. Pero quien la confirma o la deja sin efecto es el Tribunal.',
    waMessage:
      'Hola, tengo un caso ante el SII y necesito defensa. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la defensa de casos ante el SII',
    body:
      'La **defensa ante el SII** es la representación legal del contribuyente cuando un acto del Servicio —una liquidación, un giro, una resolución o una sanción— se impugna formalmente. La vía judicial es el **procedimiento general de reclamación** ante el **Tribunal Tributario y Aduanero (TTA)**, tribunal independiente del SII creado por la **Ley 20.322**. Allí el contribuyente reclama, presenta prueba y discute en igualdad de condiciones lo que el SII determinó.',
    sourceLink: {
      label: 'Tribunal Tributario y Aduanero de Atacama',
      href: 'https://www.tta.cl/tribunal-tributario-y-aduanero-de-la-region-de-atacama/',
    },
  },

  consequences: {
    eyebrow: 'Por qué la defensa importa',
    h2: 'Frente al SII en tribunales · la improvisación se paga',
    intro:
      'El SII litiga con abogados que conocen el procedimiento de memoria. Llegar sin defensa especializada inclina el caso desde el primer escrito.',
    alone: {
      title: 'Si enfrentas el caso sin defensa especializada',
      points: [
        'Presentas un reclamo mal fundado que el TTA no puede acoger.',
        'No ofreces la prueba en la oportunidad procesal correcta.',
        'Dejas pasar plazos de reclamo, apelación o casación.',
        'Aceptas un giro o una resolución que era impugnable.',
        'El acto del SII queda firme y la deuda se vuelve definitiva.',
      ],
    },
    withUs: {
      title: 'Con representación ante el Tribunal Tributario',
      points: [
        'Construimos el reclamo con argumentación de fondo y de forma.',
        'Ofrecemos y rendimos la prueba en cada etapa del procedimiento.',
        'Controlamos los plazos de todas las instancias del caso.',
        'Apelamos y recurrimos de casación cuando la sentencia lo amerita.',
        'Pedimos suspender el cobro mientras el caso se discute.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Las instancias del caso',
    h2: 'Hasta dónde llega · tu defensa ante el SII',
    intro:
      'Un caso tributario no se juega en una sola instancia. Estas son las etapas por las que puede pasar tu defensa y lo que hacemos en cada una.',
    head: ['Instancia', 'Ante quién', 'Plazo clave', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'RAV',
          'El propio SII — vía administrativa previa.',
          '30 días hábiles desde la notificación.',
          'Agotamos la vía administrativa cuando puede resolver sin juicio.',
        ],
      },
      {
        cells: [
          'Reclamo · 1ª instancia',
          'Tribunal Tributario y Aduanero de Atacama.',
          '90 días hábiles desde la liquidación o el giro.',
          'Presentamos el reclamo, ofrecemos prueba y alegamos.',
        ],
      },
      {
        cells: [
          'Apelación',
          'Corte de Apelaciones de Copiapó.',
          '15 días desde la sentencia del TTA.',
          'Apelamos cuando la sentencia de primera instancia es desfavorable.',
        ],
      },
      {
        cells: [
          'Casación',
          'Corte Suprema.',
          '15 días desde el fallo de la Corte de Apelaciones.',
          'Recurrimos de casación cuando hay infracción de ley.',
        ],
      },
    ],
    note:
      'Procedimiento general de reclamación del Código Tributario (Arts. 123 y siguientes) y Ley 20.322. Los plazos son referenciales y deben confirmarse según el acto reclamado y su notificación.',
  },

  process: {
    h2: 'Cómo construimos · tu defensa ante el SII',
    intro:
      'Cinco pasos desde la evaluación del caso hasta la sentencia. En cada etapa sabes en qué instancia estás y qué se está jugando.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Evaluamos el caso: qué acto del SII se discute, en qué etapa está y qué plazos corren.',
        receive: 'Un diagnóstico honesto de la viabilidad de tu defensa.',
        icon: ClipboardCheck,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Definimos la estrategia: vía administrativa, reclamo judicial o ambas, con sus costos y tiempos.',
        receive: 'Tu estrategia de defensa por escrito, con plazos claros.',
        icon: GitBranch,
      },
      {
        num: '03',
        when: 'Dentro del plazo',
        what: 'Redactamos y presentamos el reclamo o recurso ante el SII o el Tribunal Tributario.',
        receive: 'El escrito ingresado dentro de plazo, bien fundado.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Durante el juicio',
        what: 'Litigamos ante el TTA: rendimos prueba, presentamos peritajes y alegamos en las audiencias.',
        receive: 'Representación activa en cada etapa del procedimiento.',
        icon: Gavel,
      },
      {
        num: '05',
        when: 'Tras la sentencia',
        what: 'Analizamos el fallo y, si corresponde, apelamos ante la Corte o recurrimos de casación.',
        receive: 'El caso llevado hasta la última instancia que lo admita.',
        icon: Landmark,
      },
    ],
    waMessage:
      'Hola, necesito defensa ante el SII o el Tribunal Tributario en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para asumir tu defensa',
    intro:
      'Para evaluar el caso y construir la defensa necesitamos ver el acto del SII que se discute y sus antecedentes.',
    items: [
      'El acto del SII reclamado: liquidación, giro, resolución o acta de denuncia.',
      'Notificaciones y citaciones previas relacionadas con el caso.',
      'Respuestas o escritos ya presentados ante el SII, si los hay.',
      'Declaraciones de impuestos y libros contables de los períodos en discusión.',
      'Prueba documental disponible: facturas, contratos, cartolas, peritajes.',
      'Fechas de notificación de cada acto (definen los plazos vigentes).',
    ],
    fallbackNote:
      'Podemos asumir el caso en cualquier etapa: antes de reclamar, con un reclamo en curso o para apelar una sentencia. Lo importante es revisar los plazos cuanto antes.',
  },

  lawyer: {
    h2: 'Quién asume · tu defensa tributaria',
    lead: {
      name: 'Iván Sáez Fernandoy',
      role: 'Abogado · Derecho Tributario y Penal Económico',
      image: '/equipo/ivan-saez.webp',
      bio: 'Abogado especializado en Derecho Tributario y Penal Económico, con práctica habitual ante el Tribunal Tributario y Aduanero de Atacama y las Cortes. Asume reclamos de liquidaciones y giros, defensa en procesos sancionatorios del SII y representación de contribuyentes y empresas de Copiapó en todas las instancias.',
      emblematic:
        'Ha obtenido sentencias favorables ante el TTA de Atacama que dejaron sin efecto liquidaciones del SII, y ha sostenido la defensa en apelación ante la Corte de Apelaciones de Copiapó.',
      credentials: [
        'Derecho Tributario',
        'Penal Económico',
        'Litigación ante el TTA',
      ],
      waDirect:
        'Hola Iván, vengo de la página de defensa ante el SII. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con contadores y auditores que elaboran peritajes contables y reconstruyen la prueba — clave para sostener la defensa con respaldo técnico ante el Tribunal Tributario.',
  },

  resolvedCases: {
    h2: 'Casos ante el SII · que terminaron bien',
    intro:
      'Selección anonimizada de defensas ante el SII y el TTA asumidas por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Reclamo de liquidación de renta de empresa',
        venue: 'Tribunal Tributario y Aduanero de Atacama',
        outcome: 'Reclamo acogido · liquidación dejada sin efecto',
        placeholder: true,
      },
      {
        date: 'Dic 2024',
        type: 'Resolución que negaba una devolución de IVA',
        venue: 'Tribunal Tributario y Aduanero de Atacama',
        outcome: 'Devolución reconocida al contribuyente',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Proceso sancionatorio por infracción tributaria',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Multa rebajada de forma sustancial',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Apelación de sentencia tributaria desfavorable',
        venue: 'Corte de Apelaciones de Copiapó',
        outcome: 'Sentencia revocada en segunda instancia',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre la defensa ante el SII',
    intro:
      'Si tienes un caso abierto con el SII, conviene evaluar la defensa antes de que los plazos se cierren. Escríbenos por WhatsApp.',
    items: [
      {
        q: '¿Qué es el Tribunal Tributario y Aduanero?',
        a: 'El Tribunal Tributario y Aduanero (TTA) es un tribunal independiente del SII, creado por la Ley 20.322, ante el cual el contribuyente reclama los actos del Servicio. La Región de Atacama cuenta con su propio TTA, con asiento en Copiapó. Que sea un tribunal independiente es clave: el caso ya no lo resuelve el SII, sino un juez imparcial.',
      },
      {
        q: '¿Qué actos del SII se pueden reclamar?',
        a: 'Se pueden reclamar las liquidaciones, los giros, las resoluciones que inciden en el pago de un impuesto o en sus elementos, y las resoluciones que niegan una devolución, entre otros. También se ejerce defensa en los procesos sancionatorios por infracciones tributarias. En cada caso evaluamos qué acto se impugna y por qué vía.',
      },
      {
        q: '¿Cuánto tiempo tengo para reclamar ante el TTA?',
        a: 'El plazo general es de 90 días hábiles desde la notificación del acto reclamado, según el procedimiento general de reclamación del Código Tributario. Existen procedimientos especiales con plazos distintos. Por eso lo primero que revisamos es la fecha de notificación: define qué plazo corre y cuánto queda.',
      },
      {
        q: '¿Mientras dura el juicio, el SII puede cobrarme?',
        a: 'Al reclamar se puede solicitar la suspensión del cobro mientras se tramita el caso. Concedida la suspensión, la Tesorería no puede ejecutar la deuda discutida hasta que exista sentencia. Es una de las primeras gestiones que hacemos al asumir una defensa.',
      },
      {
        q: '¿Conviene la vía administrativa o ir directo al tribunal?',
        a: 'Depende del caso. La vía administrativa (RAV) puede resolver rápido un error claro y demostrable, sin juicio. Cuando hay una discusión de fondo sobre la interpretación de la ley o sobre la prueba, suele convenir el reclamo judicial ante el TTA. Lo evaluamos con los números y los antecedentes a la vista.',
      },
      {
        q: '¿Atienden defensa de personas y de empresas?',
        a: 'Sí. Asumimos la defensa de personas naturales y de empresas ante el SII y el Tribunal Tributario, en casos de IVA, renta, gastos rechazados, devoluciones y procesos sancionatorios. En casos de empresa coordinamos con el contador para articular la prueba contable.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Tu defensa ante el SII · empieza por una evaluación',
    intro:
      'Cuéntanos qué acto del SII estás enfrentando y te decimos con franqueza qué defensa es posible y qué plazos tienes.',
    waMessage:
      'Hola, tengo un caso ante el SII o el Tribunal Tributario en Copiapó y necesito defensa. Mi situación es:',
    guarantees: [
      'Evaluación inicial sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad tributaria absoluta',
    ],
    mantra: { line1: 'El SII no tiene', line2: 'la última palabra.' },
    relatedServices: [
      {
        href: '/derecho-tributario/liquidaciones-sii-mal-calculadas',
        title: 'Liquidaciones mal calculadas',
        body: 'Si el acto que enfrentas es una liquidación, revisamos cada partida antes de reclamar.',
      },
      {
        href: '/derecho-tributario/citaciones-sii',
        title: 'Citaciones del SII',
        body: 'Si el caso aún está en etapa de citación, todavía se puede resolver sin llegar a juicio.',
      },
      {
        href: '/derecho-tributario/prescripcion-tributaria',
        title: 'Prescripción tributaria',
        body: 'La prescripción es una de las defensas más sólidas: revisamos si la deuda ya está fuera de plazo.',
      },
    ],
  },
};
