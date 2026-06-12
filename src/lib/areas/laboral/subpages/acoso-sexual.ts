import {
  MessageCircle,
  ShieldCheck,
  Scale,
  Gavel,
  Handshake,
  Coins,
  ShieldAlert,
  HeartHandshake,
  FileSignature,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Acoso sexual en el trabajo (Ley Karin).
 *
 * Reemplaza /acoso-sexual/ del WP. sensitivity: 'high' → tono protector,
 * énfasis en reserva y resguardo. Inputs pendientes: [REEMPLAZAR: ...].
 */
export const acosoSexual: LaboralSubpageConfig = {
  slug: 'acoso-sexual',
  url: '/derecho-laboral/acoso-sexual',
  oldUrl: '/acoso-sexual',

  variants: {
    caseType: 'acoso',
    audience: 'acosado',
    criticalDeadline: 'Ley Karin · resguardo inmediato',
    sensitivity: 'high',
  },

  meta: {
    title: 'Acoso Sexual Laboral en Copiapó | Defensa y Justicia',
    description:
      'Acoso sexual en el trabajo: procedimiento Ley Karin, denuncia ante la empresa o la Inspección del Trabajo y demanda judicial. Atención reservada en Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Acoso sexual',
    titlePlain: 'Abogado por',
    titleAccent: 'acoso sexual laboral',
    titleEnd: 'en Copiapó',
    subhead:
      'El acoso sexual en el trabajo es ilegal y no tienes que tolerarlo ni resolverlo sola o solo. Desde la **Ley Karin**, el empleador está obligado a recibir tu denuncia, **protegerte de inmediato** e investigar los hechos en un plazo acotado.\n\nTe acompañamos en todo el proceso —denuncia, investigación y demanda— con la mayor reserva. Puedes escribirnos sin dar tu nombre completo.',
    trustChips: [
      'Procedimiento Ley Karin',
      'Atención 100% reservada',
      'Denuncia y demanda judicial',
    ],
    waMessage:
      'Hola, necesito asesoría reservada por una situación de acoso sexual en el trabajo. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el acoso sexual laboral',
    body:
      'El **acoso sexual laboral** es, según el **Código del Trabajo**, el requerimiento de carácter sexual, **no consentido**, que amenaza o perjudica la situación laboral o las oportunidades de empleo de quien lo sufre. Desde la **Ley Karin** (vigente desde agosto de 2024), todo empleador debe **prevenir, recibir la denuncia y resguardar** a la persona afectada, e investigar los hechos —directamente o a través de la Dirección del Trabajo— en un plazo determinado.',
    sourceLink: {
      label: 'Código del Trabajo · acoso sexual (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos tu caso · te respondemos · con reserva total',
    intro:
      'Cada situación es distinta y todas se atienden con la máxima discreción. Elige la que mejor te describe y te escribimos por WhatsApp con un mensaje listo.',
    cards: [
      {
        icon: ShieldAlert,
        audience: 'acosado',
        title: 'Lo estás viviendo ahora',
        body: 'El acoso está ocurriendo y necesitas protección. La Ley Karin obliga a tu empleador a tomar medidas de resguardo de inmediato.',
        ctaLabel: 'Necesito protección ahora',
        waMessage:
          'Hola, estoy viviendo acoso sexual en mi trabajo y necesito asesoría reservada y protección.',
        accent: 'urgent',
      },
      {
        icon: FileSignature,
        audience: 'acosado',
        title: 'Denunciaste y no hacen nada',
        body: 'Pusiste la denuncia y la empresa no investiga o no te protege. Podemos llevar el caso a la Inspección del Trabajo y a tribunales.',
        ctaLabel: 'Mi denuncia no avanza',
        waMessage:
          'Hola, denuncié acoso sexual en mi trabajo y la empresa no investiga ni me protege. Necesito ayuda.',
        accent: 'primary',
      },
      {
        icon: HeartHandshake,
        audience: 'acosado',
        title: 'Te pasó y no sabes qué hacer',
        body: 'Quieres entender tus opciones sin comprometerte a nada todavía. Te explicamos el camino, en confianza y a tu ritmo.',
        ctaLabel: 'Quiero orientación reservada',
        waMessage:
          'Hola, viví acoso sexual en el trabajo y quiero orientación reservada sobre mis opciones.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · del procedimiento Ley Karin',
    intro:
      'La Ley Karin fijó plazos claros para proteger a la persona afectada y para investigar. Estas son las fechas que ordenan el proceso.',
    rows: [
      {
        plazo: 'Inmediato',
        from: 'Desde que presentas la denuncia',
        whatHappens:
          'El empleador debe adoptar medidas de resguardo inmediatas: separación de espacios, cambio de turno u otras que te protejan.',
        whatWeDo:
          'Exigimos por escrito las medidas de resguardo y verificamos que se cumplan.',
      },
      {
        plazo: '3 días hábiles',
        from: 'Desde la recepción de la denuncia',
        whatHappens:
          'El empleador debe iniciar la investigación interna o remitir los antecedentes a la Dirección del Trabajo.',
        whatWeDo:
          'Controlamos que la denuncia se curse y no quede engavetada.',
      },
      {
        plazo: '30 días hábiles',
        from: 'Para concluir la investigación',
        whatHappens:
          'La investigación —interna o de la Dirección del Trabajo— debe terminar con un informe y medidas dentro de ese plazo.',
        whatWeDo:
          'Aportamos prueba al procedimiento y revisamos que el informe sea serio.',
      },
      {
        plazo: '60 días hábiles',
        from: 'Para la acción judicial',
        whatHappens:
          'Si decides demandar por tutela laboral o autodespedirte, el plazo corre desde la vulneración o el término del contrato.',
        whatWeDo:
          'Presentamos la demanda de tutela dentro del plazo, con la indemnización agravada.',
      },
      {
        plazo: '4 a 8 meses',
        from: 'Duración del juicio laboral',
        whatHappens:
          'Desde la demanda hasta la sentencia. La conciliación en la audiencia preparatoria puede cerrar el caso antes.',
        whatWeDo:
          'Buscamos la reparación y las garantías que necesitas, en juicio o por acuerdo.',
      },
    ],
    compensationTable: {
      h3: 'La reparación que contempla la ley',
      intro:
        'El centro del caso es tu seguridad y que el acoso termine. Pero la ley también contempla una reparación, y te corresponde conocerla.',
      rows: [
        {
          concept: 'Indemnización adicional por tutela',
          basis: 'Entre 6 y 11 remuneraciones mensuales',
          applies: 'Si la vulneración se produce con el despido',
          reference: 'Art. 489 CT',
        },
        {
          concept: 'Indemnizaciones por término del contrato',
          basis: 'Años de servicio y aviso previo, con recargo',
          applies: 'Autodespido o despido por tutela',
          reference: 'Arts. 171 y 168 CT',
        },
        {
          concept: 'Indemnización del daño',
          basis: 'Reparación del daño moral y de otros perjuicios',
          applies: 'Según lo acreditado en juicio',
          reference: 'Demanda de tutela',
        },
        {
          concept: 'Medidas de resguardo y cese',
          basis: 'Orden de terminar el acoso y proteger a la víctima',
          applies: 'Durante y después del procedimiento',
          reference: 'Ley Karin',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo te acompañamos · paso a paso',
    intro:
      'Cinco pasos, a tu ritmo y con reserva. Nunca avanzamos sin tu acuerdo y siempre te explicamos qué viene.',
    steps: [
      {
        num: '01',
        when: 'Hoy · en confianza',
        what: 'Recibimos tu WhatsApp y te escuchamos sin juzgar. Te explicamos tus opciones con claridad, sin presionarte a denunciar.',
        receive: 'Orientación reservada y un plan posible.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Primeros días',
        what: 'Te ayudamos a reunir y resguardar la prueba: mensajes, correos, testigos, registros. Cuidamos cada antecedente.',
        receive: 'Tu prueba ordenada y protegida.',
        icon: ShieldCheck,
      },
      {
        num: '03',
        when: 'La denuncia',
        what: 'Presentamos la denuncia ante la empresa o directamente en la Inspección del Trabajo, y exigimos las medidas de resguardo.',
        receive: 'Denuncia cursada y protección activada.',
        icon: FileSignature,
      },
      {
        num: '04',
        when: 'La investigación',
        what: 'Acompañamos la investigación Ley Karin, aportamos prueba y revisamos que el informe y las medidas sean serios.',
        receive: 'Seguimiento del procedimiento completo.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'La vía judicial',
        what: 'Si corresponde, demandamos por tutela laboral o preparamos el autodespido, buscando reparación y garantías.',
        receive: 'Demanda presentada o acuerdo evaluado.',
        icon: Gavel,
      },
    ],
    waMessage:
      'Hola, quiero asesoría reservada por acoso sexual en el trabajo en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué nos sirve para ayudarte',
    intro:
      'Cualquier antecedente ayuda, pero no necesitas tenerlo todo para escribirnos. Lo primero es conversar.',
    items: [
      'Relato de lo ocurrido, con fechas y lugares aproximados',
      'Mensajes, correos, audios o capturas de pantalla',
      'Nombres de testigos o de personas que sepan de la situación',
      'Denuncia interna o reclamo, si ya los hiciste',
      'Tu contrato de trabajo y liquidaciones de sueldo',
      'Licencias médicas o atenciones de salud relacionadas, si las hay',
    ],
    fallbackNote:
      'Si no tienes pruebas guardadas, no te preocupes: tu testimonio es una prueba y existen otras formas de acreditar los hechos. Escríbenos igual.',
  },

  lawyer: {
    h2: 'Quién te · acompaña',
    lead: {
      name: 'Alfonso Araya Campusano',
      role: 'Abogado · Derecho laboral',
      image: '/equipo/alfonso-araya.webp',
      bio: 'Abogado laboralista con práctica constante en el Juzgado de Letras del Trabajo de Copiapó. Lleva despidos injustificados, nulidad del despido, tutela laboral y cobro de finiquitos mal liquidados. Su foco está en demostrar cuándo la causal del empleador no se sostiene, para llevar el recargo al máximo que permite la ley a favor del trabajador.',
      emblematic: 'Su trabajo parte por desarmar la causal que invocó el empleador y por fijar la prueba —correos, testigos, registros de asistencia— que decide el juicio. Cuando la causal no se acredita, el recargo sube a favor del trabajador.',
      waDirect:
        'Hola Alfonso, vengo de la página de acoso sexual laboral y necesito asesoría reservada. Mi situación es:',
    },
    supportNote:
      'Tu caso se trabaja con un equipo reducido y bajo estricta reserva. Cada antecedente se resguarda con cuidado y nada se hace sin tu consentimiento.',
  },

  resolvedCases: {
    h2: 'Resultados reales · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Los datos están modificados para proteger por completo la identidad de cada persona. Resultados reales.',
    cases: [
      {
        date: 'Dic 2024',
        type: 'Acoso sexual · denuncia Ley Karin · comercio',
        venue: 'Inspección del Trabajo · Copiapó',
        outcome: 'Cese del acoso + medidas de resguardo',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Acoso sexual · tutela laboral · servicios',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Tutela acogida + indemnización agravada',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Acoso sexual · autodespido · minería',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Autodespido acogido con indemnizaciones',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Acoso sexual · investigación interna · educación',
        venue: 'Procedimiento interno · empresa',
        outcome: 'Sanción al agresor + traslado protegido',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el acoso sexual laboral',
    intro:
      'Si tu situación no aparece aquí, escríbenos por WhatsApp. Te respondemos con reserva y sin compromiso.',
    items: [
      {
        q: '¿Qué se considera acoso sexual en el trabajo?',
        a: 'Es cualquier requerimiento de carácter sexual —insinuaciones, comentarios, contacto físico, envío de contenido, presiones— que no consientes y que afecta tu situación laboral o tu bienestar. No necesita ser reiterado ni provenir de un jefe: puede ser un compañero, un cliente o cualquier persona del entorno de trabajo. Tu incomodidad es legítima y la ley te ampara.',
      },
      {
        q: '¿La empresa se va a enterar de que fui yo?',
        a: 'El procedimiento Ley Karin contempla la reserva de identidad y la protección de quien denuncia. Si presentas la denuncia directamente en la Inspección del Trabajo, el resguardo es aún mayor. Nosotros te explicamos en cada paso quién accede a qué información y elegimos contigo la vía que mejor proteja tu identidad.',
      },
      {
        q: '¿Qué es la Ley Karin y cómo me protege?',
        a: 'La Ley Karin, vigente desde agosto de 2024, obliga a todas las empresas a tener un protocolo de prevención del acoso, a recibir las denuncias, a adoptar medidas de resguardo inmediatas para la persona afectada y a investigar los hechos en un plazo acotado, ya sea internamente o a través de la Dirección del Trabajo. Si la empresa no cumple, incurre en infracción.',
      },
      {
        q: '¿Puedo denunciar si el acoso fue una sola vez?',
        a: 'Sí. El acoso sexual no exige que la conducta se repita: un solo hecho de carácter sexual no consentido ya constituye acoso y es denunciable. No esperes a que vuelva a ocurrir ni dudes de que "fue suficientemente grave": si te afectó, tienes derecho a denunciar y a ser protegida o protegido.',
      },
      {
        q: '¿Puedo demandar además de denunciar?',
        a: 'Sí. La denuncia administrativa y la acción judicial son compatibles. Si el acoso vulneró tus derechos fundamentales, puedes demandar por tutela laboral, con una indemnización adicional de 6 a 11 remuneraciones. Si la situación se volvió insostenible, también puedes autodespedirte. Evaluamos contigo qué vía protege mejor tus derechos.',
      },
      {
        q: '¿Tengo que seguir yendo a trabajar mientras se investiga?',
        a: 'Para eso existen las medidas de resguardo: la empresa debe adoptarlas de inmediato al recibir la denuncia, y pueden incluir separarte del agresor, cambiar turnos o funciones, o autorizar permisos. Si necesitas licencia médica por el impacto en tu salud, también es válido. Te ayudamos a exigir que esas medidas se cumplan de verdad.',
      },
    ],
  },

  ctaFinal: {
    h2: 'No estás sola ni solo · hablemos hoy',
    intro:
      'Te escuchamos sin juzgar y te explicamos tus opciones con claridad. Tú decides cada paso; nosotros te acompañamos.',
    waMessage:
      'Hola, necesito asesoría reservada por acoso sexual en el trabajo en Copiapó.',
    confidentialityDisclaimer:
      'Atención 100% reservada. Puedes escribirnos sin dar tu nombre completo.',
    relatedServices: [
      {
        href: '/derecho-laboral/acoso-laboral',
        title: 'Acoso laboral',
        body: 'Hostigamiento o maltrato en el trabajo. Mismo procedimiento Ley Karin de denuncia e investigación.',
      },
      {
        href: '/derecho-laboral/juicios-de-tutela-laboral',
        title: 'Tutela laboral',
        body: 'La vía judicial para proteger tus derechos fundamentales, con indemnización agravada.',
      },
      {
        href: '/derecho-laboral/autodespidos',
        title: 'Autodespido',
        body: 'Si la situación se volvió insostenible, puedes poner término con derecho a indemnización.',
      },
    ],
  },
};
