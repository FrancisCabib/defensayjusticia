import {
  Siren,
  FileSearch,
  Scale,
  MessageCircle,
  Gavel,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Resguardo de derechos y garantías procesales.
 *
 * Reemplaza la antigua /resguardo-de-derechos-y-garantias/ de WP. Reposicionada
 * para la audiencia IMPUTADO (Camino A de RESGUARDO-DE-DERECHOS.md §1) — el
 * intent víctima se deriva a /derecho-penal/querellas.
 *
 * subpageType: defense-approach → el template omite el Bloque 6 (Documents).
 * Inputs pendientes del cliente marcados con [REEMPLAZAR: ...].
 */
export const resguardoDeDerechos: PenalSubpageConfig = {
  slug: 'resguardo-de-derechos',
  url: '/derecho-penal/resguardo-de-derechos',
  oldUrl: '/resguardo-de-derechos-y-garantias',

  variants: {
    subpageType: 'defense-approach',
    audience: 'imputado',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Resguardo de Derechos del Imputado en Copiapó',
    description:
      'Resguardo de garantías procesales del imputado en Copiapó: derecho a defensa, a guardar silencio y presunción de inocencia. Atención 24/7 por WhatsApp.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Resguardo de derechos',
    titlePlain: 'Resguardo de tus derechos como',
    titleAccent: 'imputado',
    titleEnd: 'en Copiapó',
    subhead:
      'Si te están investigando o ya te detuvieron, hay derechos que se renuncian sin querer cuando nadie los hace valer en el momento. Te explicamos cuáles son, cuándo aplican y qué hacemos para que se respeten en cada audiencia del Juzgado de Garantía de Copiapó.\n\nSi eres víctima de un delito, esta no es tu página: revisa Querellas y Víctimas, donde te ayudamos a ejercer querella particular.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Apoyo ex PDI · 20+ años',
      'Art. 93 CPP aplicado',
    ],
    waMessage:
      'Hola, soy imputado en una causa penal en Copiapó y necesito que se respeten mis derechos. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son las garantías procesales del imputado',
    body:
      'El **resguardo de garantías procesales** es el conjunto de derechos que la ley reconoce a toda persona imputada, fijados en el **Art. 93 del Código Procesal Penal (Ley 19.696)**. Incluye el derecho a defensa técnica desde el primer acto del procedimiento, a guardar silencio, a la presunción de inocencia, a comunicarse con un abogado y con la familia, y a un intérprete cuando corresponde. En Copiapó estos derechos se exigen ante el Juzgado de Garantía desde la detención o la primera citación.',
    sourceLink: {
      label: 'Código Procesal Penal · Art. 93 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=176595',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos en qué etapa estás · te respondemos · según tu caso',
    intro:
      'Los derechos del imputado cambian según la etapa del proceso. Elige la situación que mejor te describe y te escribimos por WhatsApp con un mensaje listo para esa etapa.',
    cards: [
      {
        icon: Siren,
        audience: 'imputado',
        title: 'Acaban de detenerte',
        body: 'Carabineros o la PDI te detuvieron y estás en una unidad policial o camino al Juzgado de Garantía. Cada minuto cuenta para no firmar nada sin defensa.',
        ctaLabel: 'Hablar AHORA por WhatsApp',
        waMessage:
          'URGENTE. Me detuvieron en Copiapó y necesito defensor para el control de detención. Mi situación es:',
        detailLink: {
          label: 'Ver Control de detención',
          href: '/derecho-penal/control-de-detencion',
        },
        accent: 'urgent',
      },
      {
        icon: FileSearch,
        audience: 'imputado',
        title: 'Te investigan o te formalizaron',
        body: 'La Fiscalía abrió investigación, te citaron a declarar o ya hubo audiencia de formalización. Es el momento de controlar la prueba en tu contra.',
        ctaLabel: 'Quiero defensa activa',
        waMessage:
          'Hola, soy imputado en una causa penal en Copiapó y necesito defensa para la etapa de investigación.',
        detailLink: {
          label: 'Ver Defensa activa',
          href: '/derecho-penal/defensa-activa',
        },
        accent: 'gold',
      },
      {
        icon: Scale,
        audience: 'imputado',
        title: 'Ya tienes sentencia o medida cautelar',
        body: 'Quedaste con prisión preventiva, arraigo o firma periódica, o ya tienes sentencia. Todavía hay recursos y revisiones que pueden cambiar esto.',
        ctaLabel: 'Evaluar mi caso',
        waMessage:
          'Hola, ya tengo sentencia o medida cautelar en Copiapó y quiero ver qué recursos puedo presentar.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos que blindan · tu defensa · desde el día uno',
    intro:
      'Estos son los plazos que protegen tu defensa. Llegar tarde a uno de ellos puede ser irreversible. Todos están fijados por el Código Procesal Penal de Chile.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención policial',
        whatHappens:
          'Audiencia de control de detención en el Juzgado de Garantía: se revisa la legalidad de la detención y se discuten las medidas cautelares.',
        whatWeDo:
          'Comparecemos en menos de 2 horas y exigimos la nulidad de toda diligencia tomada sin defensor.',
      },
      {
        plazo: '5 días',
        from: 'Desde una resolución que te perjudica',
        whatHappens:
          'Plazo para apelar la prisión preventiva u otras resoluciones del Juzgado de Garantía ante la Corte de Apelaciones.',
        whatWeDo:
          'Apelamos las cautelares y resoluciones cuando carecen de fundamento legal.',
      },
      {
        plazo: 'Cada 6 meses',
        from: 'Desde decretada la prisión preventiva',
        whatHappens:
          'La prisión preventiva es revisable: puede sustituirse por una medida más leve si cambian las circunstancias.',
        whatWeDo:
          'Pedimos la sustitución por firma o arraigo apenas surge un fundamento que lo justifique.',
      },
      {
        plazo: '2 años',
        from: 'Desde la formalización',
        whatHappens:
          'Plazo máximo legal de la investigación. Vencido sin acusación, procede el cierre y eventual sobreseimiento.',
        whatWeDo:
          'Vigilamos el plazo y forzamos el cierre cuando la Fiscalía no reúne prueba suficiente.',
      },
      {
        plazo: '10 días',
        from: 'Desde la sentencia definitiva',
        whatHappens:
          'Plazo para deducir el recurso de nulidad ante la Corte de Apelaciones de Copiapó.',
        whatWeDo:
          'Revisamos vicios de garantías y recurrimos cuando hubo infracción del Art. 93 CPP.',
      },
    ],
  },

  process: {
    h2: 'Cómo resguardamos · tus derechos · audiencia por audiencia',
    intro:
      'Cinco pasos sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué obtienes al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · cualquier hora',
        what: 'Recibimos tu WhatsApp o llamada. En 30 minutos te decimos cuáles de tus derechos están en riesgo ahora mismo y qué hacer.',
        receive: 'Lista clara de derechos en riesgo + plan inmediato.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Día 1 · primera audiencia',
        what: 'Comparecemos contigo en el control de detención o la citación. Argumentamos legalidad y exigimos la cautelar menos gravosa.',
        receive: 'Tu primera audiencia con defensor presente.',
        icon: Gavel,
      },
      {
        num: '03',
        when: 'Semana 1-4',
        what: 'Revisamos cada diligencia de la Fiscalía contra los derechos del Art. 93 CPP. Detectamos vicios y prueba mal obtenida.',
        receive: 'Informe técnico de las vulneraciones detectadas.',
        icon: FileSearch,
      },
      {
        num: '04',
        when: 'Mes 1-6',
        what: 'Presentamos nulidades, recursos de amparo o revisiones de cautelares cuando corresponde.',
        receive: 'Resoluciones favorables que blindan tu defensa.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Al cierre',
        what: 'Si hubo vulneración de garantías, recurrimos de nulidad ante la Corte de Apelaciones de Copiapó.',
        receive: 'Caso protegido y opciones de recurso evaluadas.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero asegurar que se respeten mis derechos como imputado en una causa penal en Copiapó. ¿Cómo procedemos?',
  },

  // Bloque 6 omitido — defense-approach no muestra checklist de documentos.

  lawyer: {
    h2: 'Tu defensor · en resguardo de garantías',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de resguardo de derechos. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para detectar cadenas de custodia rotas y diligencias mal tomadas que vulneran los derechos del Art. 93 CPP.',
  },

  resolvedCases: {
    h2: 'Casos resueltos en · resguardo de derechos · en Copiapó',
    intro:
      'Casos cerrados donde la defensa logró revertir una vulneración a las garantías procesales del imputado. Datos modificados para proteger la confidencialidad. Resultados reales.',
    cases: [
      {
        date: 'Nov 2024',
        type: 'Nulidad de declaración sin defensor · Ley 20.000',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Sobreseimiento por prueba ilícita',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Recurso de amparo · detención ilegal',
        venue: 'Corte de Apelaciones Copiapó',
        outcome: 'Detención declarada ilegal · libertad inmediata',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Revisión de prisión preventiva · robo',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Cautelar sustituida por firma quincenal',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Intérprete denegado · acusado extranjero',
        venue: 'Tribunal Oral en lo Penal Atacama',
        outcome: 'Audiencia reagendada con intérprete oficial',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre derechos del imputado · en Copiapó',
    intro:
      'Si tu situación es urgente, escríbenos por WhatsApp y respondemos en minutos a cualquier hora.',
    items: [
      {
        q: '¿Puedo negarme a declarar ante Carabineros o la PDI?',
        a: 'Sí. El Art. 93 del Código Procesal Penal te garantiza el derecho a guardar silencio. Lo único obligatorio es identificarte; cualquier otra pregunta puedes responderla con "voy a esperar a mi defensor". Nunca firmes una declaración sin abogado presente: si te presionan, eso se puede impugnar después.',
      },
      {
        q: '¿Por qué pagar abogado si tengo la Defensoría Penal Pública?',
        a: 'La Defensoría Penal Pública cumple un rol fundamental y para muchos casos es suficiente. Una defensa particular marca diferencia cuando el caso es complejo o de alto impacto, cuando quieres un defensor de tu elección desde el primer minuto, cuando la DPP local está sobrecargada y tu causa avanza lento, o cuando necesitas peritos privados que la DPP no puede costear.',
      },
      {
        q: 'Si firmé una declaración sin abogado, ¿se puede revertir?',
        a: 'Generalmente sí. Una declaración tomada sin defensor —o sin las garantías del Art. 93 CPP— puede impugnarse y quedar fuera del juicio. La efectividad depende de cuándo se firmó, qué se firmó y qué procedimiento se siguió. Lo evaluamos en la consulta inicial, sin compromiso.',
      },
      {
        q: '¿Lo que les cuento queda 100% reservado?',
        a: 'Sí. Todo lo conversado queda amparado por el secreto profesional y no puede usarse en tu contra. Si prefieres, puedes empezar la consulta por WhatsApp sin dar tu nombre completo y te respondemos igual.',
      },
      {
        q: '¿Cuánto cuesta un caso de resguardo de garantías?',
        a: 'Pactamos un honorario fijo por etapa procesal: revisión inicial de diligencias, presentación de recursos y juicio oral si el caso llega. Te entregamos el detalle por escrito antes de empezar. La primera reunión es sin compromiso y ahí te damos un rango realista según la complejidad.',
      },
      {
        q: 'Me dejaron en prisión preventiva, ¿se puede revisar?',
        a: 'Sí. La prisión preventiva es revisable y se puede solicitar su sustitución cuando cambian las circunstancias: nueva prueba, arraigo, salud u otros antecedentes. Presentamos la solicitud de sustitución por una cautelar menos gravosa —firma periódica o arraigo nacional— cuando hay fundamento para ello.',
      },
      {
        q: '¿En qué se diferencia "resguardo de derechos" de "defensa activa"?',
        a: 'La defensa activa es la estrategia global del caso: levantar investigación propia, negociar salidas alternativas y preparar el juicio. El resguardo de garantías es un componente: asegurar que en cada audiencia y diligencia se respeten los derechos del Art. 93 CPP. Cuando contratas defensa con nosotros, ambos van juntos.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos hoy · 100% reservado',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Para consultas no urgentes, agendamos dentro de 48 horas hábiles.',
    waMessage:
      'Hola, necesito asegurar que se respeten mis derechos como imputado en Copiapó. Quiero agendar una consulta.',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Puedes contactarnos sin dar tu nombre completo si prefieres.',
    relatedServices: [
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'La estrategia global de defensa. Si lo que necesitas es estrategia de caso, empieza aquí.',
      },
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si detuvieron a alguien en las últimas 24 horas. La primera audiencia define el rumbo del caso.',
      },
      {
        href: '/derecho-penal/querellas',
        title: 'Querellas y víctimas',
        body: 'Si eres víctima y quieres ejercer querella particular para presionar la investigación.',
      },
    ],
  },
};
