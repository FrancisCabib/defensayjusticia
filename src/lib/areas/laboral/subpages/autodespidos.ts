import {
  MessageCircle,
  ScanSearch,
  Gavel,
  Handshake,
  Coins,
  FileSignature,
  Banknote,
  AlertTriangle,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Autodespido / despido indirecto (Art. 171 CT).
 *
 * Reemplaza /autodespidos/ del WP. Inputs pendientes del cliente marcados
 * con [REEMPLAZAR: ...].
 */
export const autodespidos: LaboralSubpageConfig = {
  slug: 'autodespidos',
  url: '/derecho-laboral/autodespidos',
  oldUrl: '/autodespidos',

  variants: {
    caseType: 'despido',
    audience: 'despedido',
    criticalDeadline: 'Aviso a la Inspección: 3 días hábiles',
    sensitivity: 'standard',
  },

  meta: {
    title: 'Autodespido Indirecto en Copiapó | Defensa y Justicia',
    description:
      'Si tu empleador no paga sueldo ni cotizaciones, puedes terminar el contrato con derecho a indemnización. Juzgado del Trabajo de Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Autodespido',
    titlePlain: 'Autodespido o',
    titleAccent: 'despido indirecto',
    titleEnd: 'en Copiapó',
    subhead:
      'Cuando es el **empleador** quien incumple gravemente —no te paga el sueldo, no entera tus cotizaciones, te maltrata o no respeta el contrato—, el artículo 171 del Código del Trabajo te permite **poner término tú mismo** y demandar las mismas indemnizaciones que un despido injustificado, con recargo.\n\nEl autodespido tiene un riesgo: si el tribunal lo rechaza, se entiende que renunciaste. Por eso lo evaluamos contigo **antes** de dar el paso.',
    trustChips: [
      'Juzgado de Letras del Trabajo · Copiapó',
      'Evaluación de viabilidad sin compromiso',
      'Indemnización con recargo',
    ],
    waMessage:
      'Hola, el empleador está incumpliendo el contrato y quiero saber si me conviene el autodespido. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el autodespido (despido indirecto)',
    body:
      'El **autodespido** o **despido indirecto** es el mecanismo del **artículo 171 del Código del Trabajo** por el cual el trabajador pone término al contrato porque el **empleador** incurrió en una causal grave del artículo 160 —no pagar remuneraciones, no enterar cotizaciones, incumplir el contrato o incurrir en conductas de acoso—. Da derecho a las mismas indemnizaciones que un despido injustificado, con un **recargo** que el tribunal fija al acoger la demanda.',
    sourceLink: {
      label: 'Código del Trabajo · Art. 171 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos tu caso · te respondemos · según tu situación',
    intro:
      'El autodespido se evalúa caso a caso porque tiene un riesgo real. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo.',
    cards: [
      {
        icon: Banknote,
        audience: 'activo',
        title: 'No te pagan el sueldo',
        body: 'El empleador te debe remuneraciones o no te entera las cotizaciones. Es la causal de autodespido más frecuente y la más sólida.',
        ctaLabel: 'Evaluar mi autodespido',
        waMessage:
          'Hola, el empleador no me paga el sueldo o las cotizaciones y quiero evaluar el autodespido. Mi situación es:',
        accent: 'urgent',
      },
      {
        icon: AlertTriangle,
        audience: 'activo',
        title: 'El empleador incumple el contrato',
        body: 'Cambió tus funciones, no respeta tu jornada, no entrega condiciones de seguridad o te hostiga. El incumplimiento grave abre la puerta del 171.',
        ctaLabel: 'Consultar mi caso',
        waMessage:
          'Hola, el empleador incumple gravemente mi contrato de trabajo y quiero saber si puedo autodespedirme.',
        accent: 'primary',
      },
      {
        icon: ScanSearch,
        audience: 'activo',
        title: 'Quieres saber si te conviene',
        body: 'Antes de renunciar o de autodespedirte, revisamos si la causal se sostiene. Si no, buscamos otra vía sin que pierdas tus derechos.',
        ctaLabel: 'Pedir una evaluación',
        waMessage:
          'Hola, estoy pensando en autodespedirme y quiero que evalúen si me conviene antes de hacer nada.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · que corren contra ti',
    intro:
      'El autodespido tiene una secuencia de plazos que hay que cumplir con precisión. Un paso mal hecho puede costar el caso completo.',
    rows: [
      {
        plazo: '3 días hábiles',
        from: 'Desde que pones término al contrato',
        whatHappens:
          'Debes comunicar el autodespido por escrito al empleador y enviar copia a la Inspección del Trabajo, indicando la causal y los hechos.',
        whatWeDo:
          'Redactamos la carta de autodespido y la presentamos en plazo, bien fundada.',
      },
      {
        plazo: '60 días hábiles',
        from: 'Desde el autodespido',
        whatHappens:
          'Plazo para demandar ante el Juzgado de Letras del Trabajo el pago de las indemnizaciones y el recargo.',
        whatWeDo:
          'Presentamos la demanda dentro del plazo con toda la prueba del incumplimiento.',
      },
      {
        plazo: 'Antes de actuar',
        from: 'Evaluación de viabilidad',
        whatHappens:
          'Si el tribunal rechaza el autodespido, se entiende que renunciaste y pierdes las indemnizaciones.',
        whatWeDo:
          'Evaluamos contigo si la causal se sostiene antes de enviar cualquier carta.',
      },
      {
        plazo: '4 a 8 meses',
        from: 'Duración del juicio laboral',
        whatHappens:
          'Desde la demanda hasta la sentencia. La conciliación en la audiencia preparatoria resuelve buena parte de los casos.',
        whatWeDo:
          'Negociamos un acuerdo que pague lo adeudado o llevamos el juicio a sentencia.',
      },
      {
        plazo: '2 años',
        from: 'Para cobrar prestaciones impagas',
        whatHappens:
          'Las remuneraciones, horas extra y otras prestaciones adeudadas prescriben en 2 años desde que se hicieron exigibles.',
        whatWeDo:
          'Sumamos a la demanda todas las deudas que aún estén dentro de plazo.',
      },
    ],
    compensationTable: {
      h3: 'Lo que puedes recuperar',
      intro:
        'El autodespido bien fundado da las mismas indemnizaciones que un despido injustificado. Estas cifras son referenciales: dependen de tu sueldo y antigüedad.',
      rows: [
        {
          concept: 'Indemnización por años de servicio',
          basis: 'Un mes de remuneración por cada año trabajado',
          applies: 'Contratos de 1 año o más',
          reference: 'Tope 11 años · Art. 163 CT',
        },
        {
          concept: 'Indemnización sustitutiva del aviso previo',
          basis: 'Un mes de la última remuneración',
          applies: 'Al acogerse el autodespido',
          reference: 'Arts. 171 y 162 CT',
        },
        {
          concept: 'Recargo 50% – 80%',
          basis: 'Sobre la indemnización por años de servicio',
          applies: 'Según la causal del Art. 160 invocada',
          reference: 'Arts. 171 y 168 CT',
        },
        {
          concept: 'Remuneraciones y cotizaciones adeudadas',
          basis: 'Sueldos impagos y cotizaciones no enteradas',
          applies: 'Todo el período adeudado',
          reference: 'Arts. 162 y 510 CT',
        },
        {
          concept: 'Feriado y proporcionales',
          basis: 'Vacaciones no tomadas y feriado proporcional',
          applies: 'Siempre que correspondan',
          reference: 'Art. 73 CT',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo trabajamos · tu autodespido',
    intro:
      'Cinco pasos, sin tecnicismos. El primero es clave: nunca damos el paso del autodespido sin evaluar la viabilidad.',
    steps: [
      {
        num: '01',
        when: 'Hoy · en 24 horas',
        what: 'Recibimos tu WhatsApp y evaluamos si la causal de incumplimiento del empleador se sostiene. Sin costo y sin compromiso.',
        receive: 'Evaluación honesta de viabilidad.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Días 1-3',
        what: 'Si el caso es sólido, redactamos la carta de autodespido y la enviamos al empleador y a la Inspección del Trabajo en plazo.',
        receive: 'Carta de autodespido bien fundada.',
        icon: FileSignature,
      },
      {
        num: '03',
        when: 'Días 3-10',
        what: 'Reunimos la prueba del incumplimiento: liquidaciones, cartolas, correos, testigos. Armamos la teoría del caso.',
        receive: 'Estrategia probatoria de tu demanda.',
        icon: ScanSearch,
      },
      {
        num: '04',
        when: 'Dentro de los 60 días',
        what: 'Presentamos la demanda en el Juzgado de Letras del Trabajo de Copiapó y enfrentamos la audiencia preparatoria.',
        receive: 'Demanda ingresada y conciliación evaluada.',
        icon: Gavel,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Negociamos un acuerdo que pague lo adeudado o llevamos el juicio a sentencia.',
        receive: 'Sentencia o acuerdo + cobro de lo ordenado.',
        icon: Coins,
      },
    ],
    waMessage:
      'Hola, quiero evaluar un autodespido en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué necesitamos para evaluar tu caso',
    intro:
      'Estos antecedentes nos permiten saber si la causal de autodespido se sostiene. Si te falta alguno, igual escríbenos.',
    items: [
      'Contrato de trabajo y anexos',
      'Últimas liquidaciones de sueldo, especialmente las impagas',
      'Certificado o cartola de cotizaciones de tu AFP',
      'Correos, mensajes o documentos que muestren el incumplimiento',
      'Constancias o reclamos hechos antes en la Inspección del Trabajo',
      'Datos de testigos que conozcan la situación',
    ],
    fallbackNote:
      'No te autodespidas por tu cuenta antes de hablar con un abogado: una causal mal fundada se entiende como renuncia. Escríbenos primero.',
  },

  lawyer: {
    h2: 'Quién lleva · tu caso',
    lead: {
      name: 'Alfonso Araya Campusano',
      role: 'Abogado · Derecho laboral',
      image: '/equipo/alfonso-araya.webp',
      bio: 'Abogado laboralista con práctica constante en el Juzgado de Letras del Trabajo de Copiapó. Lleva despidos injustificados, nulidad del despido, tutela laboral y cobro de finiquitos mal liquidados. Su foco está en demostrar cuándo la causal del empleador no se sostiene, para llevar el recargo al máximo que permite la ley a favor del trabajador.',
      emblematic: 'Su trabajo parte por desarmar la causal que invocó el empleador y por fijar la prueba —correos, testigos, registros de asistencia— que decide el juicio. Cuando la causal no se acredita, el recargo sube a favor del trabajador.',
      waDirect:
        'Hola Alfonso, vengo de la página de autodespido. Mi situación es:',
    },
    supportNote:
      'Tu caso se apoya en un equipo de gestión judicial que documenta el incumplimiento del empleador con cartolas, liquidaciones y testigos — la prueba que sostiene el autodespido.',
  },

  resolvedCases: {
    h2: 'Resultados reales · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Nov 2024',
        type: 'Autodespido · sueldos impagos · comercio',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Autodespido acogido + recargo e indemnizaciones',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Autodespido · cotizaciones impagas · servicios',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Conciliación con pago íntegro de lo adeudado',
        placeholder: true,
      },
      {
        date: 'May 2024',
        type: 'Despido indirecto · incumplimiento de jornada',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Sentencia favorable · indemnización con recargo',
        placeholder: true,
      },
      {
        date: 'Feb 2024',
        type: 'Autodespido + tutela · hostigamiento',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Acogido con indemnización adicional por tutela',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el autodespido',
    intro:
      'Si tu caso no aparece aquí, escríbenos por WhatsApp y te respondemos hoy mismo.',
    items: [
      {
        q: '¿Qué es el autodespido y en qué se diferencia de renunciar?',
        a: 'El autodespido —o despido indirecto— es cuando tú pones término al contrato porque el empleador incumplió gravemente. A diferencia de la renuncia, conservas el derecho a la indemnización por años de servicio y al aviso previo, con recargo. La renuncia, en cambio, no da derecho a esas indemnizaciones. Por eso el autodespido bien hecho protege lo que te corresponde.',
      },
      {
        q: '¿Cuándo puedo autodespedirme?',
        a: 'Cuando el empleador incurre en una causal grave del artículo 160: no pagarte las remuneraciones, no enterar tus cotizaciones, incumplir gravemente el contrato, o incurrir en conductas de acoso o maltrato. La causal más sólida y frecuente es el no pago de sueldos o cotizaciones, porque queda documentada. Evaluamos contigo si tu situación califica antes de actuar.',
      },
      {
        q: '¿Qué pasa si el tribunal rechaza el autodespido?',
        a: 'Es el riesgo real del autodespido: si el juez considera que la causal no estaba justificada, se entiende que renunciaste, y pierdes las indemnizaciones. Por eso nunca recomendamos autodespedirse sin una evaluación previa. Si la causal no se sostiene, te proponemos otra vía —como un reclamo o una negociación— para que no pierdas tus derechos.',
      },
      {
        q: '¿Tengo que avisar a la Inspección del Trabajo?',
        a: 'Sí. Al autodespedirte debes comunicarlo por escrito al empleador y enviar una copia a la Inspección del Trabajo dentro de 3 días hábiles, indicando la causal y los hechos en que se funda. Es un requisito formal: si se omite o se hace tarde, puede debilitar el caso. Nosotros redactamos y presentamos esa carta por ti.',
      },
      {
        q: '¿Cuánto plazo tengo para demandar después del autodespido?',
        a: 'Tienes 60 días hábiles desde que pusiste término al contrato para demandar ante el Juzgado de Letras del Trabajo. En la demanda se piden las indemnizaciones, el recargo y todas las prestaciones adeudadas. Es el mismo plazo que para un despido injustificado, y también es de caducidad: conviene no dejarlo correr.',
      },
      {
        q: '¿Cuánto cuesta que lleven mi caso?',
        a: 'Trabajamos con cuota fija (un monto cerrado pactado por escrito al inicio) o cuota litis (un porcentaje sobre lo que efectivamente recuperes, sin pagos por adelantado). La evaluación de viabilidad —el paso más importante en un autodespido— es siempre sin compromiso.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Antes de dar el paso · evaluémoslo juntos',
    intro:
      'El autodespido bien hecho recupera todo lo que te corresponde; mal hecho, se entiende como renuncia. Evaluamos tu caso sin compromiso.',
    waMessage:
      'Hola, necesito asesoría para evaluar un autodespido en Copiapó.',
    confidentialityDisclaimer:
      'Tu consulta es reservada. Puedes escribirnos sin compromiso para una primera evaluación.',
    relatedServices: [
      {
        href: '/derecho-laboral/nulidad-del-despido',
        title: 'Nulidad del despido',
        body: 'Si el empleador no paga cotizaciones, también se activa la nulidad: tu sueldo sigue corriendo.',
      },
      {
        href: '/derecho-laboral/despidos-injustificados',
        title: 'Despido injustificado',
        body: 'Si finalmente te despiden antes de actuar, el despido injustificado es la vía.',
      },
      {
        href: '/derecho-laboral/juicios-de-tutela-laboral',
        title: 'Tutela laboral',
        body: 'Si el incumplimiento incluye acoso o vulneración de derechos, se suma la tutela.',
      },
    ],
  },
};
