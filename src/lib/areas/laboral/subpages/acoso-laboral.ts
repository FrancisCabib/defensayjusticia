import {
  MessageCircle,
  ShieldCheck,
  Scale,
  Gavel,
  Coins,
  ShieldAlert,
  HeartHandshake,
  FileSignature,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Acoso laboral y Ley Karin (mobbing).
 *
 * Reemplaza /acoso-laboral/ del WP. sensitivity: 'high' → tono protector.
 * Dato clave: la Ley Karin eliminó el requisito de "reiteración".
 * Inputs pendientes del cliente: [REEMPLAZAR: ...].
 */
export const acosoLaboral: LaboralSubpageConfig = {
  slug: 'acoso-laboral',
  url: '/derecho-laboral/acoso-laboral',
  oldUrl: '/acoso-laboral',

  variants: {
    caseType: 'acoso',
    audience: 'acosado',
    criticalDeadline: 'Ley Karin · resguardo inmediato',
    sensitivity: 'high',
  },

  meta: {
    title: 'Acoso Laboral y Ley Karin en Copiapó | Defensa y Justicia',
    description:
      'Acoso laboral o mobbing: con la Ley Karin basta un solo hecho de hostigamiento. Denuncia, investigación y demanda. Atención reservada en Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Acoso laboral',
    titlePlain: 'Abogado por',
    titleAccent: 'acoso laboral',
    titleEnd: 'y Ley Karin',
    subhead:
      'El hostigamiento, el maltrato y la humillación en el trabajo no son "parte del rubro": son **acoso laboral**, y la **Ley Karin** los volvió denunciables aunque ocurran **una sola vez**. Tu empleador está obligado a recibir tu denuncia, protegerte e investigar.\n\nTe acompañamos a denunciar y, si corresponde, a demandar —con la mayor reserva—. Puedes escribirnos sin dar tu nombre completo.',
    trustChips: [
      'Procedimiento Ley Karin',
      'Atención 100% reservada',
      'Basta un solo hecho',
    ],
    waMessage:
      'Hola, necesito asesoría reservada por una situación de acoso laboral. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el acoso laboral',
    body:
      'El **acoso laboral** es toda conducta de **agresión u hostigamiento** —ejercida por el empleador o por uno o más compañeros— que provoca **menoscabo, maltrato o humillación**, o que amenaza la situación laboral de la persona afectada. Desde la **Ley Karin** (vigente desde agosto de 2024), ya **no se exige que la conducta sea reiterada**: un solo hecho de hostigamiento basta para denunciar, y el empleador debe investigarlo y resguardar a la víctima.',
    sourceLink: {
      label: 'Código del Trabajo · acoso laboral (BCN)',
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
        title: 'El hostigamiento es constante',
        body: 'Vives maltrato, descalificaciones o aislamiento en el trabajo. La Ley Karin obliga a tu empleador a protegerte de inmediato.',
        ctaLabel: 'Necesito ayuda ahora',
        waMessage:
          'Hola, estoy viviendo acoso laboral constante en mi trabajo y necesito asesoría reservada.',
        accent: 'urgent',
      },
      {
        icon: FileSignature,
        audience: 'acosado',
        title: 'Denunciaste y no pasó nada',
        body: 'Hiciste la denuncia interna y la empresa no investigó o no te protegió. Podemos llevarlo a la Inspección del Trabajo y a tribunales.',
        ctaLabel: 'Mi denuncia no avanza',
        waMessage:
          'Hola, denuncié acoso laboral y la empresa no investiga ni me protege. Necesito ayuda.',
        accent: 'primary',
      },
      {
        icon: HeartHandshake,
        audience: 'acosado',
        title: 'No sabes si es acoso laboral',
        body: 'No estás seguro de si lo que vives "cuenta" como acoso. Te escuchamos y te decimos con claridad si la ley te ampara.',
        ctaLabel: 'Quiero orientación reservada',
        waMessage:
          'Hola, vivo una situación difícil en mi trabajo y no sé si es acoso laboral. Quiero orientación reservada.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · del procedimiento Ley Karin',
    intro:
      'La Ley Karin fijó plazos claros para proteger a la persona afectada y para investigar el hostigamiento. Estas son las fechas que ordenan el proceso.',
    rows: [
      {
        plazo: 'Inmediato',
        from: 'Desde que presentas la denuncia',
        whatHappens:
          'El empleador debe adoptar medidas de resguardo inmediatas para protegerte mientras dura la investigación.',
        whatWeDo:
          'Exigimos por escrito las medidas de resguardo y verificamos que se cumplan.',
      },
      {
        plazo: '3 días hábiles',
        from: 'Desde la recepción de la denuncia',
        whatHappens:
          'El empleador debe iniciar la investigación interna o remitir los antecedentes a la Dirección del Trabajo.',
        whatWeDo:
          'Controlamos que la denuncia se curse y no quede sin tramitar.',
      },
      {
        plazo: '30 días hábiles',
        from: 'Para concluir la investigación',
        whatHappens:
          'La investigación debe terminar con un informe y medidas dentro de ese plazo, interna o por la Dirección del Trabajo.',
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
        'El centro del caso es que el acoso termine y que recuperes un entorno sano. Pero la ley también contempla una reparación, y te corresponde conocerla.',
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
          basis: 'Orden de terminar el hostigamiento y proteger a la víctima',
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
        what: 'Recibimos tu WhatsApp y te escuchamos sin juzgar. Te decimos con claridad si lo que vives constituye acoso laboral.',
        receive: 'Orientación reservada y un plan posible.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Primeros días',
        what: 'Te ayudamos a reunir y resguardar la prueba: correos, mensajes, testigos, registros de cambios de funciones o turnos.',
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
      'Hola, quiero asesoría reservada por acoso laboral en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué nos sirve para ayudarte',
    intro:
      'Cualquier antecedente ayuda, pero no necesitas tenerlo todo para escribirnos. Lo primero es conversar.',
    items: [
      'Relato de lo ocurrido, con fechas y situaciones concretas',
      'Correos, mensajes, audios o capturas de pantalla',
      'Nombres de testigos o de compañeros que sepan de la situación',
      'Denuncia interna o reclamo, si ya los hiciste',
      'Tu contrato de trabajo y liquidaciones de sueldo',
      'Licencias médicas o atenciones de salud relacionadas, si las hay',
    ],
    fallbackNote:
      'El acoso laboral muchas veces no deja "papeles": tu testimonio y el de tus compañeros también son prueba. Escríbenos aunque no tengas documentos.',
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
        'Hola Alfonso, vengo de la página de acoso laboral y necesito asesoría reservada. Mi situación es:',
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
        type: 'Acoso laboral · tutela laboral · minería',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Tutela acogida + indemnización agravada',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Acoso laboral · denuncia Ley Karin · salud',
        venue: 'Inspección del Trabajo · Copiapó',
        outcome: 'Cese del hostigamiento + medidas de resguardo',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Acoso laboral · autodespido · comercio',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Autodespido acogido con indemnizaciones',
        placeholder: true,
      },
      {
        date: 'Abr 2024',
        type: 'Acoso laboral · investigación interna · servicios',
        venue: 'Procedimiento interno · empresa',
        outcome: 'Sanción a la jefatura + traslado protegido',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el acoso laboral',
    intro:
      'Si tu situación no aparece aquí, escríbenos por WhatsApp. Te respondemos con reserva y sin compromiso.',
    items: [
      {
        q: '¿Qué cuenta como acoso laboral?',
        a: 'Cuenta como acoso laboral toda conducta de agresión u hostigamiento que te provoque menoscabo, maltrato o humillación, o que amenace tu situación en el trabajo: descalificaciones constantes, aislamiento, sobrecarga injusta, quitarte funciones para humillarte, gritos o malos tratos. Puede venir de una jefatura o de compañeros. Si te afecta y no lo consientes, la ley te ampara.',
      },
      {
        q: '¿Es verdad que ya no necesita ser reiterado?',
        a: 'Sí. Antes de la Ley Karin se exigía que el hostigamiento fuera una conducta repetida en el tiempo. Desde su entrada en vigencia, en agosto de 2024, basta con un solo hecho de agresión u hostigamiento para que constituya acoso laboral y sea denunciable. No tienes que "aguantar hasta que se repita".',
      },
      {
        q: '¿La empresa se va a enterar de que denuncié yo?',
        a: 'El procedimiento Ley Karin contempla la reserva de identidad y la protección de quien denuncia. Si presentas la denuncia directamente en la Inspección del Trabajo, el resguardo es mayor. Te explicamos en cada paso quién accede a la información y elegimos contigo la vía que mejor proteja tu identidad y tu puesto.',
      },
      {
        q: '¿Qué obligaciones tiene mi empleador con la Ley Karin?',
        a: 'Debe tener un protocolo de prevención del acoso, recibir tu denuncia, adoptar medidas de resguardo inmediatas, e investigar los hechos —internamente o a través de la Dirección del Trabajo— en un plazo acotado, terminando con un informe y medidas. Si la empresa no investiga o no te protege, incurre en una infracción que también podemos hacer valer.',
      },
      {
        q: '¿Puedo demandar por acoso laboral?',
        a: 'Sí. Si el acoso vulneró tus derechos fundamentales —tu integridad psíquica, tu honra, tu dignidad—, puedes demandar por tutela laboral, con una indemnización adicional de 6 a 11 remuneraciones. Si la situación se volvió insostenible, también puedes autodespedirte conservando tus indemnizaciones. Evaluamos contigo qué vía te conviene.',
      },
      {
        q: '¿Me pueden despedir por haber denunciado?',
        a: 'No legalmente. Despedir o tomar represalias contra quien denuncia de buena fe vulnera la garantía de indemnidad, uno de los derechos que protege la tutela laboral. Si te despiden tras denunciar, ese despido es especialmente grave y abre una demanda de tutela con indemnización agravada. Documenta todo y avísanos de inmediato.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Mereces un trabajo sano · hablemos hoy',
    intro:
      'Te escuchamos sin juzgar y te decimos con claridad si la ley te ampara. Tú decides cada paso; nosotros te acompañamos.',
    waMessage:
      'Hola, necesito asesoría reservada por acoso laboral en Copiapó.',
    confidentialityDisclaimer:
      'Atención 100% reservada. Puedes escribirnos sin dar tu nombre completo.',
    relatedServices: [
      {
        href: '/derecho-laboral/acoso-sexual',
        title: 'Acoso sexual laboral',
        body: 'Requerimientos de carácter sexual no consentidos. Mismo procedimiento Ley Karin.',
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
