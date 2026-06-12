import {
  MessageCircle,
  ScanSearch,
  Scale,
  Handshake,
  Gavel,
  Coins,
  Building2,
  FileWarning,
  Calculator,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Despido por necesidades de la empresa (Art. 161 CT).
 *
 * Reemplaza /despidos-por-necesidades-de-la-empresa/ del WP. Inputs
 * pendientes del cliente marcados con [REEMPLAZAR: ...].
 */
export const despidosPorNecesidadesDeLaEmpresa: LaboralSubpageConfig = {
  slug: 'despidos-por-necesidades-de-la-empresa',
  url: '/derecho-laboral/despidos-por-necesidades-de-la-empresa',
  oldUrl: '/despidos-por-necesidades-de-la-empresa',

  variants: {
    caseType: 'despido',
    audience: 'despedido',
    criticalDeadline: 'Plazo: 60 días hábiles para demandar',
    sensitivity: 'standard',
  },

  meta: {
    title: 'Despido por Necesidades en Copiapó | Defensa y Justicia',
    description:
      '¿Te despidieron por "necesidades de la empresa"? Revisamos si la causal es real y si te pagaron el recargo del 30%. Juzgado del Trabajo Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Necesidades de la empresa',
    titlePlain: 'Despido por',
    titleAccent: 'necesidades de la empresa',
    titleEnd: 'en Copiapó',
    subhead:
      'El artículo 161 del Código del Trabajo permite despedir por **necesidades de la empresa**, pero exige aviso con 30 días de anticipación —o el pago del mes sustitutivo— e **indemnización por años de servicio**. Cuando la causal se invoca para encubrir un despido sin fundamento, el tribunal puede declararla injustificada y agregar un **recargo del 30%**.\n\nRevisamos tu carta de despido y tu finiquito sin compromiso, y te decimos si la causal está bien aplicada y bien pagada.',
    trustChips: [
      'Juzgado de Letras del Trabajo · Copiapó',
      'Recargo del 30% si es injustificada',
      'Revisión de finiquito sin compromiso',
    ],
    waMessage:
      'Hola, me despidieron por necesidades de la empresa y quiero saber si la causal y el pago son correctos. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el despido por necesidades de la empresa',
    body:
      'El **despido por necesidades de la empresa** es la causal del **artículo 161 del Código del Trabajo**: el empleador termina el contrato por motivos económicos o de funcionamiento —baja de productividad, cambios en el mercado, reestructuración—. Exige **aviso por escrito con 30 días de anticipación** (o el pago de un mes sustitutivo) e **indemnización por años de servicio**. No es una causal de culpa del trabajador y siempre da derecho a indemnización.',
    sourceLink: {
      label: 'Código del Trabajo · Art. 161 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos tu caso · te respondemos · según tu situación',
    intro:
      'Este despido se revisa distinto según en qué punto estás. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo.',
    cards: [
      {
        icon: Building2,
        audience: 'despedido',
        title: 'Te despidieron por esta causal',
        body: 'Recibiste la carta invocando necesidades de la empresa. Tienes 60 días hábiles para demandar si la causa no es real o el pago quedó corto.',
        ctaLabel: 'Revisar mi despido ahora',
        waMessage:
          'Hola, me despidieron por necesidades de la empresa y quiero demandar. Mi situación es:',
        accent: 'urgent',
      },
      {
        icon: FileWarning,
        audience: 'despedido',
        title: 'Crees que la causa es falsa',
        body: 'La empresa no estaba en crisis, contrataron a alguien en tu lugar o fue una represalia. La causal mal usada se declara injustificada.',
        ctaLabel: 'Quiero impugnar la causal',
        waMessage:
          'Hola, me despidieron por necesidades de la empresa pero creo que la causa no es real. Quiero asesoría.',
        accent: 'primary',
      },
      {
        icon: Calculator,
        audience: 'activo',
        title: 'Te ofrecieron un finiquito',
        body: 'Antes de firmar, revisamos el cálculo: aviso previo, años de servicio, feriado y topes. Detectamos lo que falta.',
        ctaLabel: 'Revisar antes de firmar',
        waMessage:
          'Hola, me ofrecieron un finiquito por necesidades de la empresa y quiero que lo revisen antes de firmar.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · que corren contra ti',
    intro:
      'El despido por necesidades de la empresa tiene reglas estrictas de aviso y pago. Estas son las fechas que definen si el despido fue bien hecho.',
    rows: [
      {
        plazo: '60 días hábiles',
        from: 'Desde la fecha del despido',
        whatHappens:
          'Plazo para demandar ante el Juzgado de Letras del Trabajo si la causal es injustificada o el pago fue incompleto.',
        whatWeDo:
          'Presentamos la demanda dentro del plazo y pedimos el recargo del 30%.',
      },
      {
        plazo: '30 días',
        from: 'Aviso previo al despido',
        whatHappens:
          'El empleador debe avisar por escrito con 30 días de anticipación o, en su defecto, pagar un mes de remuneración sustitutivo.',
        whatWeDo:
          'Verificamos que el aviso o el mes sustitutivo se hayan pagado correctamente.',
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
        plazo: 'Al término',
        from: 'Pago del finiquito',
        whatHappens:
          'El finiquito debe pagarse y ofrecerse a la firma; las cotizaciones deben estar al día o se activa la nulidad del despido.',
        whatWeDo:
          'Revisamos el finiquito y la situación previsional antes de que firmes.',
      },
      {
        plazo: '4 a 8 meses',
        from: 'Duración del juicio laboral',
        whatHappens:
          'Desde la demanda hasta la sentencia. La conciliación en la audiencia preparatoria resuelve buena parte de los casos.',
        whatWeDo:
          'Negociamos un acuerdo que sume el recargo o llevamos el juicio a sentencia.',
      },
    ],
    compensationTable: {
      h3: 'Lo que puedes recuperar',
      intro:
        'Este despido siempre da derecho a indemnización; cuando la causal es injustificada, suma recargo. Estas cifras son referenciales: dependen de tu sueldo y antigüedad.',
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
          applies: 'Si no se avisó con 30 días',
          reference: 'Art. 161 CT',
        },
        {
          concept: 'Recargo del 30%',
          basis: '30% adicional sobre la indemnización por años de servicio',
          applies: 'Si el tribunal declara la causal injustificada',
          reference: 'Art. 168 CT',
        },
        {
          concept: 'Feriado y proporcionales',
          basis: 'Vacaciones no tomadas y feriado proporcional',
          applies: 'Siempre que correspondan',
          reference: 'Art. 73 CT',
        },
        {
          concept: 'Remuneraciones por nulidad',
          basis: 'Tu sueldo hasta que se paguen las cotizaciones',
          applies: 'Si había cotizaciones impagas al despido',
          reference: 'Ley Bustos · Art. 162 CT',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo trabajamos · tu caso',
    intro:
      'Cinco pasos, sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué obtienes al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · en 24 horas',
        what: 'Recibimos tu WhatsApp, revisamos tu carta de despido y tu finiquito, y te decimos si la causal y el pago son correctos. Sin costo.',
        receive: 'Diagnóstico claro de tu caso.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Días 1-5',
        what: 'Reunimos prueba de que la causal no era real: contrataciones posteriores, estados financieros, organigrama, testigos.',
        receive: 'Estrategia probatoria de tu demanda.',
        icon: ScanSearch,
      },
      {
        num: '03',
        when: 'Dentro de los 60 días',
        what: 'Presentamos la demanda en el Juzgado de Letras del Trabajo de Copiapó pidiendo el recargo del 30% y lo adeudado.',
        receive: 'Demanda ingresada y causa con RIT.',
        icon: Gavel,
      },
      {
        num: '04',
        when: 'Mes 2-3',
        what: 'Audiencia preparatoria. Negociamos la conciliación: muchos casos se cierran aquí con un buen acuerdo.',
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
      'Hola, quiero empezar mi caso de despido por necesidades de la empresa en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu caso',
    intro:
      'Estos antecedentes nos permiten saber si la causal fue bien aplicada. Si te falta alguno, igual escríbenos: varios los podemos pedir nosotros.',
    items: [
      'Carta de despido o aviso de término de contrato',
      'Finiquito, firmado o sin firmar',
      'Contrato de trabajo y anexos',
      'Últimas 3 liquidaciones de sueldo',
      'Certificado de cotizaciones de tu AFP',
      'Cualquier indicio de que la empresa siguió contratando o no estaba en crisis',
    ],
    fallbackNote:
      'No necesitas tener todo para escribirnos. Con la carta de despido y el finiquito ya podemos darte un primer diagnóstico.',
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
        'Hola Alfonso, vengo de la página de despido por necesidades de la empresa. Mi situación es:',
    },
    supportNote:
      'Tu caso se apoya en un equipo de gestión judicial que reúne la prueba económica y testimonial necesaria para desmontar la causal cuando no es real.',
  },

  resolvedCases: {
    h2: 'Resultados reales · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Nov 2024',
        type: 'Necesidades de la empresa · minería',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Despido declarado injustificado + recargo 30%',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Necesidades de la empresa · comercio',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Conciliación con pago íntegro y recargo',
        placeholder: true,
      },
      {
        date: 'May 2024',
        type: 'Aviso previo mal pagado · servicios',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Pago del mes sustitutivo + diferencias',
        placeholder: true,
      },
      {
        date: 'Feb 2024',
        type: 'Necesidades de la empresa + nulidad · transporte',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Recargo 30% + remuneraciones por nulidad',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre este despido',
    intro:
      'Si tu caso no aparece aquí, escríbenos por WhatsApp y te respondemos hoy mismo.',
    items: [
      {
        q: '¿Puedo demandar si me despidieron por necesidades de la empresa?',
        a: 'Sí, si crees que la causal no es real. Tienes 60 días hábiles desde el despido para demandar ante el Juzgado de Letras del Trabajo. Si el tribunal declara que la causal fue injustificada —porque la empresa no estaba en crisis, porque te reemplazaron o porque fue una represalia—, ordena pagar la indemnización por años de servicio con un recargo del 30%.',
      },
      {
        q: '¿Qué indemnización me corresponde con esta causal?',
        a: 'Siempre tienes derecho a la indemnización por años de servicio: un mes de remuneración por cada año trabajado, con tope de 11 años y de 90 UF de remuneración mensual. Si no te avisaron con 30 días de anticipación, además te corresponde un mes sustitutivo del aviso previo. Y si la causal se declara injustificada, se suma el recargo del 30%.',
      },
      {
        q: '¿Tienen que avisarme con 30 días de anticipación?',
        a: 'El empleador debe avisar el despido por escrito con 30 días de anticipación. Si no lo hace, igual puede despedirte, pero debe pagarte un mes de remuneración como indemnización sustitutiva del aviso previo. Una copia del aviso debe enviarse a la Inspección del Trabajo. Si esto no se cumplió, lo reclamamos.',
      },
      {
        q: '¿Qué pasa si la empresa contrató a alguien en mi lugar?',
        a: 'Es uno de los indicios más fuertes de que la causal era falsa. Si la empresa invocó "necesidades" pero poco después contrató a otra persona para tu mismo cargo, el despido difícilmente se sostiene. Reunimos esa prueba —avisos de empleo, organigramas, testigos— para demostrar que no había una necesidad real.',
      },
      {
        q: '¿Conviene firmar el finiquito que me ofrecen?',
        a: 'No antes de revisarlo. El finiquito por necesidades de la empresa debe incluir bien calculados el aviso previo, los años de servicio, el feriado proporcional y los topes legales. Si firmas sin reserva, puedes perder la opción de reclamar diferencias. Tráenoslo: lo revisamos sin compromiso y te decimos si conviene firmar, firmar con reserva o demandar.',
      },
      {
        q: '¿Cuánto cuesta que lleven mi caso?',
        a: 'Trabajamos con cuota fija (un monto cerrado pactado por escrito al inicio) o cuota litis (un porcentaje sobre lo que recuperes, sin pagos por adelantado). En la primera evaluación, que es sin compromiso, revisamos tu carta de despido y tu finiquito y te decimos cuál modalidad te conviene.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Revisemos tu despido · antes de que pase el plazo',
    intro:
      'Tienes 60 días hábiles para demandar. Revisamos tu carta de despido y tu finiquito sin compromiso y te decimos si la causal se sostiene.',
    waMessage:
      'Hola, necesito asesoría por un despido por necesidades de la empresa en Copiapó.',
    confidentialityDisclaimer:
      'Tu consulta es reservada. Puedes escribirnos sin compromiso para una primera evaluación.',
    relatedServices: [
      {
        href: '/derecho-laboral/despidos-injustificados',
        title: 'Despido injustificado',
        body: 'Cuando la causal invocada no es real o no se acredita, el despido se declara injustificado.',
      },
      {
        href: '/derecho-laboral/nulidad-del-despido',
        title: 'Nulidad del despido',
        body: 'Si te despidieron sin las cotizaciones al día, tu sueldo sigue corriendo.',
      },
      {
        href: '/derecho-laboral/juicios-de-tutela-laboral',
        title: 'Tutela laboral',
        body: 'Si el despido encubre una represalia o discriminación, procede la tutela con indemnización agravada.',
      },
    ],
  },
};
