import {
  Gavel,
  HeartHandshake,
  Building2,
  MessageCircle,
  Microscope,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Delitos contra la propiedad.
 *
 * Reemplaza /delitos-contra-la-propiedad/ del WP. subpageType: specific-crime
 * → muestra Bloque 6 (Documents) y tabla de penas (sentenceTable).
 * Inputs pendientes del cliente marcados con [REEMPLAZAR: ...].
 */
export const delitosContraLaPropiedad: PenalSubpageConfig = {
  slug: 'delitos-contra-la-propiedad',
  url: '/derecho-penal/delitos-contra-la-propiedad',
  oldUrl: '/delitos-contra-la-propiedad',

  variants: {
    subpageType: 'specific-crime',
    audience: 'both',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Robo, Hurto y Estafa en Copiapó | Defensa y Justicia',
    description:
      'Defensa y querella en delitos contra la propiedad en Copiapó: robo, hurto, estafa, receptación y apropiación indebida. Atención 24/7 por WhatsApp.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Delitos contra la propiedad',
    titlePlain: 'Abogado en',
    titleAccent: 'delitos contra la propiedad',
    titleEnd: 'en Copiapó',
    subhead:
      'Robo, hurto, estafa, receptación o apropiación indebida: tanto si te detuvieron como imputado como si fuiste víctima, la defensa o la querella tempranas cambian el resultado. Muchas de estas causas se resuelven con salidas alternativas durante la investigación, antes de llegar a juicio.\n\nAtendemos detenciones por flagrancia 24/7. Para denuncias y querellas, agendamos dentro de 48 horas hábiles.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Imputados y víctimas',
      'Apoyo ex PDI · 20+ años',
    ],
    waMessage:
      'Hola, tengo un caso de delito contra la propiedad en Copiapó (robo, hurto o estafa). Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son los delitos contra la propiedad',
    body:
      'Los **delitos contra la propiedad** son las figuras tipificadas en los **artículos 432 a 489 del Código Penal chileno**. Incluyen el **hurto** (apropiación sin violencia), el **robo con fuerza en las cosas**, el **robo con violencia o intimidación** —la pena más alta del catálogo—, la **estafa y otras defraudaciones** y la **apropiación indebida**. En Copiapó se tramitan ante el Juzgado de Garantía y, según su gravedad, ante el Tribunal Oral en lo Penal.',
    sourceLink: {
      label: 'Código Penal · Delitos contra la propiedad (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=1984',
    },
  },

  audienceSplitter: {
    h2: 'Tu situación define · la estrategia · que usamos',
    intro:
      'Estos delitos se abordan distinto según tu rol. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo para ese caso.',
    cards: [
      {
        icon: Gavel,
        audience: 'imputado',
        title: 'Te detuvieron o te imputan',
        body: 'Te detuvieron por hurto, robo o estafa, o te citaron como imputado. Aún hay margen para un acuerdo reparatorio o una salida alternativa.',
        ctaLabel: 'Necesito defensa',
        waMessage:
          'Hola, soy imputado por un delito contra la propiedad en Copiapó y necesito defensa.',
        detailLink: {
          label: 'Ver Defensa activa',
          href: '/derecho-penal/defensa-activa',
        },
        accent: 'gold',
      },
      {
        icon: HeartHandshake,
        audience: 'victima',
        title: 'Fuiste víctima de un robo o estafa',
        body: 'Te robaron, te estafaron o te defraudaron. La querella particular acelera la investigación y la recuperación de lo perdido.',
        ctaLabel: 'Quiero querellarme',
        waMessage:
          'Hola, fui víctima de un delito contra la propiedad en Copiapó y quiero presentar una querella.',
        detailLink: {
          label: 'Ver Querellas y víctimas',
          href: '/derecho-penal/querellas',
        },
        accent: 'slate',
      },
      {
        icon: Building2,
        audience: 'victima',
        title: 'Tu empresa sufrió un fraude',
        body: 'Apropiación indebida, fraude interno o cheques sin fondos. Combinamos la querella penal con la acción civil de recuperación.',
        ctaLabel: 'Asesoría para mi empresa',
        waMessage:
          'Hola, mi empresa en Copiapó sufrió un fraude o apropiación indebida y necesito asesoría.',
        accent: 'gold',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos del proceso · por un delito · contra la propiedad',
    intro:
      'Estos son los plazos que marcan el rumbo de la causa. Llegar tarde a uno de ellos tiene consecuencias difíciles de revertir.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención por flagrancia',
        whatHappens:
          'Robos y hurtos suelen detectarse en flagrancia. Control de detención en el Juzgado de Garantía dentro de 24 horas.',
        whatWeDo:
          'Comparecemos en menos de 2 horas y discutimos la legalidad de la detención y las cautelares.',
      },
      {
        plazo: 'Hasta 2 años',
        from: 'Desde la formalización',
        whatHappens:
          'Plazo de la investigación. La Fiscalía reúne prueba: peritajes, cámaras, testigos, cadena de custodia.',
        whatWeDo:
          'Levantamos investigación paralela con apoyo de ex PDI y buscamos salidas alternativas cuando convienen.',
      },
      {
        plazo: 'Durante la investigación',
        from: 'Para un acuerdo reparatorio',
        whatHappens:
          'En varios delitos de propiedad procede el acuerdo reparatorio: se repara el daño y se extingue la acción penal.',
        whatWeDo:
          'Negociamos un acuerdo reparatorio cuando es la mejor salida para el caso.',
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
      h3: 'Penas de referencia · delitos contra la propiedad',
      rows: [
        {
          figure: 'Hurto',
          baseSentence:
            'Presidio menor (61 días a 5 años), según el valor de lo hurtado',
          aggravators: 'Reincidencia, abuso de confianza',
          mitigators: 'Irreprochable conducta anterior, reparación del daño',
        },
        {
          figure: 'Robo con fuerza en lugar habitado',
          baseSentence:
            'Presidio mayor en su grado mínimo (5 años y 1 día a 10 años)',
          aggravators: 'Actuar en banda, nocturnidad',
          mitigators: 'Colaboración sustancial, reparación',
        },
        {
          figure: 'Robo con violencia o intimidación',
          baseSentence:
            'Presidio mayor, grados mínimo a máximo (5 años y 1 día a 20 años)',
          aggravators: 'Uso de armas, lesiones a la víctima',
          mitigators: 'Cooperación eficaz, irreprochable conducta',
        },
        {
          figure: 'Estafa y defraudaciones',
          baseSentence: 'Presidio menor + multa, según el monto defraudado',
          aggravators: 'Pluralidad de víctimas, monto elevado',
          mitigators: 'Restitución de lo defraudado',
        },
        {
          figure: 'Receptación',
          baseSentence: 'Presidio menor + multa',
          aggravators: 'Carácter habitual, reincidencia',
          mitigators: 'Desconocimiento del origen, colaboración',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo defendemos · tu caso de propiedad · paso a paso',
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
        when: 'Semanas 1-8',
        what: 'Revisamos la prueba: peritajes, cámaras y cadena de custodia. Levantamos investigación propia con apoyo de ex PDI.',
        receive: 'Informe con la teoría de tu defensa o de tu querella.',
        icon: Microscope,
      },
      {
        num: '04',
        when: 'Mes 1-6',
        what: 'Negociamos acuerdo reparatorio o suspensión condicional cuando convienen, o preparamos el juicio.',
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
      'Hola, quiero empezar la defensa o querella de mi caso de delito contra la propiedad en Copiapó.',
  },

  documents: {
    h2: 'Qué necesitamos para preparar tu caso',
    intro:
      'Estos antecedentes nos permiten armar tu defensa o tu querella. Sirve tanto si eres imputado como víctima.',
    items: [
      'Parte policial, acta de detención o citación, si los tienes',
      'Relato de los hechos con fecha, hora y lugar',
      'Boletas, facturas, escrituras o documentos del bien afectado',
      'Fotos, registros de cámaras de seguridad o capturas de mensajes',
      'Datos de testigos que presenciaron los hechos',
      'Número de causa (RUC / RIT) y nombre del fiscal, si la causa ya está abierta',
    ],
    fallbackNote:
      'No necesitas tenerlo todo desde el inicio. Si faltan documentos, los reunimos mediante diligencias durante la investigación.',
  },

  lawyer: {
    h2: 'Tu defensor · en delitos contra la propiedad',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de delitos contra la propiedad. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para revisar peritajes, cadenas de custodia y registros de cámaras.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · delitos de propiedad · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Oct 2024',
        type: 'Robo con intimidación · imputado',
        venue: 'Tribunal Oral en lo Penal Copiapó',
        outcome: 'Absolución por impugnación de prueba',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Hurto en flagrancia · sin antecedentes',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Suspensión condicional · sin condena',
        placeholder: true,
      },
      {
        date: 'Abr 2024',
        type: 'Querella por estafa · víctima',
        venue: 'Recuperación vía Fiscalía de Copiapó',
        outcome: 'Restitución del monto defraudado',
        placeholder: true,
      },
      {
        date: 'Ene 2024',
        type: 'Apropiación indebida · empresa víctima',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Acuerdo reparatorio · fondos restituidos',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre delitos de propiedad · en Copiapó',
    intro:
      'Si te detuvieron o fuiste víctima ahora mismo, escríbenos por WhatsApp y respondemos en minutos.',
    items: [
      {
        q: '¿Cuál es la diferencia entre hurto y robo en Chile?',
        a: 'El hurto es la apropiación de una cosa ajena sin violencia, intimidación ni fuerza (Art. 446 CP); su pena depende del valor de lo sustraído. El robo siempre supone fuerza en las cosas —forzar una puerta o ventana— o violencia o intimidación sobre las personas. Esa diferencia es clave: el robo con violencia o intimidación tiene la pena más alta del catálogo de delitos contra la propiedad.',
      },
      {
        q: '¿Qué pena arriesgo por robo con intimidación?',
        a: 'El robo con violencia o intimidación se castiga con presidio mayor, en grados que van de 5 años y 1 día hasta 20 años según las circunstancias (Art. 436 CP). La pena concreta depende de si hubo armas, lesiones o reincidencia y, a tu favor, de la irreprochable conducta anterior y la cooperación. Una defensa técnica temprana puede mover el resultado dentro de ese rango de forma decisiva.',
      },
      {
        q: '¿Puedo recuperar el dinero de una estafa con una querella?',
        a: 'Sí, es una de las mejores vías. La querella particular te convierte en interviniente del proceso penal y te permite exigir la restitución de lo defraudado y la reparación del daño. La recuperación efectiva depende del monto y de la solvencia del responsable, por lo que conviene actuar rápido, antes de que los bienes se oculten o traspasen.',
      },
      {
        q: '¿La devolución de lo robado borra la pena?',
        a: 'No la borra automáticamente, pero ayuda mucho. La restitución de lo sustraído y la reparación del daño funcionan como atenuante y, en varios delitos de propiedad, abren la puerta a un acuerdo reparatorio o a una suspensión condicional que evita la condena. Cuándo y cómo se ofrece la reparación es una decisión estratégica que conviene tomar con abogado.',
      },
      {
        q: '¿Qué pasa si me detuvieron por hurto en un supermercado en Copiapó?',
        a: 'El hurto en supermercados suele detectarse en flagrancia, así que habrá un control de detención dentro de 24 horas. Según el valor de lo sustraído puede tratarse de una falta o de un simple delito. En muchos de estos casos —sobre todo sin antecedentes previos— se puede obtener una salida alternativa que evita la condena. No declares ni firmes nada sin abogado.',
      },
      {
        q: '¿Cuándo procede un acuerdo reparatorio en delitos de propiedad?',
        a: 'El acuerdo reparatorio procede en delitos que afectan bienes jurídicos disponibles, como muchos delitos contra la propiedad de menor gravedad. Consiste en que el imputado repara el daño a la víctima y, aprobado por el juez, extingue la acción penal. No procede en robos con violencia ni en delitos graves. Evaluamos en tu caso si es la mejor salida.',
      },
      {
        q: '¿Sirve denunciar un robo de monto bajo?',
        a: 'Sí. Aunque el monto sea bajo, la denuncia deja registro, activa la investigación y es indispensable para cobrar seguros o para una eventual querella. Si se acumulan varios hechos del mismo responsable, cada denuncia individual cobra fuerza. Te orientamos sobre dónde y cómo denunciar para que el trámite efectivamente avance.',
      },
      {
        q: '¿Qué hago si recibí un cheque sin fondos?',
        a: 'Un cheque sin fondos puede dar lugar a una acción penal por giro doloso de cheques, además del cobro civil. Lo primero es protestar el cheque dentro de plazo y notificar al girador. Luego se prepara la gestión judicial y, si corresponde, la querella. Reúne el cheque, el protesto y todo respaldo de la operación.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos hoy · sin compromiso',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Para denuncias y querellas, agendamos dentro de 48 horas hábiles.',
    waMessage:
      'Hola, necesito asesoría por un delito contra la propiedad en Copiapó (robo, hurto o estafa).',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Puedes contactarnos sin dar tu nombre completo si prefieres.',
    relatedServices: [
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'La estrategia completa de defensa, desde el control de detención hasta el cierre del caso.',
      },
      {
        href: '/derecho-penal/querellas',
        title: 'Querellas y víctimas',
        body: 'Si fuiste víctima de un robo o estafa y quieres querellarte para recuperar lo perdido.',
      },
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si detuvieron a alguien por flagrancia. La primera audiencia define el rumbo del caso.',
      },
    ],
  },
};
