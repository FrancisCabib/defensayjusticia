import {
  Gavel,
  HeartHandshake,
  Siren,
  MessageCircle,
  Microscope,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Delitos contra las personas.
 *
 * Reemplaza /delitos-contra-las-personas/ del WP (que tenía lorem ipsum y un H2
 * mal copiado). subpageType: specific-crime → muestra Documents y sentenceTable.
 * Inputs pendientes del cliente marcados con [REEMPLAZAR: ...].
 */
export const delitosContraLasPersonas: PenalSubpageConfig = {
  slug: 'delitos-contra-las-personas',
  url: '/derecho-penal/delitos-contra-las-personas',
  oldUrl: '/delitos-contra-las-personas',

  variants: {
    subpageType: 'specific-crime',
    audience: 'imputado',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Lesiones, Amenazas y Homicidio en Copiapó | D&J',
    description:
      'Defensa penal en delitos contra las personas en Copiapó: lesiones, amenazas, riñas, homicidio y violencia intrafamiliar. Atención 24/7 por WhatsApp.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Delitos contra las personas',
    titlePlain: 'Abogado en',
    titleAccent: 'delitos contra las personas',
    titleEnd: 'en Copiapó',
    subhead:
      'Lesiones, amenazas, riñas, violencia intrafamiliar u homicidio: estos delitos avanzan rápido y la prueba —certificados médicos, testigos, peritajes— se define en las primeras horas. Te defendemos si te imputan un delito y te representamos como querellante si fuiste víctima.\n\nAtendemos detenciones 24/7. Si hay una medida cautelar o una orden de alejamiento de por medio, escríbenos cuanto antes.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Defensa y querella',
      'Apoyo ex PDI · 20+ años',
    ],
    waMessage:
      'Hola, tengo un caso de delito contra las personas en Copiapó (lesiones, amenazas u otro). Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son los delitos contra las personas',
    body:
      'Los **delitos contra las personas** son las figuras que protegen la vida y la integridad física y psíquica, tipificadas en el **Título VIII del Libro II del Código Penal chileno**. Incluyen el **homicidio** (simple y calificado), las **lesiones** (desde leves hasta graves gravísimas), las **amenazas**, las **riñas** y el **maltrato en contexto de violencia intrafamiliar**. En Copiapó se tramitan ante el Juzgado de Garantía y, los más graves, ante el Tribunal Oral en lo Penal.',
    sourceLink: {
      label: 'Código Penal · Delitos contra las personas (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=1984',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos qué pasó · te respondemos · según tu rol',
    intro:
      'Estos casos se trabajan distinto según tu rol. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo para esa situación.',
    cards: [
      {
        icon: Gavel,
        audience: 'imputado',
        title: 'Te acusan de lesiones o amenazas',
        body: 'Te detuvieron o te citaron por una agresión, una riña o amenazas. La defensa temprana preserva la prueba y los testigos a tu favor.',
        ctaLabel: 'Necesito defensa',
        waMessage:
          'Hola, me acusan de un delito contra las personas en Copiapó (lesiones o amenazas) y necesito defensa.',
        detailLink: {
          label: 'Ver Defensa activa',
          href: '/derecho-penal/defensa-activa',
        },
        accent: 'gold',
      },
      {
        icon: HeartHandshake,
        audience: 'victima',
        title: 'Fuiste víctima de una agresión',
        body: 'Sufriste lesiones, amenazas o violencia. Te ayudamos a denunciar, pedir medidas de protección y ejercer querella.',
        ctaLabel: 'Quiero protección y querella',
        waMessage:
          'Hola, fui víctima de una agresión o amenazas en Copiapó y quiero protección y querella.',
        detailLink: {
          label: 'Ver Querellas y víctimas',
          href: '/derecho-penal/querellas',
        },
        accent: 'slate',
      },
      {
        icon: Siren,
        audience: 'familia',
        title: 'Detuvieron a un familiar',
        body: 'Detuvieron a alguien cercano por un delito contra las personas. Las próximas 24 horas son críticas para su defensa.',
        ctaLabel: 'Llamar AHORA',
        waMessage:
          'URGENTE. Detuvieron a un familiar por un delito contra las personas en Copiapó. Necesito abogado.',
        detailLink: {
          label: 'Ver Control de detención',
          href: '/derecho-penal/control-de-detencion',
        },
        accent: 'urgent',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos cuando hay · un delito · contra las personas',
    intro:
      'Estos son los plazos que definen el resultado del caso. La prueba médica es la más sensible: se constata cuanto antes.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención policial',
        whatHappens:
          'Control de detención en el Juzgado de Garantía. Se revisa la legalidad de la detención y las medidas cautelares.',
        whatWeDo:
          'Comparecemos en menos de 2 horas y argumentamos legalidad y la cautelar más leve.',
      },
      {
        plazo: '72 horas',
        from: 'Para constatar las lesiones',
        whatHappens:
          'Mientras antes se constaten las lesiones en un centro de salud, más sólida es la prueba —para acusar o para defender.',
        whatWeDo:
          'Te orientamos sobre la constatación y el peritaje médico-legal del Servicio Médico Legal.',
      },
      {
        plazo: 'Hasta 2 años',
        from: 'Desde la formalización',
        whatHappens:
          'Plazo de la investigación. La Fiscalía reúne peritajes, declaraciones y antecedentes médicos.',
        whatWeDo:
          'Levantamos investigación paralela y ofrecemos peritos privados cuando corresponde.',
      },
      {
        plazo: 'Durante la investigación',
        from: 'Para salidas alternativas',
        whatHappens:
          'En lesiones menos graves y amenazas procede la suspensión condicional o el acuerdo reparatorio.',
        whatWeDo:
          'Negociamos la salida que mejor cierra el caso, cuando conviene al imputado.',
      },
      {
        plazo: '10 días',
        from: 'Desde la sentencia definitiva',
        whatHappens:
          'Plazo para deducir el recurso de nulidad ante la Corte de Apelaciones de Copiapó.',
        whatWeDo:
          'Recurrimos cuando hay error de derecho o prueba mal valorada.',
      },
    ],
    sentenceTable: {
      h3: 'Penas de referencia · delitos contra las personas',
      rows: [
        {
          figure: 'Amenazas',
          baseSentence:
            'Presidio menor en su grado mínimo a medio (61 días a 3 años)',
          aggravators: 'Amenaza con arma, contexto de violencia intrafamiliar',
          mitigators: 'Irreprochable conducta, provocación previa',
        },
        {
          figure: 'Lesiones menos graves',
          baseSentence: 'Presidio menor en su grado mínimo, relegación o multa',
          aggravators: 'Reincidencia, alevosía',
          mitigators: 'Reparación del daño, riña mutua',
        },
        {
          figure: 'Lesiones graves',
          baseSentence:
            'Presidio menor en su grado medio a máximo (541 días a 5 años)',
          aggravators: 'Uso de arma, secuelas permanentes',
          mitigators: 'Cooperación, reparación del daño',
        },
        {
          figure: 'Homicidio simple',
          baseSentence:
            'Presidio mayor en su grado mínimo a medio (5 años y 1 día a 15 años)',
          aggravators: 'Reincidencia, ensañamiento',
          mitigators: 'Legítima defensa incompleta, irreprochable conducta',
        },
        {
          figure: 'Homicidio calificado',
          baseSentence:
            'Presidio mayor en su grado máximo a presidio perpetuo',
          aggravators: 'Alevosía, premeditación, premio o promesa',
          mitigators: 'Atenuantes muy calificadas',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo trabajamos · tu defensa · paso a paso',
    intro:
      'Cinco pasos, sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué obtienes al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · cualquier hora',
        what: 'Recibimos tu WhatsApp o llamada. Te decimos qué hacer en los próximos 30 minutos, sin compromiso.',
        receive: 'Claridad inmediata sobre tu situación.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Día 1',
        what: 'Comparecemos en el control de detención o la primera audiencia. Discutimos legalidad y cautelares.',
        receive: 'Tu primera audiencia con defensor presente.',
        icon: Gavel,
      },
      {
        num: '03',
        when: 'Semanas 1-8',
        what: 'Revisamos peritajes médicos, declaraciones y testigos. Levantamos investigación propia con apoyo de ex PDI.',
        receive: 'Informe con la teoría de tu defensa o de tu querella.',
        icon: Microscope,
      },
      {
        num: '04',
        when: 'Mes 1-6',
        what: 'Negociamos suspensión condicional o acuerdo reparatorio cuando convienen, o preparamos el juicio.',
        receive: 'Decisión informada, con los números encima.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Llevamos el juicio oral si corresponde y evaluamos recursos. Buscamos la mejor salida posible.',
        receive: 'Caso cerrado + recursos evaluados.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero empezar mi caso de delito contra las personas en Copiapó. ¿Cómo procedemos?',
  },

  documents: {
    h2: 'Qué necesitamos para preparar tu caso',
    intro:
      'Estos antecedentes nos permiten armar tu defensa o tu querella. Sirve tanto si eres imputado como víctima.',
    items: [
      'Parte policial, acta de detención o citación, si los tienes',
      'Certificados médicos o constancia de lesiones del Servicio Médico Legal o de un centro de salud',
      'Relato de los hechos con fecha, hora y lugar',
      'Fotos de lesiones o daños, mensajes, audios o registros de cámaras',
      'Datos de testigos presenciales',
      'Número de causa (RUC / RIT) y nombre del fiscal, si la causa ya está abierta',
    ],
    fallbackNote:
      'La constatación de lesiones es la prueba más sensible: oriéntate cuanto antes. Si faltan documentos, los reunimos con diligencias.',
  },

  lawyer: {
    h2: 'Tu defensor · en delitos contra las personas',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de delitos contra las personas. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para reconstruir riñas y agresiones cuando la versión de cada parte difiere.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · delitos contra las personas · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Nov 2024',
        type: 'Lesiones en riña · imputado',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Suspensión condicional · sin pena efectiva',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Amenazas · querella de la víctima',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Condena + medida de protección',
        placeholder: true,
      },
      {
        date: 'May 2024',
        type: 'Lesiones graves · imputado',
        venue: 'Tribunal Oral en lo Penal Copiapó',
        outcome: 'Recalificación a lesiones menos graves',
        placeholder: true,
      },
      {
        date: 'Feb 2024',
        type: 'Violencia intrafamiliar · imputado',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Salida alternativa con programa de intervención',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre delitos contra las personas · en Copiapó',
    intro:
      'Si tu situación es urgente, escríbenos por WhatsApp y respondemos en minutos a cualquier hora.',
    items: [
      {
        q: '¿Cuál es la diferencia entre lesiones leves, menos graves y graves?',
        a: 'La clasificación depende de la gravedad del daño y del tiempo de recuperación, y la fija el médico legista. Las lesiones leves son de menor entidad y suelen tratarse como falta. Las menos graves y las graves —que incluyen las graves gravísimas, con secuelas permanentes— son simples delitos o crímenes con penas que escalan fuerte. Por eso la constatación médica y el peritaje son la prueba decisiva.',
      },
      {
        q: '¿Qué pasa si me detuvieron por una riña en Copiapó?',
        a: 'En una riña suele haber detención por flagrancia y un control de detención dentro de 24 horas. La calificación depende de quién provocó, si hubo armas y de la gravedad de las lesiones. Muchas riñas terminan en lesiones menos graves con salida alternativa. Lo importante es no declarar sin abogado: en una riña la versión de cada parte define la imputación.',
      },
      {
        q: 'Me amenazaron, ¿eso es delito? ¿qué puedo hacer?',
        a: 'Sí. Las amenazas serias y verosímiles de causar un mal son delito (Art. 296 y siguientes del Código Penal), sobre todo si recaen sobre la vida o la integridad. Puedes denunciar, guardar la prueba —mensajes, audios, testigos— y, si hay riesgo, pedir medidas de protección. Si quieres ser parte activa del proceso, te representamos como querellante.',
      },
      {
        q: '¿La violencia intrafamiliar se ve en un tribunal penal o de familia?',
        a: 'Depende. Los hechos de violencia intrafamiliar que constituyen delito —lesiones, amenazas, maltrato habitual— se investigan en sede penal, ante la Fiscalía y el Juzgado de Garantía. Los casos sin delito y las medidas de protección se ven en el Tribunal de Familia. Muchas situaciones avanzan en ambas sedes a la vez; te orientamos para que ninguna quede sin cubrir.',
      },
      {
        q: '¿Qué es una orden de alejamiento y cuánto dura?',
        a: 'Es una medida cautelar o de protección que prohíbe al imputado acercarse a la víctima, a su domicilio o a su trabajo. La decreta el tribunal y su duración la fija la resolución, pudiendo prorrogarse o modificarse. Su incumplimiento es delito. Te ayudamos tanto a solicitarla como víctima como a discutir su alcance si te afecta como imputado.',
      },
      {
        q: '¿Puedo llegar a un acuerdo si las lesiones fueron leves?',
        a: 'En lesiones leves y menos graves suele ser posible una salida alternativa: una suspensión condicional del procedimiento o, si la víctima está de acuerdo, un acuerdo reparatorio que extingue la causa. No procede en lesiones graves ni en ciertos contextos de violencia intrafamiliar. Evaluamos contigo si el acuerdo conviene o si es mejor ir a juicio.',
      },
      {
        q: '¿Cuánto cobran por una defensa en un delito contra las personas?',
        a: 'Pactamos un honorario fijo por etapa procesal —investigación, preparación de juicio y juicio oral— informado por escrito antes de empezar. No cobramos por audiencia ni por hora. La primera reunión es sin compromiso: ahí revisamos el caso y te damos un rango realista según su complejidad.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos hoy · 100% reservado',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Para consultas no urgentes, agendamos dentro de 48 horas hábiles.',
    waMessage:
      'Hola, necesito asesoría por un delito contra las personas en Copiapó.',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Puedes contactarnos sin dar tu nombre completo si prefieres.',
    relatedServices: [
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'La estrategia completa de defensa, desde el control de detención hasta el cierre del caso.',
      },
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si detuvieron a alguien en las últimas 24 horas. La primera audiencia define el rumbo.',
      },
      {
        href: '/derecho-penal/querellas',
        title: 'Querellas y víctimas',
        body: 'Si fuiste víctima de una agresión y quieres protección y querella particular.',
      },
    ],
  },
};
