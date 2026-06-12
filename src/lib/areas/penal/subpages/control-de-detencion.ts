import {
  Siren,
  CalendarCheck,
  Scale,
  MessageCircle,
  Gavel,
  FileSearch,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Control de detención.
 *
 * Página nueva desprendida de /defensa-de-victimas-o-imputados/ (WP). Captura el
 * intent más urgente del área penal: las 24 horas posteriores a una detención.
 *
 * subpageType: procedural-stage · criticalDeadline activo (chip rojo en hero).
 * Inputs pendientes del cliente marcados con [REEMPLAZAR: ...].
 */
export const controlDeDetencion: PenalSubpageConfig = {
  slug: 'control-de-detencion',
  url: '/derecho-penal/control-de-detencion',

  variants: {
    subpageType: 'procedural-stage',
    audience: 'both',
    criticalDeadline: '24 h decisivas',
    sensitivity: 'standard',
  },

  meta: {
    title: 'Control de Detención en Copiapó 24/7 | Defensa y Justicia',
    description:
      'Control de detención en Copiapó: la audiencia de las primeras 24 horas define tu caso. Llegamos en menos de 2 horas. Atención 24/7 por WhatsApp.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Control de detención',
    titlePlain: 'Abogado para el',
    titleAccent: 'control de detención',
    titleEnd: 'en Copiapó',
    subhead:
      'Cuando Carabineros o la PDI detienen a una persona, la ley obliga a presentarla ante el Juzgado de Garantía dentro de 24 horas. Esa audiencia —el control de detención— decide si queda en libertad, con medidas cautelares o en prisión preventiva. Llegar con defensor cambia el resultado.\n\nTenemos turno por WhatsApp a cualquier hora. Si detuvieron a un familiar, escríbenos ahora: cada minuto cuenta.',
    trustChips: [
      'Llegada en menos de 2 h',
      'Atención 24/7 detenciones',
      'Juzgado de Garantía Copiapó',
    ],
    waMessage:
      'URGENTE. Detuvieron a una persona en Copiapó y necesito abogado para el control de detención. La situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el control de detención',
    body:
      'El **control de detención** es la primera audiencia penal: aquella en que el Juzgado de Garantía revisa si la detención de una persona fue legal. El **Art. 131 del Código Procesal Penal (Ley 19.696)** obliga a poner al detenido a disposición del tribunal dentro de **24 horas**. En esa audiencia el juez decide si la detención se ajustó a derecho y qué medida cautelar se aplica: libertad, firma periódica, arraigo o prisión preventiva. Es el momento más decisivo de toda la causa.',
    sourceLink: {
      label: 'Código Procesal Penal · Art. 131 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=176595',
    },
  },

  audienceSplitter: {
    h2: 'Quién nos escribe · cuando hay · una detención',
    intro:
      'El control de detención se vive distinto según tu rol. Elige tu situación y te respondemos por WhatsApp con un mensaje listo para ese caso.',
    cards: [
      {
        icon: Siren,
        audience: 'familia',
        title: 'Detuvieron a un familiar',
        body: 'Carabineros o la PDI detuvieron a alguien cercano. Las próximas 24 horas son críticas. Atendemos esta llamada a cualquier hora.',
        ctaLabel: 'Llamar AHORA',
        waMessage:
          'URGENTE. Detuvieron a un familiar en Copiapó. Necesito abogado para el control de detención AHORA.',
        accent: 'urgent',
      },
      {
        icon: CalendarCheck,
        audience: 'imputado',
        title: 'Te citaron a una audiencia o a declarar',
        body: 'Recibiste una citación de la Fiscalía o del tribunal. Lo que declares sin abogado puede usarse en tu contra.',
        ctaLabel: 'Preparar mi audiencia',
        waMessage:
          'Hola, me citaron a una audiencia o a declarar en Copiapó y necesito defensor.',
        detailLink: {
          label: 'Ver Defensa activa',
          href: '/derecho-penal/defensa-activa',
        },
        accent: 'gold',
      },
      {
        icon: Scale,
        audience: 'familia',
        title: 'Ya hubo control y quedó con cautelar',
        body: 'La audiencia ya pasó y la persona quedó con prisión preventiva, arraigo o firma. Todavía se puede revisar y apelar.',
        ctaLabel: 'Revisar la cautelar',
        waMessage:
          'Hola, ya hubo control de detención en Copiapó y la persona quedó con medida cautelar. Quiero revisarla.',
        detailLink: {
          label: 'Ver Resguardo de derechos',
          href: '/derecho-penal/resguardo-de-derechos',
        },
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'El reloj de · las primeras horas · de una detención',
    intro:
      'Estos son los plazos que rigen una detención en Chile. El primero es el más crítico: vencido sin control, la detención es ilegal.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención policial',
        whatHappens:
          'Plazo máximo para presentar al detenido ante el Juzgado de Garantía. Vencido sin control, la detención es ilegal.',
        whatWeDo:
          'Comparecemos en menos de 2 horas y, si se pasó el plazo, pedimos que se declare ilegal la detención.',
      },
      {
        plazo: 'Hasta 3 días',
        from: 'Si el fiscal pide ampliar la detención',
        whatHappens:
          'En la audiencia, el fiscal puede solicitar ampliar la detención hasta por tres días para reunir antecedentes.',
        whatWeDo:
          'Nos oponemos a la ampliación cuando no hay fundamento y pedimos la libertad del detenido.',
      },
      {
        plazo: 'En la audiencia',
        from: 'Control de detención',
        whatHappens:
          'El juez decide la medida cautelar: libertad, firma periódica, arraigo o prisión preventiva.',
        whatWeDo:
          'Argumentamos por la cautelar menos gravosa y contra la prisión preventiva.',
      },
      {
        plazo: '5 días',
        from: 'Desde la resolución de cautelares',
        whatHappens:
          'Plazo para apelar la prisión preventiva u otra medida cautelar ante la Corte de Apelaciones.',
        whatWeDo:
          'Apelamos la prisión preventiva cuando la resolución carece de fundamento.',
      },
      {
        plazo: 'Cada 6 meses',
        from: 'Desde decretada la prisión preventiva',
        whatHappens:
          'La prisión preventiva es revisable: puede sustituirse por una medida más leve si cambian las circunstancias.',
        whatWeDo:
          'Pedimos la sustitución por firma o arraigo apenas hay un cambio que lo justifique.',
      },
    ],
  },

  process: {
    h2: 'Cómo te acompañamos · en el control · de detención',
    intro:
      'Cinco pasos desde tu mensaje hasta después de la audiencia. Sabes qué pasa, qué necesitamos de ti y qué obtienes en cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Ahora · cualquier hora',
        what: 'Recibes nuestra respuesta por WhatsApp en minutos. Te decimos qué pedir en la unidad policial y qué no firmar.',
        receive: 'Instrucciones inmediatas para las próximas horas.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Primeras horas',
        what: 'Tomamos contacto con la unidad policial y el fiscal de turno. Confirmamos dónde y cuándo será el control.',
        receive: 'Ubicación y hora exacta de la audiencia.',
        icon: Siren,
      },
      {
        num: '03',
        when: 'Dentro de 24 h',
        what: 'Comparecemos en el control de detención en el Juzgado de Garantía de Copiapó y argumentamos la legalidad de la detención.',
        receive: 'Defensor presente en la audiencia decisiva.',
        icon: Gavel,
      },
      {
        num: '04',
        when: 'En la misma audiencia',
        what: 'Nos oponemos a la prisión preventiva y pedimos la medida cautelar menos gravosa: firma, arraigo o libertad.',
        receive: 'La cautelar más leve que admita el caso.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Después del control',
        what: 'Te explicamos qué viene: plazo de investigación, próximas audiencias y la estrategia de defensa del caso.',
        receive: 'Hoja de ruta clara de toda la causa.',
        icon: FileSearch,
      },
    ],
    waMessage:
      'Hola, necesito abogado para un control de detención en Copiapó. La situación es:',
  },

  documents: {
    h2: 'Qué necesitamos saber para actuar de inmediato',
    intro:
      'Cuando nos escribas por una detención, estos datos nos permiten movernos rápido. Si no los tienes todos, avísanos igual.',
    items: [
      'Nombre completo y RUT de la persona detenida',
      'Unidad policial donde se encuentra: comisaría de Carabineros o cuartel de la PDI',
      'Hora aproximada en que ocurrió la detención',
      'Delito o motivo que se le imputa, según lo que informó la policía',
      'Nombre del fiscal o del tribunal, si ya te lo comunicaron',
      'Cualquier documento entregado por la policía: acta de detención o citación',
    ],
    fallbackNote:
      'Si no tienes todos estos datos, escríbenos igual: lo urgente es avisarnos rápido. El resto lo reunimos nosotros al tomar contacto con la unidad policial y la Fiscalía.',
  },

  lawyer: {
    h2: 'Quién comparece · en tu control · de detención',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de control de detención. La situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para revisar el parte policial y detectar detenciones mal practicadas.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · controles de detención · en Copiapó',
    intro:
      'Selección anonimizada de controles de detención asumidos por el estudio. Datos modificados para proteger la confidencialidad. Resultados reales.',
    cases: [
      {
        date: 'Dic 2024',
        type: 'Detención ilegal · plazo de 24 h vencido',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Detención declarada ilegal',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Control de detención · robo en lugar habitado',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Firma mensual en lugar de prisión preventiva',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Ampliación de detención · Ley 20.000',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Oposición acogida · sin ampliación del plazo',
        placeholder: true,
      },
      {
        date: 'May 2024',
        type: 'Control de detención · lesiones',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Libertad con arraigo nacional',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el control de detención · en Copiapó',
    intro:
      'Si detuvieron a alguien ahora mismo, escríbenos por WhatsApp: respondemos en minutos a cualquier hora.',
    items: [
      {
        q: '¿Cuánto tiempo puede estar detenida una persona antes del control?',
        a: 'Por regla general, un máximo de 24 horas. El Art. 131 del Código Procesal Penal obliga a Carabineros o la PDI a poner al detenido a disposición del Juzgado de Garantía dentro de ese plazo. El fiscal puede pedir, en la propia audiencia, ampliar la detención hasta por tres días para reunir antecedentes; nos oponemos cuando esa ampliación no tiene fundamento.',
      },
      {
        q: '¿Qué pasa en la audiencia de control de detención?',
        a: 'El juez de garantía revisa si la detención fue legal, el fiscal expone los cargos y puede formalizar la investigación, y se discuten las medidas cautelares. Al final, el detenido puede quedar en libertad, con una cautelar —firma periódica, arraigo, prohibición de acercarse— o en prisión preventiva. Es la audiencia que marca el rumbo de toda la causa.',
      },
      {
        q: '¿Puede quedar en libertad en el control de detención?',
        a: 'Sí. Si la detención fue ilegal, si el delito no justifica medidas o si la defensa logra que el juez aplique una cautelar más leve, la persona puede salir en libertad ese mismo día. Por eso llegar con defensor preparado a la audiencia de las 24 horas cambia el resultado en la mayoría de los casos.',
      },
      {
        q: '¿Qué es la prisión preventiva y cuándo se aplica?',
        a: 'Es la medida cautelar más grave: mantiene a la persona privada de libertad mientras dura la investigación. Solo procede cuando el juez estima que es indispensable para la seguridad de la sociedad o de la víctima, o por riesgo de fuga. Es excepcional: argumentamos contra ella y por la cautelar menos gravosa que admita el caso.',
      },
      {
        q: 'Detuvieron a un familiar de noche, ¿qué hago ahora?',
        a: 'Escríbenos por WhatsApp de inmediato: atendemos detenciones 24/7. No dejes que firme ninguna declaración sin abogado presente. Anota el nombre de la unidad policial, la hora de la detención y, si lo conoces, el fiscal a cargo. Con esos datos coordinamos la comparecencia al control de detención de las próximas 24 horas.',
      },
      {
        q: '¿Sirve un abogado particular si igual está la Defensoría Penal Pública?',
        a: 'La Defensoría Penal Pública asume el control de detención si no hay defensor particular y hace bien su trabajo. La diferencia de una defensa particular está en la preparación previa a la audiencia: tener tiempo para conocer el caso, hablar con la familia y construir el argumento de legalidad y de cautelar antes de entrar a la sala.',
      },
      {
        q: '¿Qué pasa si la detención fue ilegal?',
        a: 'Si la policía no respetó el plazo de 24 horas, detuvo sin flagrancia ni orden judicial, o no informó los derechos del detenido, pedimos al juez que declare ilegal la detención. Esto no siempre cierra la causa, pero puede dejar fuera prueba mal obtenida y reforzar toda la defensa posterior.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Detuvieron a alguien · llámanos ahora',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. El control de detención ocurre dentro de 24 horas: cada hora que pasa cuenta.',
    waMessage:
      'URGENTE. Necesito abogado para un control de detención en Copiapó. La situación es:',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Puedes escribirnos sin dar tu nombre completo si prefieres.',
    relatedServices: [
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'La estrategia completa de defensa, desde el control de detención hasta el cierre del caso.',
      },
      {
        href: '/derecho-penal/resguardo-de-derechos',
        title: 'Resguardo de derechos',
        body: 'Garantías procesales del imputado, paso a paso. Anti-abuso policial y derechos del Art. 93 CPP.',
      },
      {
        href: '/derecho-penal/querellas',
        title: 'Querellas y víctimas',
        body: 'Si eres víctima y quieres ejercer querella particular para presionar la investigación.',
      },
    ],
  },
};
