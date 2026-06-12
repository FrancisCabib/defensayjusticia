import {
  MessageCircle,
  ScanSearch,
  Scale,
  Handshake,
  Gavel,
  Coins,
  ShieldAlert,
  UserX,
  Calculator,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Nulidad del despido (Ley Bustos).
 *
 * Reemplaza /nulidad-del-despido/ del WP (que afirmaba erróneamente "6 meses
 * desde el despido" como plazo para demandar — el plazo real es 60 días
 * hábiles, Art. 168 CT). Inputs pendientes del cliente: [REEMPLAZAR: ...].
 */
export const nulidadDelDespido: LaboralSubpageConfig = {
  slug: 'nulidad-del-despido',
  url: '/derecho-laboral/nulidad-del-despido',
  oldUrl: '/nulidad-del-despido',

  variants: {
    caseType: 'despido',
    audience: 'despedido',
    criticalDeadline: 'Plazo: 60 días hábiles para demandar',
    sensitivity: 'standard',
  },

  meta: {
    title: 'Nulidad del Despido Ley Bustos en Copiapó | D&J',
    description:
      'Te despidieron sin las cotizaciones al día: tu sueldo sigue corriendo. Demandamos la nulidad del despido en el Juzgado del Trabajo de Copiapó. Respuesta en 24 h.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Nulidad del despido',
    titlePlain: 'Abogado de',
    titleAccent: 'nulidad del despido',
    titleEnd: 'en Copiapó',
    subhead:
      'Si te despidieron y el empleador no tenía tus cotizaciones de AFP, salud y seguro de cesantía pagadas, ese despido **no produce efecto**: tu remuneración se sigue devengando mes a mes hasta que pague todo lo adeudado. Es la Ley Bustos, y suele significar varios sueldos adicionales.\n\nRevisamos tu finiquito y tu cartola previsional, y te decimos en 24 horas cuánto te corresponde realmente.',
    trustChips: [
      'Juzgado de Letras del Trabajo · Copiapó',
      'Honorarios cerrados o cuota litis',
      'Revisión previsional sin compromiso',
    ],
    waMessage:
      'Hola, me despidieron y creo que no tenía las cotizaciones al día. Quiero saber si me corresponde la nulidad del despido. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la nulidad del despido',
    body:
      'La **nulidad del despido** —conocida como **Ley Bustos**— es la sanción del **artículo 162 del Código del Trabajo** cuando el empleador despide a un trabajador sin tener pagadas sus **cotizaciones previsionales**. El despido no pone término real al contrato: el empleador debe **seguir pagando la remuneración** desde la separación hasta que acredite el pago íntegro de lo adeudado y lo comunique por carta certificada (la "convalidación").',
    sourceLink: {
      label: 'Código del Trabajo · Art. 162 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos tu caso · te respondemos · según tu situación',
    intro:
      'La nulidad del despido se trabaja distinto según en qué punto estás. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo.',
    cards: [
      {
        icon: ShieldAlert,
        audience: 'despedido',
        title: 'Te despidieron hace poco',
        body: 'Te entregaron el finiquito y sospechas que no estaban tus cotizaciones al día. Los 60 días hábiles para demandar ya empezaron a correr.',
        ctaLabel: 'Revisar mi caso ahora',
        waMessage:
          'Hola, me despidieron hace poco y creo que el empleador no tenía mis cotizaciones al día. Quiero demandar la nulidad del despido.',
        accent: 'urgent',
      },
      {
        icon: Calculator,
        audience: 'activo',
        title: 'No sabes si te deben cotizaciones',
        body: 'Tienes dudas sobre tu cartola de AFP o tu finiquito. Revisamos tus documentos y te decimos si procede la nulidad antes de demandar.',
        ctaLabel: 'Quiero que revisen mis papeles',
        waMessage:
          'Hola, me despidieron y no sé si me deben cotizaciones. Quiero que revisen mi finiquito y mi cartola previsional.',
        accent: 'primary',
      },
      {
        icon: UserX,
        audience: 'despedido',
        title: 'Te despidieron por otra causal',
        body: 'Crees que el despido además fue injustificado. La nulidad y el despido injustificado se demandan juntos, en el mismo escrito.',
        ctaLabel: 'Consultar mi despido',
        waMessage:
          'Hola, me despidieron y creo que fue injustificado y además sin cotizaciones al día. Quiero asesoría.',
        detailLink: {
          label: 'Ver Despido injustificado',
          href: '/derecho-laboral/despidos-injustificados',
        },
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · que corren contra ti',
    intro:
      'En la nulidad del despido el tiempo juega a tu favor —tu sueldo se acumula— pero el plazo para demandar es estricto. Estas son las fechas que definen el caso.',
    rows: [
      {
        plazo: '60 días hábiles',
        from: 'Desde la fecha del despido',
        whatHappens:
          'Plazo para demandar ante el Juzgado de Letras del Trabajo. La nulidad se pide en el mismo escrito que el despido.',
        whatWeDo:
          'Presentamos la demanda dentro del plazo y solicitamos la nulidad junto con las indemnizaciones.',
      },
      {
        plazo: 'Mes a mes',
        from: 'Remuneración que se sigue devengando',
        whatHappens:
          'Mientras el empleador no pague las cotizaciones y te avise por carta certificada, tu remuneración se sigue acumulando.',
        whatWeDo:
          'Calculamos lo acumulado mes a mes y lo cobramos completo en el juicio.',
      },
      {
        plazo: '6 meses',
        from: 'Desde el término de los servicios',
        whatHappens:
          'La jurisprudencia de la Corte Suprema ha fijado en torno a 6 meses el tope de las remuneraciones cobrables por nulidad.',
        whatWeDo:
          'Demandamos sin demora para asegurar el período máximo a tu favor.',
      },
      {
        plazo: '30 días hábiles',
        from: 'Para reclamar en la Inspección',
        whatHappens:
          'El reclamo administrativo en la Inspección del Trabajo suspende el plazo de 60 días, con tope total de 90 días hábiles.',
        whatWeDo:
          'Usamos el reclamo como estrategia cuando conviene, sin perder el plazo judicial.',
      },
      {
        plazo: '4 a 8 meses',
        from: 'Duración del juicio laboral',
        whatHappens:
          'Desde la demanda hasta la sentencia. La conciliación en la audiencia preparatoria resuelve buena parte de los casos.',
        whatWeDo:
          'Buscamos un acuerdo que pague la nulidad completa o llevamos el juicio a sentencia.',
      },
    ],
    compensationTable: {
      h3: 'Lo que puedes recuperar con la nulidad',
      intro:
        'No es solo la indemnización del despido. Cuando hay cotizaciones impagas, lo recuperable se multiplica. Estas cifras son referenciales: dependen de tu sueldo y antigüedad.',
      rows: [
        {
          concept: 'Remuneraciones por nulidad',
          basis:
            'Tu sueldo completo por cada mes desde el despido hasta que se paguen las cotizaciones',
          applies: 'Cotizaciones impagas al momento del despido',
          reference: 'Ley Bustos · Art. 162 CT',
        },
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
          concept: 'Cotizaciones adeudadas',
          basis: 'AFP, salud y seguro de cesantía no enterados',
          applies: 'Todo el período impago',
          reference: 'Pago a tu nombre',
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
    h2: 'Cómo trabajamos · tu nulidad del despido',
    intro:
      'Cinco pasos, sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué obtienes al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · en 24 horas',
        what: 'Recibimos tu WhatsApp, revisamos tu finiquito y tu cartola previsional, y te decimos si procede la nulidad. Sin costo.',
        receive: 'Diagnóstico claro de tu caso.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Días 1-5',
        what: 'Pedimos tu certificado de cotizaciones a la AFP e Isapre/Fonasa y reconstruimos exactamente qué te deben.',
        receive: 'Cálculo del monto que puedes reclamar.',
        icon: ScanSearch,
      },
      {
        num: '03',
        when: 'Dentro de los 60 días',
        what: 'Presentamos la demanda en el Juzgado de Letras del Trabajo de Copiapó, con la nulidad y las indemnizaciones.',
        receive: 'Demanda ingresada y causa con RIT.',
        icon: Gavel,
      },
      {
        num: '04',
        when: 'Mes 2-3',
        what: 'Audiencia preparatoria. Negociamos la conciliación: muchas nulidades se cierran aquí con un buen acuerdo.',
        receive: 'Propuesta de acuerdo evaluada contigo.',
        icon: Handshake,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Si no hay acuerdo, vamos a la audiencia de juicio. Buscamos la sentencia que pague la nulidad completa.',
        receive: 'Sentencia + cobro de lo ordenado.',
        icon: Coins,
      },
    ],
    waMessage:
      'Hola, quiero empezar mi caso de nulidad del despido en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu caso',
    intro:
      'Estos antecedentes nos permiten calcular cuánto te deben. Si te falta alguno, igual escríbenos: varios los podemos pedir nosotros.',
    items: [
      'Carta de despido o aviso de término de contrato',
      'Finiquito, firmado o sin firmar',
      'Contrato de trabajo y anexos, si los tienes',
      'Últimas 3 liquidaciones de sueldo',
      'Certificado o cartola de cotizaciones de tu AFP',
      'Certificado de cotizaciones de salud (Fonasa o Isapre)',
    ],
    fallbackNote:
      'La cartola de cotizaciones es la prueba clave: se obtiene gratis en tu AFP o en ChileAtiende. Si no la tienes, te orientamos para conseguirla.',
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
        'Hola Alfonso, vengo de la página de nulidad del despido. Mi situación es:',
    },
    supportNote:
      'Tu caso se apoya en un equipo de gestión judicial que reconstruye la deuda previsional con las cartolas de AFP e Isapre — la prueba documental que decide la nulidad.',
  },

  resolvedCases: {
    h2: 'Resultados reales · en nulidad del despido · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Dic 2024',
        type: 'Nulidad del despido · comercio',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: '6 meses de remuneraciones + cotizaciones pagadas',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Nulidad + despido injustificado · minería',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Conciliación con recargo y nulidad completa',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Nulidad del despido · trabajadora de casa particular',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Sentencia favorable · pago íntegro',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Cobro de cotizaciones · construcción',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Cotizaciones de 14 meses enteradas en la AFP',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre la nulidad del despido',
    intro:
      'Si tu caso no aparece aquí, escríbenos por WhatsApp y te respondemos hoy mismo.',
    items: [
      {
        q: '¿Cuánto plazo tengo para demandar la nulidad del despido?',
        a: 'Tienes 60 días hábiles desde la fecha del despido para demandar ante el Juzgado de Letras del Trabajo. Es importante aclararlo: el plazo no es de 6 meses, como a veces se cree. Los 6 meses son otra cosa —el tope que la jurisprudencia ha fijado para las remuneraciones que se cobran por nulidad—. Si reclamas antes en la Inspección del Trabajo, el plazo se suspende, con un tope total de 90 días hábiles.',
      },
      {
        q: '¿Qué pasa si el empleador no pagó mis cotizaciones?',
        a: 'Si al momento del despido tus cotizaciones de AFP, salud o seguro de cesantía no estaban pagadas, el despido no produce el efecto de terminar tu contrato. Tu remuneración se sigue devengando mes a mes hasta que el empleador pague íntegramente lo adeudado y te lo comunique por carta certificada. En la práctica, suele significar varios sueldos adicionales.',
      },
      {
        q: '¿Hasta cuándo me siguen pagando el sueldo?',
        a: 'Hasta la "convalidación" del despido: el momento en que el empleador acredita el pago total de las cotizaciones adeudadas y te envía la carta certificada que lo informa. La Corte Suprema ha fijado en su jurisprudencia un tope cercano a los 6 meses de remuneraciones por este concepto. Por eso conviene demandar pronto: el período se cuenta a tu favor.',
      },
      {
        q: '¿Y si ya firmé el finiquito?',
        a: 'Firmar el finiquito no siempre cierra la puerta. Si el finiquito no menciona las cotizaciones impagas, o si firmaste con una reserva de derechos, o si el documento tiene vicios, todavía puedes reclamar. Tráenos el finiquito tal como está: lo revisamos sin compromiso y te decimos qué acciones siguen disponibles.',
      },
      {
        q: '¿Cuánto cuesta que lleven mi caso?',
        a: 'Trabajamos con dos modalidades, y elegimos contigo la que te convenga: cuota fija (un monto cerrado pactado por escrito al inicio) o cuota litis (un porcentaje sobre lo que efectivamente recuperes, sin pagos por adelantado). La primera evaluación, donde revisamos tu finiquito y tu cartola, es siempre sin compromiso.',
      },
      {
        q: '¿Tengo que ir al tribunal personalmente?',
        a: 'A las audiencias sí debes asistir, porque es habitual que el juez quiera oír tu declaración, pero te preparamos para cada una y te acompañamos. El resto del trámite —escritos, notificaciones, gestiones— lo hacemos nosotros. Las reuniones previas pueden ser por videollamada o presenciales en Mackenna #254, Copiapó.',
      },
      {
        q: '¿Sirve haber reclamado antes en la Inspección del Trabajo?',
        a: 'Sirve, y mucho: el reclamo en la Inspección suspende el plazo de 60 días y deja constancia de los hechos. Pero la Inspección no ordena el pago de la nulidad ni de las indemnizaciones: eso solo lo hace el Juzgado de Letras del Trabajo. Lo ideal es usar el reclamo como antecedente y demandar dentro de plazo.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Tu sueldo sigue corriendo · hablemos hoy',
    intro:
      'Mientras antes demandes, más meses de remuneración se acumulan a tu favor. Revisamos tu finiquito y tu cartola previsional sin compromiso.',
    waMessage:
      'Hola, necesito asesoría por una posible nulidad del despido en Copiapó.',
    confidentialityDisclaimer:
      'Tu consulta es reservada. Puedes escribirnos sin compromiso para una primera evaluación.',
    relatedServices: [
      {
        href: '/derecho-laboral/despidos-injustificados',
        title: 'Despido injustificado',
        body: 'Si además el despido no tenía causa real, se demanda junto con la nulidad y suma recargos.',
      },
      {
        href: '/derecho-laboral/despidos-por-necesidades-de-la-empresa',
        title: 'Necesidades de la empresa',
        body: 'Si te despidieron por esta causal, revisamos si fue bien aplicada y bien pagada.',
      },
      {
        href: '/derecho-laboral/autodespidos',
        title: 'Autodespido',
        body: 'Si el empleador no paga cotizaciones y aún trabajas ahí, el autodespido puede ser tu vía.',
      },
    ],
  },
};
