import {
  MessageCircle,
  ScanSearch,
  Gavel,
  Handshake,
  Coins,
  AlertTriangle,
  FileWarning,
  UserX,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Despido injustificado (Art. 168 CT).
 *
 * Reemplaza /despidos-injustificados/ del WP. Inputs pendientes del cliente
 * marcados con [REEMPLAZAR: ...].
 */
export const despidosInjustificados: LaboralSubpageConfig = {
  slug: 'despidos-injustificados',
  url: '/derecho-laboral/despidos-injustificados',
  oldUrl: '/despidos-injustificados',

  variants: {
    caseType: 'despido',
    audience: 'despedido',
    criticalDeadline: 'Plazo: 60 días hábiles para demandar',
    sensitivity: 'standard',
  },

  meta: {
    title:
      'Despido Injustificado en Copiapó | Defensa y Justicia',
    description:
      '¿Te despidieron sin causa o carta de aviso? Tienes 60 días hábiles para demandar con recargo de hasta 100%. Juzgado del Trabajo de Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Despido injustificado',
    titlePlain: 'Abogado por',
    titleAccent: 'despido injustificado',
    titleEnd: 'en Copiapó',
    subhead:
      'Si te despidieron sin una causa real, sin carta de aviso o invocando una falta que no cometiste, ese despido es **injustificado, indebido o improcedente**. El Juzgado de Letras del Trabajo puede ordenar el pago de tu indemnización **con un recargo de entre 30% y 100%**.\n\nTienes solo **60 días hábiles** desde el despido para demandar. Revisamos tu caso sin compromiso y te decimos qué te corresponde.',
    trustChips: [
      'Juzgado de Letras del Trabajo · Copiapó',
      'Recargo de 30% a 100%',
      'Primera evaluación sin compromiso',
    ],
    waMessage:
      'Hola, me despidieron y creo que fue injustificado. Quiero demandar. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es un despido injustificado',
    body:
      'Un **despido injustificado** ocurre cuando el empleador termina el contrato sin una causa legal real, sin la carta de aviso del **artículo 162 del Código del Trabajo**, o invocando una causal que después **no logra acreditar** ante el tribunal. El **artículo 168** permite al trabajador demandar dentro de **60 días hábiles**: si el juez declara el despido injustificado, indebido o improcedente, ordena pagar la indemnización por años de servicio con un **recargo de entre 30% y 100%**.',
    sourceLink: {
      label: 'Código del Trabajo · Art. 168 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos tu caso · te respondemos · según tu situación',
    intro:
      'Cada despido injustificado se trabaja distinto. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo.',
    cards: [
      {
        icon: AlertTriangle,
        audience: 'despedido',
        title: 'Te despidieron sin causa real',
        body: 'Te echaron sin un motivo legal verdadero. Tienes 60 días hábiles para demandar y recuperar tu indemnización con recargo.',
        ctaLabel: 'Demandar mi despido',
        waMessage:
          'Hola, me despidieron sin una causa real y quiero demandar el despido injustificado. Mi situación es:',
        accent: 'urgent',
      },
      {
        icon: FileWarning,
        audience: 'despedido',
        title: 'Te imputan una falta grave',
        body: 'Te despidieron por el artículo 160 acusándote de una conducta que no cometiste. Si la empresa no la acredita, el recargo llega hasta 100%.',
        ctaLabel: 'Defender mi nombre',
        waMessage:
          'Hola, me despidieron por una falta grave que no cometí (artículo 160) y quiero demandar.',
        accent: 'primary',
      },
      {
        icon: UserX,
        audience: 'despedido',
        title: 'Te despidieron de palabra',
        body: 'No te entregaron carta de despido ni finiquito; simplemente te dijeron que no fueras más. Eso también es un despido y se demanda.',
        ctaLabel: 'Consultar mi caso',
        waMessage:
          'Hola, me despidieron de palabra, sin carta ni finiquito, y quiero saber qué hacer.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · que corren contra ti',
    intro:
      'El despido injustificado tiene un plazo corto y estricto. Estas son las fechas que definen si todavía puedes reclamar y cuánto.',
    rows: [
      {
        plazo: '60 días hábiles',
        from: 'Desde la fecha del despido',
        whatHappens:
          'Plazo para demandar ante el Juzgado de Letras del Trabajo. Pasado ese plazo, la acción caduca.',
        whatWeDo:
          'Presentamos la demanda dentro del plazo y pedimos el recargo que corresponda.',
      },
      {
        plazo: '30 días hábiles',
        from: 'Para reclamar en la Inspección',
        whatHappens:
          'El reclamo administrativo suspende el plazo de 60 días, con un tope total de 90 días hábiles.',
        whatWeDo:
          'Usamos el reclamo como antecedente cuando conviene, sin perder el plazo judicial.',
      },
      {
        plazo: '6 días hábiles',
        from: 'Para entregar la carta de despido',
        whatHappens:
          'El empleador debe comunicar el despido por carta dentro de plazo. No hacerlo es un indicio fuerte de despido injustificado.',
        whatWeDo:
          'Verificamos si la carta existió, llegó a tiempo y expresa una causal válida.',
      },
      {
        plazo: '4 a 8 meses',
        from: 'Duración del juicio laboral',
        whatHappens:
          'Desde la demanda hasta la sentencia. La conciliación en la audiencia preparatoria resuelve buena parte de los casos.',
        whatWeDo:
          'Negociamos un acuerdo que sume el recargo o llevamos el juicio a sentencia.',
      },
      {
        plazo: '2 años',
        from: 'Para cobrar otras prestaciones',
        whatHappens:
          'Horas extra, feriados y otras prestaciones impagas prescriben en 2 años desde que se hicieron exigibles.',
        whatWeDo:
          'Sumamos a la demanda todo lo adeudado que aún esté dentro de plazo.',
      },
    ],
    compensationTable: {
      h3: 'Lo que puedes recuperar',
      intro:
        'El recargo depende de la causal que el empleador invocó. Estas cifras son referenciales: dependen de tu sueldo y antigüedad.',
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
          applies: 'Despido sin aviso de 30 días',
          reference: 'Art. 162 CT',
        },
        {
          concept: 'Recargo 30% – 50%',
          basis: 'Sobre la indemnización por años de servicio',
          applies: 'Causal del Art. 161 o sin causal invocada',
          reference: 'Art. 168 CT',
        },
        {
          concept: 'Recargo 80% – 100%',
          basis: 'Sobre la indemnización por años de servicio',
          applies: 'Causal del Art. 160 no acreditada',
          reference: 'Art. 168 CT',
        },
        {
          concept: 'Feriado y prestaciones impagas',
          basis: 'Feriado proporcional, horas extra y otras prestaciones',
          applies: 'Siempre que correspondan',
          reference: 'Arts. 73 y 510 CT',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo trabajamos · tu demanda',
    intro:
      'Cinco pasos, sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué obtienes al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · en 24 horas',
        what: 'Recibimos tu WhatsApp, revisamos tu carta de despido y tu finiquito, y te decimos si el despido es impugnable. Sin costo.',
        receive: 'Diagnóstico claro de tu caso.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Días 1-5',
        what: 'Reunimos la prueba: liquidaciones, testigos, correos, registros de asistencia. Definimos por qué el despido es injustificado.',
        receive: 'Estrategia probatoria de tu demanda.',
        icon: ScanSearch,
      },
      {
        num: '03',
        when: 'Dentro de los 60 días',
        what: 'Presentamos la demanda en el Juzgado de Letras del Trabajo de Copiapó, con la indemnización y el recargo que corresponda.',
        receive: 'Demanda ingresada y causa con RIT.',
        icon: Gavel,
      },
      {
        num: '04',
        when: 'Mes 2-3',
        what: 'Audiencia preparatoria. Negociamos la conciliación: muchos despidos se cierran aquí con un buen acuerdo.',
        receive: 'Propuesta de acuerdo evaluada contigo.',
        icon: Handshake,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Si no hay acuerdo, vamos a la audiencia de juicio y buscamos la sentencia que declare el despido injustificado.',
        receive: 'Sentencia + cobro de lo ordenado.',
        icon: Coins,
      },
    ],
    waMessage:
      'Hola, quiero empezar mi demanda por despido injustificado en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu caso',
    intro:
      'Estos antecedentes nos permiten armar tu demanda. Si te falta alguno, igual escríbenos: varios los podemos pedir nosotros.',
    items: [
      'Carta de despido o aviso de término de contrato',
      'Finiquito, firmado o sin firmar',
      'Contrato de trabajo y anexos',
      'Últimas 3 liquidaciones de sueldo',
      'Certificado de cotizaciones de tu AFP',
      'Datos de testigos, correos o mensajes relacionados con el despido',
    ],
    fallbackNote:
      'Si te despidieron de palabra y no tienes documentos, igual escríbenos: la relación laboral se puede acreditar con testigos y otros medios de prueba.',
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
        'Hola Alfonso, vengo de la página de despido injustificado. Mi situación es:',
    },
    supportNote:
      'Tu caso se apoya en un equipo de gestión judicial que reúne testigos, correos y registros de asistencia — la prueba que decide si la causal del empleador se cae.',
  },

  resolvedCases: {
    h2: 'Resultados reales · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Dic 2024',
        type: 'Despido injustificado · falta de probidad no probada',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Despido injustificado + recargo 100%',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Despido sin carta de aviso · comercio',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Conciliación con recargo 50% e indemnizaciones',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Despido verbal · servicios',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Relación laboral acreditada · pago íntegro',
        placeholder: true,
      },
      {
        date: 'Abr 2024',
        type: 'Despido injustificado · minería',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Sentencia favorable + recargo 80%',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el despido injustificado',
    intro:
      'Si tu caso no aparece aquí, escríbenos por WhatsApp y te respondemos hoy mismo.',
    items: [
      {
        q: '¿Cuánto plazo tengo para demandar un despido injustificado?',
        a: 'Tienes 60 días hábiles desde la fecha del despido para demandar ante el Juzgado de Letras del Trabajo. Es un plazo de caducidad: si lo dejas pasar, pierdes la acción y no hay vuelta atrás. Si reclamas antes en la Inspección del Trabajo, el plazo se suspende, con un tope total de 90 días hábiles. Por eso conviene asesorarse en los primeros días.',
      },
      {
        q: '¿De cuánto es el recargo si gano el juicio?',
        a: 'Depende de la causal que el empleador invocó. Si fue la del artículo 161 (necesidades de la empresa), el recargo es 30%. Si no invocó causal o invocó una del artículo 159, es 50%. Si invocó una causal del artículo 160 (faltas graves) y no la acreditó, el recargo es 80%, y puede llegar al 100% cuando la imputación carecía de todo fundamento.',
      },
      {
        q: '¿Qué pasa si no me entregaron carta de despido?',
        a: 'El despido sin carta de aviso es, por sí solo, un indicio fuerte de despido injustificado. El empleador está obligado a comunicar el término por escrito, indicando la causal y los hechos. Si no lo hizo, igual puedes demandar: la falta de carta juega a tu favor y suele facilitar que el tribunal declare el despido injustificado.',
      },
      {
        q: 'Me acusan de una falta grave que no cometí, ¿qué hago?',
        a: 'No firmes nada que reconozca la falta y guarda toda la prueba a tu favor: correos, mensajes, testigos, registros. Cuando el empleador invoca el artículo 160, es él quien debe acreditar la falta ante el tribunal. Si no lo logra, el despido se declara injustificado con recargo de 80% a 100%. Te ayudamos a defender tu nombre y a demostrar que la imputación no tiene sustento.',
      },
      {
        q: '¿Y si ya firmé el finiquito?',
        a: 'Depende de cómo lo firmaste. Si firmaste con una reserva de derechos, todavía puedes reclamar lo que no quedó cubierto. Si lo firmaste sin reserva, el margen es más estrecho, pero igual revisamos si el finiquito tiene vicios o si hay prestaciones que no se incluyeron. Tráenoslo tal como está: la revisión es sin compromiso.',
      },
      {
        q: '¿Cuánto cuesta que lleven mi caso?',
        a: 'Trabajamos con cuota fija (un monto cerrado pactado por escrito al inicio) o cuota litis (un porcentaje sobre lo que efectivamente recuperes, sin pagos por adelantado). En la primera evaluación, que es sin compromiso, revisamos tu caso y te decimos cuál modalidad te conviene.',
      },
      {
        q: '¿Cuánto demora un juicio por despido injustificado?',
        a: 'En promedio entre 4 y 8 meses desde la demanda hasta la sentencia. Pero muchos casos terminan antes: la conciliación ocurre en la audiencia preparatoria, alrededor de dos a tres meses después de presentada la demanda, y resuelve buena parte de los juicios laborales con un acuerdo.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Tienes 60 días · no los dejes pasar',
    intro:
      'El plazo para demandar es corto y estricto. Revisamos tu caso sin compromiso y te decimos qué indemnización y qué recargo te corresponden.',
    waMessage:
      'Hola, necesito asesoría por un despido injustificado en Copiapó.',
    confidentialityDisclaimer:
      'Tu consulta es reservada. Puedes escribirnos sin compromiso para una primera evaluación.',
    relatedServices: [
      {
        href: '/derecho-laboral/nulidad-del-despido',
        title: 'Nulidad del despido',
        body: 'Si te despidieron sin las cotizaciones al día, tu sueldo sigue corriendo.',
      },
      {
        href: '/derecho-laboral/despidos-por-necesidades-de-la-empresa',
        title: 'Necesidades de la empresa',
        body: 'Si invocaron esta causal sin que la empresa esté en crisis, se declara injustificada.',
      },
      {
        href: '/derecho-laboral/juicios-de-tutela-laboral',
        title: 'Tutela laboral',
        body: 'Si el despido encubre una represalia o discriminación, suma una indemnización agravada.',
      },
    ],
  },
};
