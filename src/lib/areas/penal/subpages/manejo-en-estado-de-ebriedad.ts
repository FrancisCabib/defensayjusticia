import {
  Siren,
  AlertOctagon,
  Car,
  MessageCircle,
  Microscope,
  Gavel,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Manejo en estado de ebriedad.
 *
 * Reemplaza /manejo-en-estado-de-ebriedad/ del WP. Alcance: conducción con
 * alcohol, impugnación de alcotest/alcoholemia, suspensión de licencia y
 * procedimiento abreviado. Los accidentes con resultado se cruzan con
 * /derecho-penal/delitos-de-la-ley-de-transito.
 * subpageType: specific-crime · criticalDeadline activo (chip rojo en hero).
 * Inputs del cliente marcados con [REEMPLAZAR: ...].
 */
export const manejoEnEstadoDeEbriedad: PenalSubpageConfig = {
  slug: 'manejo-en-estado-de-ebriedad',
  url: '/derecho-penal/manejo-en-estado-de-ebriedad',
  oldUrl: '/manejo-en-estado-de-ebriedad',

  variants: {
    subpageType: 'specific-crime',
    audience: 'imputado',
    criticalDeadline: 'Suspensión de licencia inmediata',
    sensitivity: 'standard',
  },

  meta: {
    title: 'Manejo en Estado de Ebriedad en Copiapó | D&J',
    description:
      'Defensa penal por manejo en estado de ebriedad en Copiapó: impugnación de alcotest y alcoholemia, suspensión de licencia y Ley Emilia. Atención 24/7.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Manejo en estado de ebriedad',
    titlePlain: 'Abogado por',
    titleAccent: 'manejo en estado de ebriedad',
    titleEnd: 'en Copiapó',
    subhead:
      'Soplaste positivo en un control o te detuvieron por conducir con alcohol. El proceso ya empezó: hay control de detención, riesgo de suspensión de licencia y, si hubo lesionados, puede aplicar la Ley Emilia. Muchas causas se ganan o se reducen impugnando una prueba mal tomada.\n\nAtendemos detenciones 24/7. Antes de declarar o de aceptar un procedimiento abreviado, deja que revisemos cómo se tomó el alcotest.',
    trustChips: [
      'Impugnación de alcotest',
      'Juzgado de Garantía Copiapó',
      'Atención 24/7 detenciones',
    ],
    waMessage:
      'Hola, tengo una causa por manejo en estado de ebriedad en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el manejo en estado de ebriedad',
    body:
      'El **manejo en estado de ebriedad** es el delito de conducir un vehículo bajo la influencia del alcohol por sobre el límite legal, tipificado en el **artículo 196 de la Ley 18.290 (Ley de Tránsito)**. Se distingue de la conducción **bajo la influencia del alcohol**, de menor gravedad. Cuando hay **resultado de muerte o de lesiones graves**, la **Ley 20.770 ("Ley Emilia")** establece una pena mínima de un año de cumplimiento efectivo. Las causas se tramitan ante el Juzgado de Garantía de Copiapó.',
    sourceLink: {
      label: 'Ley 18.290 de Tránsito · Art. 196 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=29708',
    },
  },

  audienceSplitter: {
    h2: 'Tu control de alcohol · define · tu defensa',
    intro:
      'Cada situación se aborda distinto. Elige la que mejor te describe y te escribimos por WhatsApp con un mensaje listo para ese caso.',
    cards: [
      {
        icon: Siren,
        audience: 'imputado',
        title: 'Te detuvieron por soplar positivo',
        body: 'Te tomaron alcotest o alcoholemia positiva. Plazos críticos: control de detención y riesgo de suspensión inmediata de licencia.',
        ctaLabel: 'Hablar AHORA por WhatsApp',
        waMessage:
          'URGENTE. Me detuvieron por manejo en estado de ebriedad en Copiapó y necesito defensor.',
        detailLink: {
          label: 'Ver Control de detención',
          href: '/derecho-penal/control-de-detencion',
        },
        accent: 'urgent',
      },
      {
        icon: AlertOctagon,
        audience: 'imputado',
        title: 'Causaste un accidente con lesionados',
        body: 'Hubo lesionados o fallecidos y soplaste positivo. La Ley Emilia puede aplicar; la defensa técnica desde el día 1 cambia el resultado.',
        ctaLabel: 'Necesito defensa urgente',
        waMessage:
          'Hola, causé un accidente con lesionados conduciendo con alcohol en Copiapó y necesito defensa.',
        detailLink: {
          label: 'Ver Delitos de la Ley de Tránsito',
          href: '/derecho-penal/delitos-de-la-ley-de-transito',
        },
        accent: 'gold',
      },
      {
        icon: Car,
        audience: 'imputado',
        title: 'Eres conductor profesional',
        body: 'Eres camionero, taxista o conductor de aplicación y la suspensión de licencia te deja sin trabajo. La defensa apunta a proteger tu licencia.',
        ctaLabel: 'Proteger mi licencia',
        waMessage:
          'Hola, soy conductor profesional en Copiapó y tengo una causa por manejo en estado de ebriedad.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos cuando te controlan · por manejo · en estado de ebriedad',
    intro:
      'Estos son los plazos que definen el resultado. La hora y el procedimiento de la prueba de alcohol son decisivos.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención policial',
        whatHappens:
          'Control de detención en el Juzgado de Garantía. Se revisa la legalidad de la detención y las cautelares.',
        whatWeDo:
          'Comparecemos en menos de 2 horas y discutimos legalidad y suspensión de licencia.',
      },
      {
        plazo: 'En el control',
        from: 'Toma de la prueba de alcohol',
        whatHappens:
          'El alcotest, la alcoholemia y el narcotest deben tomarse según protocolo: equipo certificado, plazos y cadena de custodia.',
        whatWeDo:
          'Revisamos el procedimiento: una prueba mal tomada se impugna y puede caer.',
      },
      {
        plazo: 'Desde el control',
        from: 'Suspensión de la licencia',
        whatHappens:
          'La licencia de conducir puede quedar suspendida como medida cautelar o como sanción accesoria.',
        whatWeDo:
          'Discutimos la suspensión y, cuando procede, pedimos conservar el permiso para trabajar.',
      },
      {
        plazo: 'Antes del abreviado',
        from: 'Decisión sobre procedimiento abreviado',
        whatHappens:
          'La Fiscalía suele ofrecer un procedimiento abreviado: condena rápida a cambio de una pena rebajada.',
        whatWeDo:
          'Evaluamos si conviene el abreviado o si la prueba permite ir a juicio.',
      },
      {
        plazo: '10 días',
        from: 'Desde la sentencia definitiva',
        whatHappens:
          'Plazo para deducir el recurso de nulidad ante la Corte de Apelaciones de Copiapó.',
        whatWeDo:
          'Recurrimos cuando la prueba de alcohol se valoró mal o hubo error de derecho.',
      },
    ],
    sentenceTable: {
      h3: 'Penas de referencia · manejo en estado de ebriedad',
      rows: [
        {
          figure: 'Conducción bajo la influencia del alcohol',
          baseSentence:
            'Multa e inhabilitación para conducir (sin resultado lesivo)',
          aggravators: 'Reincidencia',
          mitigators: 'Irreprochable conducta anterior',
        },
        {
          figure: 'Manejo en estado de ebriedad sin resultado',
          baseSentence:
            'Presidio menor en su grado mínimo, multa y suspensión de licencia',
          aggravators: 'Reincidencia, alta dosificación de alcohol',
          mitigators: 'Irreprochable conducta, prueba impugnable',
        },
        {
          figure: 'Manejo en ebriedad con lesiones',
          baseSentence:
            'Presidio menor en sus grados medio a máximo, según la gravedad',
          aggravators: 'Lesiones graves, fuga del lugar',
          mitigators: 'Reparación, auxilio a la víctima',
        },
        {
          figure: 'Manejo en ebriedad con resultado de muerte (Ley Emilia)',
          baseSentence:
            'Presidio menor en su grado máximo, con 1 año de cumplimiento efectivo mínimo',
          aggravators: 'Reincidencia, fuga del lugar',
          mitigators: 'Atenuantes muy calificadas',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo defendemos · tu causa de ebriedad · paso a paso',
    intro:
      'Cinco pasos, sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué obtienes al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · cualquier hora',
        what: 'Recibimos tu WhatsApp o llamada. Te decimos qué hacer ahora y qué no firmar, sin compromiso.',
        receive: 'Claridad inmediata sobre tu situación.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Día 1',
        what: 'Comparecemos en el control de detención. Discutimos legalidad, cautelares y la suspensión de licencia.',
        receive: 'Tu primera audiencia con defensor presente.',
        icon: Gavel,
      },
      {
        num: '03',
        when: 'Primeras semanas',
        what: 'Revisamos cómo se tomaron el alcotest y la alcoholemia: equipo, plazos y cadena de custodia. Buscamos vicios impugnables.',
        receive: 'Informe sobre la validez de la prueba de alcohol.',
        icon: Microscope,
      },
      {
        num: '04',
        when: 'Mes 1-6',
        what: 'Evaluamos si conviene el procedimiento abreviado o ir a juicio. Negociamos la pena y la suspensión de licencia.',
        receive: 'Decisión informada sobre tu mejor salida.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Llevamos el juicio si corresponde y evaluamos recursos. Buscamos proteger tu licencia y tus antecedentes.',
        receive: 'Caso cerrado + recursos evaluados.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero empezar la defensa de mi causa por manejo en estado de ebriedad en Copiapó.',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu caso',
    intro:
      'Estos antecedentes nos permiten revisar si la prueba de alcohol se tomó conforme a la ley.',
    items: [
      'Parte policial y acta de detención',
      'Copia del alcotest y de la alcoholemia, con la hora exacta de cada uno',
      'Hora del control y hora de la atención médica, si la hubo',
      'Datos del equipo usado y del personal que tomó la prueba, si constan',
      'Tu licencia de conducir y los documentos del vehículo',
      'Número de causa (RUC / RIT) y nombre del fiscal, si la causa ya está abierta',
    ],
    fallbackNote:
      'La hora y el procedimiento de la prueba de alcohol son clave. Si no tienes los documentos, los pedimos nosotros a la Fiscalía y a Carabineros.',
  },

  lawyer: {
    h2: 'Tu defensor · en manejo en estado de ebriedad',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de manejo en estado de ebriedad. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para revisar el procedimiento policial y detectar pruebas de alcohol mal tomadas.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · manejo en estado de ebriedad · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Oct 2024',
        type: 'Manejo en estado de ebriedad · alcotest mal tomado',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Absolución por prueba impugnada',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Manejo en ebriedad sin resultado · primera causa',
        venue: 'Procedimiento abreviado',
        outcome: 'Pena sustituida · sin cárcel efectiva',
        placeholder: true,
      },
      {
        date: 'Abr 2024',
        type: 'Manejo en ebriedad · conductor profesional',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Suspensión de licencia acotada',
        placeholder: true,
      },
      {
        date: 'Ene 2024',
        type: 'Conducción bajo la influencia del alcohol',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Causa terminada solo con multa',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre manejo en estado de ebriedad · en Copiapó',
    intro:
      'Si te detuvieron en un control ahora mismo, escríbenos por WhatsApp y respondemos en minutos.',
    items: [
      {
        q: '¿Qué pasa si soplé positivo en un control de alcohol en Copiapó?',
        a: 'Si el alcotest da sobre el límite legal, Carabineros puede detenerte y la causa pasa a la Fiscalía; habrá un control de detención dentro de 24 horas. El resultado se confirma con una alcoholemia. Lo más importante: no firmes ni aceptes nada sin abogado. Una parte de estas causas se gana o se reduce porque la prueba de alcohol se tomó fuera de protocolo.',
      },
      {
        q: '¿La Ley Emilia me obliga a un año de cárcel efectivo?',
        a: 'Solo en el caso más grave: manejo en estado de ebriedad con resultado de muerte o de lesiones graves gravísimas. Ahí la Ley 20.770 fija un año de cumplimiento efectivo mínimo que no puede sustituirse. El manejo en estado de ebriedad sin ese resultado no cae en esa regla y admite penas distintas y salidas alternativas. Conviene precisar bien en qué hipótesis está tu caso.',
      },
      {
        q: '¿Sirve impugnar el alcotest o la alcoholemia?',
        a: 'Sí, es una de las defensas más eficaces. El alcotest, la alcoholemia y el narcotest deben tomarse con equipos certificados, en plazos determinados y respetando la cadena de custodia. Si la prueba se tomó tarde, con un equipo sin certificación o sin los resguardos legales, se puede impugnar, y con ella puede caer el sustento de la acusación.',
      },
      {
        q: '¿Voy a perder mi licencia de conducir?',
        a: 'Es un riesgo real: la suspensión de la licencia es sanción habitual en estas causas y puede decretarse incluso como medida mientras dura el proceso. La duración depende de si hubo resultado lesivo y de tus antecedentes. Parte de la defensa es discutir esa suspensión, sobre todo si dependes del vehículo para trabajar.',
      },
      {
        q: '¿Me conviene aceptar el procedimiento abreviado?',
        a: 'Depende. El procedimiento abreviado ofrece una condena más rápida y con pena rebajada a cambio de aceptar los hechos. Conviene cuando la prueba en tu contra es sólida. Pero si el alcotest se tomó mal o hay vicios en el procedimiento, aceptarlo significa renunciar a una defensa que podía ganarse. Nunca lo aceptes sin que un abogado revise antes la carpeta.',
      },
      {
        q: '¿Puedo conducir mientras tengo la causa abierta?',
        a: 'Depende de si el tribunal decretó o no la suspensión de tu licencia como medida cautelar. Si no la suspendió, puedes seguir conduciendo; si la suspendió, hacerlo es un nuevo delito. Te confirmamos tu situación exacta apenas revisamos la causa, para que no agraves tu posición sin saberlo.',
      },
      {
        q: 'Soy conductor profesional, ¿qué pasa con mi trabajo?',
        a: 'Para un camionero, taxista o conductor de aplicación, la suspensión de la licencia equivale a quedarse sin ingresos. Por eso, en tu caso, la defensa prioriza discutir la procedencia y la duración de la suspensión, y buscar la salida que menos afecte tu fuente de trabajo. Avísanos desde el inicio que conduces profesionalmente: cambia la estrategia.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos hoy · antes de declarar',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Antes de aceptar un procedimiento abreviado, deja que revisemos tu caso.',
    waMessage:
      'Hola, necesito defensa por manejo en estado de ebriedad en Copiapó.',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Puedes contactarnos sin dar tu nombre completo si prefieres.',
    relatedServices: [
      {
        href: '/derecho-penal/delitos-de-la-ley-de-transito',
        title: 'Delitos de la Ley de Tránsito',
        body: 'Si hubo un accidente con lesionados o fallecidos, o fuga del lugar del accidente.',
      },
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si te detuvieron en el control. La audiencia de las 24 horas define el rumbo del caso.',
      },
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'La estrategia completa de defensa, desde el control de detención hasta el cierre.',
      },
    ],
  },
};
