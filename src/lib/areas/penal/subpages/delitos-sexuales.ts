import {
  HeartHandshake,
  Scale,
  Users,
  MessageCircle,
  FileSearch,
  Microscope,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Delitos sexuales.
 *
 * Reemplaza /delitos-sexuales/ del WP. sensitivity: 'high' → tono sobrio, sin
 * urgencia alarmista, énfasis en reserva de identidad, casos resueltos
 * extra-anonimizados (sin género, edad ni ciudad) y disclaimer reforzado con
 * la línea de emergencia 149.
 * subpageType: specific-crime. Inputs del cliente marcados con [REEMPLAZAR: ...].
 */
export const delitosSexuales: PenalSubpageConfig = {
  slug: 'delitos-sexuales',
  url: '/derecho-penal/delitos-sexuales',
  oldUrl: '/delitos-sexuales',

  variants: {
    subpageType: 'specific-crime',
    audience: 'both',
    criticalDeadline: null,
    sensitivity: 'high',
  },

  meta: {
    title: 'Abogado en Delitos Sexuales en Copiapó | Defensa y Justicia',
    description:
      'Asesoría legal confidencial en delitos sexuales en Copiapó: defensa de imputados y representación de víctimas. Reserva total de identidad. Consulta por WhatsApp.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Delitos sexuales',
    titlePlain: 'Abogado en',
    titleAccent: 'delitos sexuales',
    titleEnd: 'en Copiapó',
    subhead:
      'Los delitos sexuales son procesos sensibles y de alto impacto, tanto para quien fue víctima como para quien enfrenta una acusación. En ambos casos, una asesoría legal clara, técnica y confidencial desde el primer momento es decisiva para proteger tus derechos.\n\nToda consulta queda bajo secreto profesional y con reserva total de identidad. Puedes escribirnos sin dar tu nombre.',
    trustChips: [
      'Reserva total de identidad',
      'Juzgado de Garantía Copiapó',
      'Víctimas e imputados',
    ],
    waMessage:
      'Hola, necesito asesoría legal confidencial por un delito sexual en Copiapó.',
  },

  quickDefinition: {
    h2: 'Qué son los delitos sexuales',
    body:
      'Los **delitos sexuales** son las figuras tipificadas en los **artículos 361 a 372 del Código Penal chileno**: la **violación**, el **estupro**, el **abuso sexual** y los delitos asociados a material de explotación sexual infantil, entre otros. La **Ley 21.160 (2019)** declaró **imprescriptibles** los delitos sexuales cometidos contra menores de edad. El proceso —tanto la defensa del imputado como la representación de la víctima— se rige por resguardos especiales, como la entrevista videograbada de la **Ley 21.057**.',
    sourceLink: {
      label: 'Código Penal · Delitos sexuales (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=1984',
    },
  },

  audienceSplitter: {
    h2: 'Tu situación · define · cómo te acompañamos',
    intro:
      'Estos casos se abordan distinto según tu rol. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo, siempre con reserva.',
    cards: [
      {
        icon: HeartHandshake,
        audience: 'victima',
        title: 'Eres víctima de un delito sexual',
        body: 'Sufriste un delito sexual y necesitas asesoría confidencial. Te acompañamos en la denuncia, la querella y todo el proceso, con reserva total.',
        ctaLabel: 'Quiero asesoría confidencial',
        waMessage:
          'Hola, necesito asesoría confidencial como víctima de un delito sexual en Copiapó.',
        detailLink: {
          label: 'Ver Querellas y víctimas',
          href: '/derecho-penal/querellas',
        },
        accent: 'slate',
      },
      {
        icon: Scale,
        audience: 'imputado',
        title: 'Enfrentas una acusación',
        body: 'Te denunciaron por un delito sexual. La defensa temprana es clave para preservar la prueba y ejercer tus derechos durante toda la investigación.',
        ctaLabel: 'Necesito defensa',
        waMessage:
          'Hola, enfrento una acusación por un delito sexual en Copiapó y necesito defensa.',
        detailLink: {
          label: 'Ver Defensa activa',
          href: '/derecho-penal/defensa-activa',
        },
        accent: 'gold',
      },
      {
        icon: Users,
        audience: 'familia',
        title: 'Eres familiar de un menor de edad',
        body: 'Eres padre, madre o representante de un menor de edad afectado. Te explicamos la entrevista videograbada y el resguardo de su identidad.',
        ctaLabel: 'Consultar por un menor',
        waMessage:
          'Hola, soy familiar de un menor de edad afectado por un delito sexual en Copiapó.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos y resguardos · de un proceso · por delito sexual',
    intro:
      'Estos son los plazos y las protecciones legales que rigen estos casos. Te orientamos sin presionarte: cada decisión se toma con calma.',
    rows: [
      {
        plazo: '72 horas',
        from: 'Para la prueba médico-legal',
        whatHappens:
          'Los exámenes del Servicio Médico Legal son más concluyentes mientras antes se realizan tras los hechos.',
        whatWeDo:
          'Orientamos a la víctima sobre la denuncia y el peritaje, acompañando cada paso sin apurar tiempos.',
      },
      {
        plazo: '24 horas',
        from: 'Si hay detención del imputado',
        whatHappens:
          'Si se produce una detención, el control se realiza dentro de 24 horas ante el Juzgado de Garantía.',
        whatWeDo:
          'Comparecemos en el control de detención y discutimos la legalidad y las cautelares.',
      },
      {
        plazo: 'Imprescriptible',
        from: 'Delitos sexuales contra menores',
        whatHappens:
          'La Ley 21.160 eliminó la prescripción de los delitos sexuales cometidos contra menores de edad.',
        whatWeDo:
          'Evaluamos la prescripción y la vía de acción según la fecha de los hechos y la edad de la víctima.',
      },
      {
        plazo: 'Durante el juicio',
        from: 'Entrevista videograbada (Ley 21.057)',
        whatHappens:
          'Los menores de edad declaran una sola vez, en entrevista videograbada, sin enfrentar al acusado.',
        whatWeDo:
          'Resguardamos que la entrevista se realice conforme a la Ley 21.057 y sus protocolos.',
      },
      {
        plazo: '10 días',
        from: 'Desde la sentencia definitiva',
        whatHappens:
          'Plazo para deducir el recurso de nulidad ante la Corte de Apelaciones de Copiapó.',
        whatWeDo:
          'Recurrimos cuando hay error de derecho o vicios en la valoración de la prueba.',
      },
    ],
    sentenceTable: {
      h3: 'Penas de referencia · delitos sexuales',
      rows: [
        {
          figure: 'Abuso sexual',
          baseSentence:
            'Presidio menor en su grado máximo (3 años y 1 día a 5 años); mayor si la víctima es menor de edad',
          aggravators: 'Vínculo de confianza, víctima menor de edad',
          mitigators: 'Irreprochable conducta, atenuantes calificadas',
        },
        {
          figure: 'Estupro',
          baseSentence:
            'Presidio menor en su grado máximo a presidio mayor en su grado mínimo',
          aggravators: 'Abuso de una relación de dependencia',
          mitigators: 'Atenuantes calificadas',
        },
        {
          figure: 'Violación',
          baseSentence:
            'Presidio mayor en sus grados mínimo a medio (5 años y 1 día a 15 años)',
          aggravators: 'Resultado de lesiones, pluralidad de partícipes',
          mitigators: 'Atenuantes muy calificadas',
        },
        {
          figure: 'Violación de menor de 14 años',
          baseSentence:
            'Presidio mayor en sus grados medio a máximo (10 años y 1 día a 20 años)',
          aggravators: 'Vínculo, reiteración',
          mitigators: 'Atenuantes muy calificadas',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo te acompañamos · con reserva · paso a paso',
    intro:
      'Cinco pasos, con la confidencialidad y el cuidado que estos casos exigen. Sabes qué pasa y qué obtienes en cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Primer contacto',
        what: 'Recibes una primera orientación confidencial por WhatsApp. Puedes escribirnos sin dar tu nombre.',
        receive: 'Claridad sobre tus derechos y tus opciones.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Evaluación reservada',
        what: 'Analizamos los antecedentes en una reunión privada y definimos la estrategia, de defensa o de querella.',
        receive: 'Un plan de acción claro para tu caso.',
        icon: FileSearch,
      },
      {
        num: '03',
        when: 'Investigación',
        what: 'Acompañamos las diligencias: peritajes, entrevista videograbada y prueba. Cuidamos cada resguardo legal.',
        receive: 'Tu caso conducido con respaldo técnico.',
        icon: Microscope,
      },
      {
        num: '04',
        when: 'Audiencias',
        what: 'Te representamos ante la Fiscalía y los tribunales, protegiendo tu identidad y tus derechos en cada etapa.',
        receive: 'Representación firme y reservada.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Llevamos el juicio oral si corresponde y evaluamos recursos. Te acompañamos hasta el final del proceso.',
        receive: 'Caso cerrado + acompañamiento posterior.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, necesito asesoría legal confidencial por un delito sexual en Copiapó.',
  },

  documents: {
    h2: 'Qué necesitamos para evaluar tu caso',
    intro:
      'Estos antecedentes ayudan a evaluar tu caso. No necesitas tener nada preparado para una primera consulta.',
    items: [
      'Un relato de los hechos, en la medida en que puedas y quieras compartirlo',
      'Cualquier denuncia, citación o notificación que hayas recibido',
      'Certificados médicos o informes del Servicio Médico Legal, si los hay',
      'Mensajes, correos u otros antecedentes que consideres relevantes',
      'Número de causa (RUC / RIT) y nombre del fiscal, si la causa ya está abierta',
      'Datos de testigos, si los hay',
    ],
    fallbackNote:
      'Toda la información que entregues queda bajo secreto profesional y con reserva total de identidad. No necesitas tenerlo todo para empezar.',
  },

  lawyer: {
    h2: 'Tu abogado · en un proceso sensible',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, necesito asesoría confidencial por un delito sexual en Copiapó.',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — útil para el análisis técnico de la prueba con la prudencia que estos casos exigen.',
  },

  resolvedCases: {
    h2: 'Experiencia del estudio · en causas · sensibles',
    intro:
      'Por la naturaleza de estos casos, no publicamos detalles que puedan identificar a las personas. Lo siguiente es una referencia general del tipo de causas en que el estudio ha intervenido.',
    cases: [
      {
        date: '2024',
        type: 'Defensa de imputado · delito sexual',
        venue: 'Tribunal Oral en lo Penal',
        outcome: 'Absolución',
        placeholder: true,
      },
      {
        date: '2024',
        type: 'Representación de víctima · querella',
        venue: 'Juzgado de Garantía',
        outcome: 'Condena del responsable',
        placeholder: true,
      },
      {
        date: '2023',
        type: 'Defensa ante denuncia · prueba insuficiente',
        venue: 'Juzgado de Garantía',
        outcome: 'Sobreseimiento',
        placeholder: true,
      },
      {
        date: '2023',
        type: 'Acompañamiento en entrevista videograbada',
        venue: 'Conforme a la Ley 21.057',
        outcome: 'Resguardo de la víctima',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre delitos sexuales · en Copiapó',
    intro:
      'Si necesitas orientación, escríbenos por WhatsApp. Toda consulta es confidencial y puedes hacerla sin dar tu nombre.',
    items: [
      {
        q: '¿Es cierto que los delitos sexuales contra menores no prescriben?',
        a: 'Sí. La Ley 21.160, de 2019, eliminó la prescripción de los delitos sexuales cometidos contra menores de edad. Eso significa que pueden investigarse y perseguirse sin un plazo límite, incluso muchos años después de los hechos y cuando la víctima ya es adulta. Para los delitos sexuales entre adultos siguen rigiendo los plazos generales de prescripción, que conviene revisar caso a caso.',
      },
      {
        q: '¿Cómo se defiende un imputado de una denuncia que considera falsa?',
        a: 'Con una defensa técnica y temprana. Ante una denuncia que el imputado considera infundada, lo esencial es preservar toda la prueba que respalde su versión —mensajes, ubicaciones, testigos—, ejercer el derecho a guardar silencio hasta estar asesorado y solicitar las diligencias que correspondan. La presunción de inocencia rige durante todo el proceso: la Fiscalía debe acreditar los hechos.',
      },
      {
        q: '¿La víctima debe declarar en el juicio frente al acusado?',
        a: 'No necesariamente, y en el caso de los menores de edad, no. La Ley 21.057 establece la entrevista investigativa videograbada: los niños, niñas y adolescentes declaran una sola vez, ante personal especializado y sin enfrentar al acusado. Para las víctimas adultas existen también resguardos en la sala de audiencias. Te explicamos cómo será tu participación según tu caso.',
      },
      {
        q: '¿Qué pasa con mi identidad si denuncio un delito sexual en Copiapó?',
        a: 'Existen resguardos legales para proteger la identidad y la intimidad de las víctimas de delitos sexuales durante el proceso. Además, todo lo que converses con tu abogado queda amparado por el secreto profesional. Te explicamos qué medidas de reserva se aplican en tu caso y cómo se resguarda tu información en cada etapa.',
      },
      {
        q: '¿Cuánto puede durar un proceso por un delito sexual?',
        a: 'Depende de la complejidad de la causa, de las pericias necesarias y de si llega o no a juicio oral. Como referencia general, estos procesos suelen tomar varios meses y, en los casos más complejos, más de un año desde la formalización. En cada etapa te informamos en qué estado está la causa y cuáles son los pasos siguientes.',
      },
      {
        q: '¿Qué rol cumplen los peritajes psicológicos en estos casos?',
        a: 'Un rol importante. En los delitos sexuales la prueba pericial —psicológica y médico-legal— suele ser central, porque muchas veces no hay otros testigos. Estos peritajes deben realizarse con metodologías válidas y por profesionales idóneos. Parte del trabajo del abogado, tanto en defensa como en querella, es revisar técnicamente esas pericias.',
      },
      {
        q: '¿Se puede retirar una denuncia por un delito sexual?',
        a: 'La denuncia activa la actuación del Ministerio Público y, tratándose de delitos de acción penal pública, la investigación no depende solo de la voluntad de la víctima de continuar. Una víctima puede dejar de impulsar la causa, pero la decisión final sobre seguir o no investigando corresponde a la Fiscalía. Te explicamos qué implica esto en tu situación concreta.',
      },
      {
        q: '¿Toda la consulta es realmente confidencial?',
        a: 'Sí. Todo lo que converses con nosotros queda bajo secreto profesional y no puede usarse en tu contra. Puedes hacer una primera consulta por WhatsApp sin entregar tu nombre completo. Entendemos lo difícil que es dar este paso y lo tratamos con la reserva y el cuidado que corresponde.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Conversemos · con total confidencialidad',
    intro:
      'Cuéntanos tu situación cuando te sientas listo. La primera consulta es sin compromiso, sin apuro y totalmente confidencial.',
    waMessage:
      'Hola, necesito asesoría legal confidencial por un delito sexual en Copiapó.',
    confidentialityDisclaimer:
      'Toda consulta queda bajo secreto profesional y con reserva total de identidad. Esta página describe un servicio legal: si eres víctima de un delito sexual y estás en riesgo, llama a Carabineros al 149 (Fono Familia) o acude al servicio de salud más cercano.',
    relatedServices: [
      {
        href: '/derecho-penal/querellas',
        title: 'Querellas y víctimas',
        body: 'Si eres víctima y quieres ejercer querella particular para ser parte del proceso.',
      },
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'Si enfrentas una acusación: la estrategia de defensa, desde la investigación hasta el cierre.',
      },
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si hubo una detención. La audiencia de las primeras 24 horas define el rumbo del caso.',
      },
    ],
  },
};
