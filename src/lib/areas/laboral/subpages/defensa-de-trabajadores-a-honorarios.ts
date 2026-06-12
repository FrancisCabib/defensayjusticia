import {
  MessageCircle,
  ScanSearch,
  Scale,
  Handshake,
  Gavel,
  Coins,
  Users,
  Building2,
  Briefcase,
} from 'lucide-react';
import type { LaboralSubpageConfig } from './types';

/**
 * Subpágina laboral · Defensa de trabajadores a honorarios.
 *
 * Reemplaza /defensa-de-trabajadores-a-honorarios/ del WP. Eje: principio de
 * primacía de la realidad (Arts. 7-8 CT). Inputs pendientes: [REEMPLAZAR: ...].
 */
export const defensaDeTrabajadoresAHonorarios: LaboralSubpageConfig = {
  slug: 'defensa-de-trabajadores-a-honorarios',
  url: '/derecho-laboral/defensa-de-trabajadores-a-honorarios',
  oldUrl: '/defensa-de-trabajadores-a-honorarios',

  variants: {
    caseType: 'honorarios',
    audience: 'honorario',
    criticalDeadline: 'Prescripción: 2 años para reclamar',
    sensitivity: 'standard',
  },

  meta: {
    title: 'Trabajadores a Honorarios en Copiapó | Defensa y Justicia',
    description:
      '¿Emites boletas pero trabajas como dependiente? Por primacía de la realidad te corresponden cotizaciones, feriado e indemnizaciones. Copiapó.',
  },

  hero: {
    eyebrow: 'Derecho Laboral · Trabajadores a honorarios',
    titlePlain: 'Trabajadores',
    titleAccent: 'a honorarios',
    titleEnd: 'en Copiapó',
    subhead:
      'Si emites boletas de honorarios pero en los hechos cumples horario, recibes órdenes y tienes un puesto asignado, **la ley dice que eres un trabajador dependiente**. Es el principio de **primacía de la realidad**: lo que importa es cómo trabajas, no cómo te llama el contrato.\n\nDemandamos el reconocimiento de tu relación laboral y el pago de todo lo que no te dieron: cotizaciones, feriado, gratificación e indemnizaciones.',
    trustChips: [
      'Primacía de la realidad',
      'Juzgado de Letras del Trabajo · Copiapó',
      'Sector privado y público',
    ],
    waMessage:
      'Hola, trabajo a honorarios pero creo que en realidad soy dependiente. Quiero saber qué derechos me corresponden. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es un trabajador a honorarios encubierto',
    body:
      'Un **trabajador a honorarios encubierto** es quien presta servicios emitiendo boletas, pero en los hechos lo hace bajo **subordinación y dependencia**: con horario, instrucciones, supervisión y un lugar de trabajo asignado. Por el **principio de primacía de la realidad** (artículos 7 y 8 del Código del Trabajo), existe un **contrato de trabajo** aunque las partes lo hayan llamado "honorarios", con derecho a cotizaciones, feriado e indemnizaciones.',
    sourceLink: {
      label: 'Código del Trabajo · Arts. 7 y 8 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=207436',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos tu caso · te respondemos · según tu situación',
    intro:
      'El reclamo se trabaja distinto según si aún trabajas o si ya terminó el vínculo. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo.',
    cards: [
      {
        icon: Briefcase,
        audience: 'honorario',
        title: 'Te terminaron el contrato a honorarios',
        body: 'Dejaron de renovarte o te avisaron que no sigues. Si eras dependiente, te corresponden indemnizaciones; el plazo para reclamar ya corre.',
        ctaLabel: 'Reclamar lo que me deben',
        waMessage:
          'Hola, me terminaron el contrato a honorarios y creo que en realidad era dependiente. Quiero reclamar mis derechos.',
        accent: 'urgent',
      },
      {
        icon: Users,
        audience: 'honorario',
        title: 'Trabajas a honorarios como dependiente',
        body: 'Cumples horario, recibes órdenes y tienes un puesto fijo, pero te hacen emitir boletas. Puedes exigir que se reconozca tu relación laboral.',
        ctaLabel: 'Quiero que reconozcan mi contrato',
        waMessage:
          'Hola, trabajo a honorarios pero cumplo horario y recibo órdenes como un dependiente. Quiero asesoría.',
        accent: 'primary',
      },
      {
        icon: Building2,
        audience: 'honorario',
        title: 'Eres funcionario público a honorarios',
        body: 'Trabajas a honorarios en un municipio, servicio o repartición. La jurisprudencia ha reconocido derechos laborales en muchos de estos casos.',
        ctaLabel: 'Consultar mi caso en el Estado',
        waMessage:
          'Hola, trabajo a honorarios en una repartición pública y quiero saber qué derechos laborales me corresponden.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos · que corren contra ti',
    intro:
      'Aunque trabajes a honorarios, los plazos para reclamar son los del derecho laboral. Estas son las fechas que definen hasta cuándo puedes exigir lo que te deben.',
    rows: [
      {
        plazo: '2 años',
        from: 'Desde que cada derecho se hizo exigible',
        whatHappens:
          'Las prestaciones laborales —cotizaciones, feriado, gratificación, diferencias— prescriben en 2 años desde que se debieron pagar.',
        whatWeDo:
          'Reclamamos todo lo que aún esté dentro de plazo y lo cuantificamos con precisión.',
      },
      {
        plazo: '6 meses',
        from: 'Desde el término de los servicios',
        whatHappens:
          'Ciertas acciones derivadas del término del vínculo prescriben en un plazo más corto: 6 meses desde que dejaste de prestar servicios.',
        whatWeDo:
          'Demandamos sin demora para no perder las acciones de plazo más breve.',
      },
      {
        plazo: '60 días hábiles',
        from: 'Si hubo un despido encubierto',
        whatHappens:
          'Si el término del vínculo equivale a un despido, el plazo para demandar el despido es de 60 días hábiles.',
        whatWeDo:
          'Evaluamos si conviene encuadrar el caso como despido y demandar dentro del plazo.',
      },
      {
        plazo: '4 a 8 meses',
        from: 'Duración del juicio laboral',
        whatHappens:
          'Desde la demanda hasta la sentencia. La conciliación en la audiencia preparatoria resuelve buena parte de los casos.',
        whatWeDo:
          'Negociamos un acuerdo que reconozca tu relación laboral o llevamos el juicio.',
      },
      {
        plazo: 'Mientras trabajas',
        from: 'Para exigir el reconocimiento',
        whatHappens:
          'No necesitas esperar a que termine el vínculo: puedes pedir el reconocimiento de la relación laboral estando vigente.',
        whatWeDo:
          'Evaluamos el momento más conveniente para reclamar según tu situación.',
      },
    ],
    compensationTable: {
      h3: 'Lo que puedes recuperar',
      intro:
        'Cuando se reconoce que eras dependiente, se recupera todo lo que un contrato a honorarios no te dio. Estas cifras son referenciales: dependen de tus ingresos y antigüedad.',
      rows: [
        {
          concept: 'Cotizaciones previsionales',
          basis: 'AFP, salud y seguro de cesantía de todo el período',
          applies: 'Toda relación reconocida como laboral',
          reference: 'Arts. 58 y 162 CT',
        },
        {
          concept: 'Feriado anual y proporcional',
          basis: 'Vacaciones que nunca se pagaron ni se tomaron',
          applies: 'Todo el tiempo trabajado',
          reference: 'Art. 67 y ss. CT',
        },
        {
          concept: 'Gratificación legal',
          basis: 'Participación en utilidades que no se pagó',
          applies: 'Si la empresa obtuvo utilidades',
          reference: 'Art. 47 CT',
        },
        {
          concept: 'Indemnizaciones por término',
          basis: 'Años de servicio y aviso previo, con recargo',
          applies: 'Si el vínculo terminó como un despido',
          reference: 'Arts. 162, 163 y 168 CT',
        },
        {
          concept: 'Diferencias de remuneración',
          basis: 'Sueldo mínimo, horas extra y otras diferencias',
          applies: 'Según lo que falte respecto de un contrato laboral',
          reference: 'Art. 510 CT',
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
        what: 'Recibimos tu WhatsApp y revisamos cómo trabajas realmente: horario, órdenes, supervisión. Te decimos si hay relación laboral. Sin costo.',
        receive: 'Diagnóstico claro de tu vínculo.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Días 1-7',
        what: 'Reunimos la prueba de la subordinación: correos, instrucciones, registros de asistencia, credenciales, testigos.',
        receive: 'Estrategia probatoria de tu demanda.',
        icon: ScanSearch,
      },
      {
        num: '03',
        when: 'Dentro de plazo',
        what: 'Presentamos la demanda en el Juzgado de Letras del Trabajo de Copiapó pidiendo el reconocimiento de la relación laboral.',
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
        what: 'Si no hay acuerdo, vamos a la audiencia de juicio y buscamos la sentencia que reconozca tus derechos laborales.',
        receive: 'Sentencia + cobro de lo ordenado.',
        icon: Coins,
      },
    ],
    waMessage:
      'Hola, quiero empezar mi caso como trabajador a honorarios en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu caso',
    intro:
      'Estos antecedentes nos permiten demostrar que eras un trabajador dependiente. Si te falta alguno, igual escríbenos.',
    items: [
      'Contrato de prestación de servicios a honorarios y sus renovaciones',
      'Boletas de honorarios emitidas',
      'Correos o mensajes con instrucciones de trabajo',
      'Registros de asistencia, turnos o marcaciones de horario',
      'Credencial, correo institucional o constancia de tu puesto',
      'Datos de jefaturas, compañeros u otros testigos',
    ],
    fallbackNote:
      'La prueba de la subordinación suele estar en el día a día: correos, horarios, credenciales. Si no tienes mucho guardado, te orientamos para reunirlo.',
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
        'Hola Alfonso, vengo de la página de trabajadores a honorarios. Mi situación es:',
    },
    supportNote:
      'Tu caso se apoya en un equipo de gestión judicial que reconstruye la prueba de la subordinación —horarios, correos, instrucciones— que demuestra la relación laboral.',
  },

  resolvedCases: {
    h2: 'Resultados reales · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Nov 2024',
        type: 'Honorarios encubiertos · repartición pública',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Relación laboral reconocida · pago de 4 años',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Honorarios encubiertos · empresa privada',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Conciliación con cotizaciones e indemnizaciones',
        placeholder: true,
      },
      {
        date: 'May 2024',
        type: 'Término de honorarios como despido · servicios',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Indemnizaciones por años de servicio + recargo',
        placeholder: true,
      },
      {
        date: 'Feb 2024',
        type: 'Honorarios · cobro de cotizaciones · educación',
        venue: 'Juzgado de Letras del Trabajo Copiapó',
        outcome: 'Cotizaciones enteradas en la AFP del trabajador',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el trabajo a honorarios',
    intro:
      'Si tu caso no aparece aquí, escríbenos por WhatsApp y te respondemos hoy mismo.',
    items: [
      {
        q: '¿Cómo sé si en realidad soy un trabajador dependiente?',
        a: 'Las señales clave son la subordinación y la dependencia: cumples un horario, recibes órdenes e instrucciones, tienes un puesto o lugar de trabajo asignado, te supervisan y estás integrado a la organización. Si esas condiciones se dan, por la primacía de la realidad existe un contrato de trabajo, sin importar que hayas emitido boletas de honorarios.',
      },
      {
        q: '¿Qué es la primacía de la realidad?',
        a: 'Es un principio del derecho laboral según el cual, ante una diferencia entre lo que dice un documento y lo que ocurre en los hechos, prima la realidad. Si trabajas como dependiente, da igual que el contrato diga "honorarios": la ley te considera trabajador y te reconoce todos los derechos laborales.',
      },
      {
        q: '¿Qué puedo reclamar si gano el juicio?',
        a: 'Cuando se reconoce la relación laboral, puedes recuperar las cotizaciones de AFP, salud y seguro de cesantía de todo el período, el feriado anual y proporcional no pagado, la gratificación legal, las diferencias de remuneración y, si el vínculo terminó como un despido, las indemnizaciones por años de servicio y aviso previo con recargo.',
      },
      {
        q: '¿Puedo reclamar si todavía estoy trabajando a honorarios?',
        a: 'Sí. No necesitas esperar a que termine el vínculo para pedir el reconocimiento de tu relación laboral. Ahora bien, conviene evaluar el momento con cuidado, porque cada situación tiene riesgos y oportunidades distintas. En la primera reunión te orientamos sobre cuándo conviene reclamar en tu caso concreto.',
      },
      {
        q: '¿Y si trabajo a honorarios para el Estado o una municipalidad?',
        a: 'Es una situación frecuente y la jurisprudencia ha avanzado mucho: la Corte Suprema ha reconocido en numerosos casos que los trabajadores a honorarios del sector público se rigen por el Código del Trabajo cuando sus labores no son realmente puntuales ni transitorias. Cada repartición y cada caso tiene matices: lo revisamos contigo.',
      },
      {
        q: '¿Cuánto plazo tengo para reclamar?',
        a: 'Como regla general, las prestaciones laborales prescriben en 2 años desde que cada una se hizo exigible. Algunas acciones vinculadas al término del vínculo tienen plazos más cortos —6 meses desde que dejaste de prestar servicios—. Por eso conviene asesorarse pronto: mientras antes reclames, más completo es lo que se puede recuperar.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Una boleta no borra · tus derechos',
    intro:
      'Si trabajas como dependiente, la ley te reconoce como trabajador. Revisamos tu caso sin compromiso y te decimos qué puedes recuperar.',
    waMessage:
      'Hola, necesito asesoría como trabajador a honorarios en Copiapó.',
    confidentialityDisclaimer:
      'Tu consulta es reservada. Puedes escribirnos sin compromiso para una primera evaluación.',
    relatedServices: [
      {
        href: '/derecho-laboral/nulidad-del-despido',
        title: 'Nulidad del despido',
        body: 'Si se reconoce tu relación laboral, las cotizaciones impagas activan la nulidad del despido.',
      },
      {
        href: '/derecho-laboral/despidos-injustificados',
        title: 'Despido injustificado',
        body: 'Si el término de tu contrato a honorarios equivale a un despido sin causa.',
      },
      {
        href: '/derecho-laboral/juicios-de-tutela-laboral',
        title: 'Tutela laboral',
        body: 'Si además hubo discriminación o represalia, la tutela protege tus derechos fundamentales.',
      },
    ],
  },
};
