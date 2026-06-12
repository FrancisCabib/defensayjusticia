import {
  Siren,
  AlertOctagon,
  CalendarCheck,
  MessageCircle,
  Gavel,
  Microscope,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Delitos de la Ley de Tránsito.
 *
 * Reemplaza /delitos-de-la-ley-de-transito/ del WP. Alcance: cuasidelitos,
 * atropello con fuga y Ley Emilia. El manejo en estado de ebriedad puro tiene
 * su propia subpágina (/derecho-penal/manejo-en-estado-de-ebriedad).
 * subpageType: specific-crime. Inputs del cliente marcados con [REEMPLAZAR: ...].
 */
export const delitosDeLaLeyDeTransito: PenalSubpageConfig = {
  slug: 'delitos-de-la-ley-de-transito',
  url: '/derecho-penal/delitos-de-la-ley-de-transito',
  oldUrl: '/delitos-de-la-ley-de-transito',

  variants: {
    subpageType: 'specific-crime',
    audience: 'imputado',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Delitos Ley de Tránsito en Copiapó | Defensa y Justicia',
    description:
      'Defensa penal en delitos de la Ley de Tránsito en Copiapó: cuasidelitos, atropello con fuga, Ley Emilia y negativa al alcotest. Atención 24/7 por WhatsApp.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Delitos de la Ley de Tránsito',
    titlePlain: 'Defensa penal en',
    titleAccent: 'delitos de la Ley de Tránsito',
    titleEnd: 'en Copiapó',
    subhead:
      'Un accidente con lesionados o fallecidos, un atropello con fuga o la negativa al alcotest pueden convertir un hecho de tránsito en una causa penal con pena de cárcel. La defensa técnica desde el día 1 —con pericias mecánicas propias— cambia el resultado.\n\nAtendemos detenciones 24/7. Si causaste un accidente o te citaron, no declares sin abogado: la primera versión define la imputación.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Pericias mecánicas propias',
      'Apoyo ex PDI · 20+ años',
    ],
    waMessage:
      'Hola, tengo una causa por un delito de la Ley de Tránsito en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son los delitos de la Ley de Tránsito',
    body:
      'Los **delitos de la Ley de Tránsito** son los hechos de conducción con consecuencias penales, regulados en la **Ley 18.290 (Ley de Tránsito)** y en el **Código Penal**. Incluyen el **cuasidelito de homicidio o de lesiones** por accidente (arts. 490 a 492 CP), la **fuga del lugar del accidente** y el **manejo en estado de ebriedad** —agravado por la **Ley 20.770, "Ley Emilia"**, cuando hay resultado de muerte o lesiones graves—. Se tramitan ante el Juzgado de Garantía de Copiapó.',
    sourceLink: {
      label: 'Ley 18.290 de Tránsito (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=29708',
    },
  },

  audienceSplitter: {
    h2: 'Tu situación de tránsito · define · tu defensa',
    intro:
      'Cada hecho de tránsito se aborda distinto. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo para ese caso.',
    cards: [
      {
        icon: Siren,
        audience: 'imputado',
        title: 'Te detuvieron tras un accidente',
        body: 'Te detuvieron después de un accidente o de un control. Hay un control de detención dentro de 24 horas y la prueba se levanta ahora.',
        ctaLabel: 'Hablar AHORA por WhatsApp',
        waMessage:
          'URGENTE. Me detuvieron tras un accidente de tránsito en Copiapó y necesito defensor.',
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
        body: 'Hubo lesionados o fallecidos en el accidente. Puede aplicar la Ley Emilia: la defensa técnica desde el día 1 es decisiva.',
        ctaLabel: 'Necesito defensa',
        waMessage:
          'Hola, causé un accidente de tránsito con lesionados en Copiapó y necesito defensa penal.',
        accent: 'gold',
      },
      {
        icon: CalendarCheck,
        audience: 'imputado',
        title: 'Te citaron o te investigan',
        body: 'Te llegó una citación de la Fiscalía o del tribunal por un hecho de tránsito. Lo que declares sin abogado puede usarse en tu contra.',
        ctaLabel: 'Preparar mi declaración',
        waMessage:
          'Hola, me citaron a declarar por un delito de tránsito en Copiapó y necesito asesoría.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos de una causa · por un delito · de tránsito',
    intro:
      'Estos son los plazos que definen el resultado. La prueba del accidente se levanta en las primeras horas y luego se pierde.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención policial',
        whatHappens:
          'Control de detención en el Juzgado de Garantía. Se revisa la legalidad de la detención y las cautelares.',
        whatWeDo:
          'Comparecemos en menos de 2 horas y discutimos legalidad y la cautelar más leve.',
      },
      {
        plazo: 'En el sitio',
        from: 'Pericias del accidente',
        whatHappens:
          'La prueba del accidente —posición de vehículos, frenadas, peritaje mecánico— se levanta en las primeras horas y luego se pierde.',
        whatWeDo:
          'Coordinamos peritos mecánicos propios para no depender solo del informe policial.',
      },
      {
        plazo: 'Hasta 2 años',
        from: 'Desde la formalización',
        whatHappens:
          'Plazo de la investigación. La Fiscalía reúne peritajes, declaraciones y antecedentes médicos.',
        whatWeDo:
          'Levantamos investigación paralela y ofrecemos pericias propias cuando corresponde.',
      },
      {
        plazo: 'Durante la investigación',
        from: 'Para salidas alternativas',
        whatHappens:
          'En cuasidelitos sin Ley Emilia procede la suspensión condicional o el acuerdo reparatorio.',
        whatWeDo:
          'Negociamos la salida que evita la pena efectiva cuando es viable.',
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
      h3: 'Penas de referencia · delitos de la Ley de Tránsito',
      rows: [
        {
          figure: 'Cuasidelito de lesiones',
          baseSentence:
            'Presidio menor en su grado mínimo, multa y suspensión de licencia',
          aggravators: 'Ebriedad, fuga del lugar del accidente',
          mitigators: 'Concausa de la víctima, irreprochable conducta',
        },
        {
          figure: 'Cuasidelito de homicidio',
          baseSentence:
            'Presidio menor en sus grados mínimo a medio (61 días a 3 años)',
          aggravators: 'Ebriedad, exceso de velocidad',
          mitigators: 'Reparación, colaboración con la investigación',
        },
        {
          figure: 'Fuga del lugar del accidente',
          baseSentence:
            'Presidio menor + inhabilitación para conducir (Ley Emilia)',
          aggravators: 'Resultado de muerte o lesiones graves',
          mitigators: 'Auxilio posterior a la víctima',
        },
        {
          figure: 'Manejo en ebriedad con resultado de muerte',
          baseSentence:
            'Presidio menor en su grado máximo, con 1 año de cumplimiento efectivo mínimo (Ley Emilia)',
          aggravators: 'Reincidencia, fuga del lugar',
          mitigators: 'Atenuantes muy calificadas',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo defendemos · tu causa de tránsito · paso a paso',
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
        what: 'Comparecemos en el control de detención o la primera audiencia. Discutimos legalidad y medidas cautelares.',
        receive: 'Tu primera audiencia con defensor presente.',
        icon: Gavel,
      },
      {
        num: '03',
        when: 'Primeras semanas',
        what: 'Coordinamos peritos mecánicos propios y reconstruimos el accidente. Detectamos errores en el informe policial.',
        receive: 'Pericia técnica que respalda tu versión.',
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
      'Hola, quiero empezar la defensa de mi causa por un delito de tránsito en Copiapó.',
  },

  documents: {
    h2: 'Qué necesitamos para preparar tu defensa',
    intro:
      'Estos antecedentes nos permiten reconstruir el accidente y armar tu defensa. La prueba del sitio se pierde rápido.',
    items: [
      'Parte policial del accidente y acta de detención, si los tienes',
      'Copia del alcotest, alcoholemia o narcotest, si te los practicaron',
      'Fotos del lugar, de los vehículos y de los daños',
      'Datos de testigos y de otros conductores involucrados',
      'Tu licencia de conducir y los documentos del vehículo',
      'Número de causa (RUC / RIT) y nombre del fiscal, si la causa ya está abierta',
    ],
    fallbackNote:
      'La pericia del accidente es prueba que se pierde rápido. Si no tienes los documentos, los reunimos con diligencias y peritos propios.',
  },

  lawyer: {
    h2: 'Tu defensor · en delitos de tránsito',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de delitos de la Ley de Tránsito. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para coordinar peritajes mecánicos y reconstruir la dinámica del accidente.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · delitos de tránsito · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Sep 2024',
        type: 'Cuasidelito de lesiones · accidente vial',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Acuerdo reparatorio · sin pena efectiva',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Cuasidelito de homicidio · imputado',
        venue: 'Tribunal Oral en lo Penal Copiapó',
        outcome: 'Absolución por concausa de la víctima',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Fuga del lugar del accidente',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Suspensión condicional del procedimiento',
        placeholder: true,
      },
      {
        date: 'Dic 2023',
        type: 'Cuasidelito con resultado de lesiones',
        venue: 'Procedimiento abreviado',
        outcome: 'Pena rebajada · sin cumplimiento efectivo',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre delitos de tránsito · en Copiapó',
    intro:
      'Si te detuvieron o causaste un accidente ahora mismo, escríbenos por WhatsApp y respondemos en minutos.',
    items: [
      {
        q: '¿Cuándo un accidente de tránsito se transforma en delito?',
        a: 'Un accidente pasa a ser causa penal cuando hay un resultado lesivo atribuible a la imprudencia del conductor: lesiones o muerte (cuasidelito), o cuando concurre manejo en estado de ebriedad, fuga del lugar o negativa al alcotest. Un choque con solo daños materiales suele resolverse por la vía civil y de seguros. La frontera la marca el resultado y la conducta del conductor.',
      },
      {
        q: '¿Qué es la Ley Emilia y cuándo se aplica?',
        a: 'La Ley 20.770, conocida como Ley Emilia, endureció las sanciones de tránsito. Se aplica cuando se conduce en estado de ebriedad y se causa la muerte o lesiones graves gravísimas: en ese caso fija una pena con un año de cumplimiento efectivo mínimo, sin que ese primer año pueda sustituirse. También sanciona como delito autónomo la fuga del lugar del accidente y la negativa injustificada a los exámenes.',
      },
      {
        q: '¿Qué pasa si me fui del lugar del accidente?',
        a: 'La fuga del lugar del accidente es un delito autónomo introducido por la Ley Emilia, independiente de quién haya causado el choque. La ley exige detenerse, identificarse y prestar ayuda. Irse agrava la situación e impide invocar atenuantes. Si ya ocurrió, lo mejor es regularizar la situación con asesoría: hay formas de morigerar el efecto, pero hay que actuar rápido.',
      },
      {
        q: '¿Sirve impugnar el peritaje del accidente?',
        a: 'Sí, y muchas veces es la clave de la defensa. El informe policial sobre velocidad, posición de los vehículos y punto de impacto es interpretable y puede contener errores. Con un perito mecánico propio se puede demostrar una concausa de la víctima, una falla mecánica o una dinámica distinta a la que afirma la Fiscalía. Por eso conviene fijar la prueba del sitio cuanto antes.',
      },
      {
        q: '¿Puedo perder mi licencia por una causa de tránsito?',
        a: 'Sí. La suspensión o cancelación de la licencia es una sanción frecuente en los delitos de tránsito, e incluso puede decretarse como medida mientras dura la causa. Para un conductor profesional eso significa quedarse sin trabajo. Parte de la defensa es discutir el alcance y la duración de esa suspensión.',
      },
      {
        q: 'Causé un accidente con lesionados, ¿voy preso?',
        a: 'No necesariamente. En los cuasidelitos de lesiones sin agravantes suele ser posible una salida alternativa —suspensión condicional o acuerdo reparatorio— que evita la pena efectiva. La situación se complica si hubo ebriedad, fuga o un resultado de muerte, donde puede aplicar la Ley Emilia. Cada caso depende de la prueba: por eso la defensa técnica desde el día 1 es decisiva.',
      },
      {
        q: '¿Cuánto cobran por una defensa en un delito de tránsito?',
        a: 'Pactamos un honorario fijo por etapa procesal, informado por escrito antes de empezar, e incluimos en el presupuesto los peritajes mecánicos cuando el caso los requiere. No cobramos por audiencia. La primera reunión es sin compromiso y ahí te damos un rango realista según la gravedad del hecho.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos hoy · sin compromiso',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Para consultas no urgentes, agendamos dentro de 48 horas hábiles.',
    waMessage:
      'Hola, necesito defensa por un delito de la Ley de Tránsito en Copiapó.',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Puedes contactarnos sin dar tu nombre completo si prefieres.',
    relatedServices: [
      {
        href: '/derecho-penal/manejo-en-estado-de-ebriedad',
        title: 'Manejo en estado de ebriedad',
        body: 'Si el caso es por conducir con alcohol: impugnación de alcotest y defensa de tu licencia.',
      },
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si te detuvieron tras el accidente. La audiencia de las 24 horas define el rumbo.',
      },
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'La estrategia completa de defensa, desde el control de detención hasta el cierre.',
      },
    ],
  },
};
