import {
  MessageCircle,
  ScanSearch,
  Scale,
  Handshake,
  Gavel,
  Coins,
  ShieldAlert,
  UserX,
  ShieldCheck,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Juicios de tutela laboral (Arts. 485-495 CT).
 *
 * Reemplaza /juicios-de-tutela-laboral/ del WP. Inputs pendientes del cliente
 * marcados con [REEMPLAZAR: ...].
 */
export const juiciosDeTutelaLaboral: LaboralSubpageConfig = {
  slug: 'juicios-de-tutela-laboral',
  url: '/derecho-laboral/juicios-de-tutela-laboral',
  oldUrl: '/juicios-de-tutela-laboral',

  variants: {
    caseType: 'tutela',
    audience: 'despedido',
    criticalDeadline: 'Plazo: 60 días hábiles para demandar',
    sensitivity: 'standard',
  },

  meta: {
    title:
      'Juicios de Tutela Laboral en Copiapó | Defensa y Justicia',
    description:
      'Si tu empleador vulneró derechos fundamentales —discriminación, represalias, daño—, la tutela laboral da indemnización de 6 a 11 sueldos. Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Tutela laboral',
    titlePlain: 'Juicios de',
    titleAccent: 'tutela laboral',
    titleEnd: 'en Copiapó',
    subhead:
      'No todo en el trabajo se reduce a un sueldo. Tu **integridad, tu honra, tu libertad y tu derecho a no ser discriminado** te acompañan dentro de la empresa. Cuando el empleador los vulnera, el procedimiento de **tutela laboral** los protege.\n\nSi la vulneración fue grave o vino con tu despido, el tribunal puede ordenar una **indemnización adicional de 6 a 11 remuneraciones**, además de todo lo demás.',
    trustChips: [
      'Juzgado de Letras del Trabajo · Copiapó',
      'Indemnización agravada 6 a 11 sueldos',
      'Derechos fundamentales',
    ],
    waMessage:
      'Hola, creo que mi empleador vulneró mis derechos fundamentales en el trabajo. Quiero asesoría sobre una tutela laboral. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la tutela laboral',
    body:
      'La **tutela laboral** es el procedimiento de los **artículos 485 a 495 del Código del Trabajo** que protege los **derechos fundamentales** del trabajador dentro de la relación de trabajo: la vida e integridad física y psíquica, la honra y la vida privada, la libertad de conciencia y de expresión, la **no discriminación** y la **garantía de indemnidad** (no sufrir represalias por reclamar). Cuando estos derechos resultan lesionados, el tribunal ordena su cese y una **indemnización agravada**.',
    sourceLink: {
      label: 'Código del Trabajo · Arts. 485-495 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos tu caso · te respondemos · según tu situación',
    intro:
      'La tutela protege varios derechos distintos. Elige la situación que mejor te describe y te escribimos por WhatsApp con un mensaje listo.',
    cards: [
      {
        icon: ShieldAlert,
        audience: 'despedido',
        title: 'Te despidieron por reclamar',
        body: 'Te echaron después de exigir tus derechos, de denunciar o de declarar como testigo. Eso vulnera la garantía de indemnidad.',
        ctaLabel: 'Fue una represalia',
        waMessage:
          'Hola, me despidieron después de reclamar mis derechos y creo que fue una represalia. Quiero asesoría de tutela laboral.',
        accent: 'urgent',
      },
      {
        icon: Scale,
        audience: 'acosado',
        title: 'Vulneraron tus derechos trabajando',
        body: 'Maltrato a tu integridad psíquica, intromisión en tu vida privada, censura o controles abusivos mientras sigues en el cargo.',
        ctaLabel: 'Quiero proteger mis derechos',
        waMessage:
          'Hola, mi empleador está vulnerando mis derechos fundamentales y aún trabajo ahí. Quiero asesoría de tutela laboral.',
        accent: 'primary',
      },
      {
        icon: UserX,
        audience: 'despedido',
        title: 'Sufriste discriminación',
        body: 'Te trataron distinto por tu género, edad, salud, embarazo, sindicato u origen. La discriminación es una vulneración que la tutela repara.',
        ctaLabel: 'Consultar mi caso',
        waMessage:
          'Hola, sufrí discriminación en mi trabajo y quiero saber si procede una tutela laboral.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · que corren contra ti',
    intro:
      'La tutela laboral tiene un plazo corto y estricto. Estas son las fechas que definen si todavía puedes proteger tus derechos.',
    rows: [
      {
        plazo: '60 días hábiles',
        from: 'Desde la vulneración o el despido',
        whatHappens:
          'Plazo para demandar la tutela ante el Juzgado de Letras del Trabajo. Si la vulneración vino con el despido, corre desde la separación.',
        whatWeDo:
          'Presentamos la demanda de tutela dentro del plazo, con la indemnización agravada.',
      },
      {
        plazo: '30 días hábiles',
        from: 'Para reclamar en la Inspección',
        whatHappens:
          'El reclamo administrativo suspende el plazo de 60 días, con tope total de 90 días hábiles.',
        whatWeDo:
          'Usamos el reclamo como antecedente cuando conviene, sin perder el plazo judicial.',
      },
      {
        plazo: 'Trámite urgente',
        from: 'Durante el juicio de tutela',
        whatHappens:
          'La tutela tiene tramitación preferente y el tribunal puede ordenar la suspensión de los efectos del acto vulnerador.',
        whatWeDo:
          'Pedimos medidas para que la vulneración cese mientras dura el juicio.',
      },
      {
        plazo: '4 a 8 meses',
        from: 'Duración del juicio laboral',
        whatHappens:
          'Desde la demanda hasta la sentencia. La conciliación en la audiencia preparatoria puede cerrar el caso antes.',
        whatWeDo:
          'Negociamos un acuerdo que repare el daño o llevamos el juicio a sentencia.',
      },
      {
        plazo: '60 días hábiles',
        from: 'Si además fue un despido',
        whatHappens:
          'La tutela con despido se acumula a la demanda de despido injustificado: ambas se piden en el mismo escrito.',
        whatWeDo:
          'Sumamos a la tutela las indemnizaciones del despido y los recargos.',
      },
    ],
    compensationTable: {
      h3: 'Lo que puedes recuperar',
      intro:
        'La tutela es el procedimiento laboral con la reparación más alta. Estas cifras son referenciales: dependen de tu sueldo y de lo acreditado en juicio.',
      rows: [
        {
          concept: 'Indemnización adicional por tutela',
          basis: 'Entre 6 y 11 remuneraciones mensuales',
          applies: 'Vulneración de derechos con ocasión del despido',
          reference: 'Art. 489 CT',
        },
        {
          concept: 'Indemnización por años de servicio',
          basis: 'Un mes de remuneración por cada año trabajado',
          applies: 'Tutela con despido',
          reference: 'Tope 11 años · Art. 163 CT',
        },
        {
          concept: 'Recargo del despido',
          basis: 'Recargo legal sobre la indemnización por años de servicio',
          applies: 'Si el despido además es injustificado',
          reference: 'Art. 168 CT',
        },
        {
          concept: 'Reparación del daño',
          basis: 'Indemnización del daño moral y otros perjuicios',
          applies: 'Según lo acreditado en juicio',
          reference: 'Art. 495 CT',
        },
        {
          concept: 'Cese de la vulneración',
          basis: 'Orden judicial de terminar el acto que lesiona tus derechos',
          applies: 'Siempre que la tutela se acoja',
          reference: 'Art. 495 CT',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo trabajamos · tu tutela laboral',
    intro:
      'Cinco pasos, sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué obtienes al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · en 24 horas',
        what: 'Recibimos tu WhatsApp y revisamos si los hechos vulneran un derecho fundamental protegido por la tutela. Sin costo.',
        receive: 'Diagnóstico claro de tu caso.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Días 1-7',
        what: 'Reunimos los indicios de la vulneración: correos, testigos, fechas, secuencia de hechos. La tutela funciona con prueba indiciaria.',
        receive: 'Estrategia probatoria de tu demanda.',
        icon: ScanSearch,
      },
      {
        num: '03',
        when: 'Dentro de los 60 días',
        what: 'Presentamos la demanda de tutela en el Juzgado de Letras del Trabajo de Copiapó, con la indemnización agravada.',
        receive: 'Demanda ingresada y causa con RIT.',
        icon: Gavel,
      },
      {
        num: '04',
        when: 'Mes 2-3',
        what: 'Audiencia preparatoria. Negociamos la conciliación o preparamos el juicio: en la tutela, el empleador debe justificar su conducta.',
        receive: 'Propuesta de acuerdo evaluada contigo.',
        icon: Handshake,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Si no hay acuerdo, vamos a la audiencia de juicio y buscamos la sentencia que declare la vulneración y ordene reparar.',
        receive: 'Sentencia + cobro de lo ordenado.',
        icon: Coins,
      },
    ],
    waMessage:
      'Hola, quiero empezar un juicio de tutela laboral en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu caso',
    intro:
      'Estos antecedentes nos permiten construir los indicios de la vulneración. Si te falta alguno, igual escríbenos.',
    items: [
      'Relato de los hechos, con fechas y la secuencia de lo ocurrido',
      'Carta de despido o aviso de término, si hubo despido',
      'Contrato de trabajo y últimas liquidaciones de sueldo',
      'Correos, mensajes o documentos vinculados a la vulneración',
      'Denuncias, reclamos o testimonios previos, si los hiciste',
      'Datos de testigos que conozcan la situación',
    ],
    fallbackNote:
      'La tutela se prueba con indicios: no necesitas una prueba definitiva. Si reúnes indicios suficientes, es el empleador quien debe justificar su conducta.',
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
        'Hola Alfonso, vengo de la página de tutela laboral. Mi situación es:',
    },
    supportNote:
      'Tu caso se apoya en un equipo de gestión judicial que ordena la secuencia de hechos y los indicios — la base del estándar de prueba que rige la tutela laboral.',
  },

  resolvedCases: {
    h2: 'Resultados reales · en tutela laboral · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Dic 2024',
        type: 'Tutela · garantía de indemnidad · servicios',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Tutela acogida + indemnización agravada',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Tutela · discriminación · comercio',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Conciliación con reparación del daño',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Tutela · integridad psíquica · minería',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Sentencia favorable · cese de la vulneración',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Tutela con despido · represalia sindical',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Tutela acogida + indemnizaciones del despido',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre la tutela laboral',
    intro:
      'Si tu caso no aparece aquí, escríbenos por WhatsApp y te respondemos hoy mismo.',
    items: [
      {
        q: '¿Qué derechos protege la tutela laboral?',
        a: 'La tutela protege los derechos fundamentales del trabajador dentro de la relación laboral: la vida y la integridad física y psíquica, la honra y la vida privada, la inviolabilidad de las comunicaciones, la libertad de conciencia y de expresión, el derecho a no ser discriminado y la garantía de indemnidad, es decir, no sufrir represalias por ejercer tus derechos o reclamar.',
      },
      {
        q: '¿Cuánto plazo tengo para demandar la tutela?',
        a: 'Tienes 60 días hábiles. Si la vulneración ocurrió durante la relación laboral, el plazo corre desde que se produjo; si vino con el despido, desde la separación. El reclamo previo en la Inspección del Trabajo suspende el plazo, con un tope total de 90 días hábiles. Es un plazo de caducidad, así que conviene actuar pronto.',
      },
      {
        q: '¿De cuánto es la indemnización de la tutela?',
        a: 'Cuando la vulneración se produce con ocasión del despido, el tribunal puede ordenar una indemnización adicional de entre 6 y 11 remuneraciones mensuales, que se suma a las indemnizaciones propias del despido y a sus recargos. También puede ordenarse la reparación del daño moral. Es el procedimiento laboral con la reparación más alta.',
      },
      {
        q: 'Me despidieron después de reclamar, ¿es represalia?',
        a: 'Probablemente sí. Despedir a un trabajador por haber exigido sus derechos, denunciado, declarado como testigo o participado en un proceso vulnera la garantía de indemnidad, uno de los derechos que protege la tutela. La cercanía temporal entre tu reclamo y el despido es un indicio fuerte. Reúne las fechas y los antecedentes: con eso evaluamos tu caso.',
      },
      {
        q: '¿Es difícil probar una vulneración de derechos?',
        a: 'La tutela tiene una regla de prueba favorable al trabajador: no debes probar la vulneración de forma definitiva, basta con aportar indicios suficientes de que ocurrió. Si lo logras, se invierte la carga: es el empleador quien debe justificar que su conducta fue razonable y proporcionada. Por eso reunir bien los indicios es la parte clave del caso.',
      },
      {
        q: '¿Puedo pedir tutela aunque no me hayan despedido?',
        a: 'Sí. La tutela protege tus derechos fundamentales mientras la relación laboral está vigente, no solo al despido. Si el empleador vulnera tu integridad, tu vida privada o te discrimina y tú sigues trabajando, puedes demandar igual, y el tribunal puede ordenar que la vulneración cese de inmediato.',
      },
      {
        q: '¿Cuánto cuesta que lleven mi caso?',
        a: 'Trabajamos con cuota fija (un monto cerrado pactado por escrito al inicio) o cuota litis (un porcentaje sobre lo que efectivamente recuperes, sin pagos por adelantado). En la primera evaluación, que es sin compromiso, revisamos los hechos y te decimos si procede la tutela y cuál modalidad te conviene.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Tus derechos no se negocian · hablemos hoy',
    intro:
      'Si tu empleador cruzó la línea, la tutela laboral lo repara. Revisamos tu caso sin compromiso y te decimos si procede y qué puedes recuperar.',
    waMessage:
      'Hola, necesito asesoría por una posible tutela laboral en Copiapó.',
    confidentialityDisclaimer:
      'Tu consulta es reservada. Puedes escribirnos sin compromiso para una primera evaluación.',
    relatedServices: [
      {
        href: '/derecho-laboral/despidos-injustificados',
        title: 'Despido injustificado',
        body: 'Cuando la tutela viene con un despido, ambas demandas se piden en el mismo escrito.',
      },
      {
        href: '/derecho-laboral/acoso-laboral',
        title: 'Acoso laboral',
        body: 'El hostigamiento que daña tu integridad psíquica es una de las vulneraciones más frecuentes.',
      },
      {
        href: '/derecho-laboral/acoso-sexual',
        title: 'Acoso sexual laboral',
        body: 'El acoso sexual vulnera derechos fundamentales y abre la vía de la tutela.',
      },
    ],
  },
};
