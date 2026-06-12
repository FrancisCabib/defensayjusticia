import {
  Gavel,
  HeartHandshake,
  Siren,
  MessageCircle,
  CalendarCheck,
  Microscope,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina pionera del área Penal (FORMATO_SUBPAGINAS_PENAL.md §9).
 *
 * Reemplaza la antigua /defensa-de-victimas-o-imputados/ de WP con copy 100%
 * penal, schema completo y splitter por audiencia. Funciona como template
 * validado antes de replicar las otras 10 subpáginas.
 *
 * Inputs pendientes del cliente marcados con [REEMPLAZAR: ...].
 */
export const defensaActiva: PenalSubpageConfig = {
  slug: 'defensa-activa',
  url: '/derecho-penal/defensa-activa',
  oldUrl: '/defensa-de-victimas-o-imputados',

  variants: {
    subpageType: 'defense-approach',
    audience: 'both',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Defensa Penal Activa 24/7 en Copiapó | Defensa y Justicia',
    description:
      'Defensa penal activa en Copiapó: control de detención, investigación paralela y salidas alternativas. Atención 24/7 por WhatsApp. Apoyo investigativo de ex PDI.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Defensa activa',
    titlePlain: 'Abogado penalista en Copiapó',
    titleAccent: 'Defensa activa',
    titleEnd: 'desde el día 1',
    subhead:
      'Si te detuvieron, te están investigando o ya fuiste condenado, cada hora que pasa sin defensa es prueba que se pierde y derechos que se renuncian sin querer. Litigamos en el Juzgado de Garantía y Tribunal Oral en lo Penal de Copiapó con apoyo investigativo de un ex detective de la PDI.\n\nAtendemos detenciones por WhatsApp a cualquier hora. Para consultas no urgentes agendamos dentro de 48 horas hábiles.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Apoyo ex PDI · 20+ años',
      '<2 h en control detención',
    ],
    waMessage:
      'URGENTE. Necesito un abogado penalista en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es una defensa penal activa',
    body:
      'Una **defensa penal activa** es la estrategia técnica que se construye desde el momento de la detención o formalización, sin esperar a reaccionar. Está regulada en el Código Procesal Penal (Ley 19.696), que reconoce el derecho a defensa técnica desde el primer acto del procedimiento. En Copiapó significa comparecer ante el Juzgado de Garantía dentro de las 24 horas siguientes a la detención, levantar investigación propia, controlar la prueba de la Fiscalía y negociar salidas alternativas cuando convienen — o ir a juicio oral si la defensa lo amerita.',
    sourceLink: {
      label: 'Código Procesal Penal · Ley 19.696 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=176595',
    },
  },

  audienceSplitter: {
    h2: 'Cuéntanos qué pasó · te respondemos · según tu caso',
    intro:
      'Cada situación se aborda distinto. Elige la que mejor describe tu caso y te contactamos por WhatsApp con un mensaje pre-poblado para esa situación.',
    cards: [
      {
        icon: Gavel,
        audience: 'imputado',
        title: 'Eres el imputado, acusado o condenado',
        body: 'Te detuvieron, te formalizaron o ya tienes sentencia. Necesitas estrategia inmediata para audiencias, cautelares o recursos.',
        ctaLabel: 'Hablar de mi caso por WhatsApp',
        waMessage:
          'Hola, soy imputado/acusado en una causa penal en Copiapó y necesito defensa.',
        detailLink: {
          label: 'Ver Resguardo de Derechos',
          href: '/derecho-penal/resguardo-de-derechos',
        },
        accent: 'gold',
      },
      {
        icon: HeartHandshake,
        audience: 'victima',
        title: 'Eres víctima de un delito',
        body: 'Fuiste víctima y quieres asegurar reparación, ejercer querellante particular o presionar la investigación de la Fiscalía.',
        ctaLabel: 'Quiero presentar querella',
        waMessage:
          'Hola, fui víctima de un delito en Copiapó y quiero ejercer querella particular.',
        detailLink: {
          label: 'Ver Querellas y Víctimas',
          href: '/derecho-penal/querellas',
        },
        accent: 'slate',
      },
      {
        icon: Siren,
        audience: 'familia',
        title: 'Detuvieron a un familiar',
        body: 'Carabineros o PDI detuvieron a alguien cercano. Las próximas horas son críticas. Atendemos esta llamada 24/7.',
        ctaLabel: 'Llamar AHORA',
        waMessage:
          'URGENTE. Detuvieron a un familiar en Copiapó. Necesito abogado AHORA.',
        detailLink: {
          label: 'Ver Control de Detención',
          href: '/derecho-penal/control-de-detencion',
        },
        accent: 'urgent',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos del proceso penal · que tienes · que conocer',
    intro:
      'Estos son los plazos críticos que pueden definir el resultado del caso. Llegar tarde a uno tiene consecuencias irreversibles. Todos están fijados por el Código Procesal Penal de Chile.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención policial',
        whatHappens:
          'Audiencia de control de detención en el Juzgado de Garantía. Se discute legalidad de la detención y medidas cautelares.',
        whatWeDo:
          'Comparecemos en <2h y argumentamos legalidad / medida más leve.',
      },
      {
        plazo: 'Hasta 30 días',
        from: 'Desde la formalización (ampliable)',
        whatHappens:
          'Plazo inicial de investigación. La Fiscalía recolecta prueba y diligencias.',
        whatWeDo:
          'Levantamos investigación paralela con apoyo de nuestro ex detective PDI.',
      },
      {
        plazo: '6 meses',
        from: 'Desde la formalización',
        whatHappens:
          'Plazo total ordinario de investigación (prorrogable hasta 24 meses por causa de mayor gravedad).',
        whatWeDo:
          'Forzamos cierre cuando conviene; objetamos diligencias mal tomadas.',
      },
      {
        plazo: '15 días',
        from: 'Desde la acusación',
        whatHappens:
          'Plazo para presentar contestación y ofrecer prueba propia de la defensa.',
        whatWeDo:
          'Preparamos teoría del caso, peritos privados y testigos.',
      },
      {
        plazo: '10 días',
        from: 'Desde la sentencia',
        whatHappens:
          'Plazo para recursos de nulidad o apelación según la instancia.',
        whatWeDo:
          'Evaluamos vicios y presentamos recurso cuando hay error de derecho.',
      },
    ],
  },

  process: {
    h2: 'Cómo trabajamos · tu defensa penal · en Copiapó',
    intro:
      'Seis pasos, sin tecnicismos. Sabes qué pasa, qué necesitamos de ti y qué esperar al final de cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Hoy · cualquier hora',
        what: 'Recibimos tu WhatsApp o llamada. Te decimos qué hacer en los próximos 30 minutos sin cobrar.',
        receive: 'Claridad inmediata sobre tu situación.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Día 1 · primeras 24 h',
        what: 'Comparecemos en el control de detención o en la primera audiencia. Discutimos cautelares y legalidad.',
        receive: 'Tu primera audiencia con defensor presente.',
        icon: CalendarCheck,
      },
      {
        num: '03',
        when: 'Día 7-30',
        what: 'Investigación paralela con ex PDI. Detectamos vicios de cadena de custodia y diligencias mal tomadas.',
        receive: 'Informe técnico con la teoría de la defensa.',
        icon: Microscope,
      },
      {
        num: '04',
        when: 'Mes 1-6',
        what: 'Negociamos salidas alternativas (suspensión condicional, acuerdo reparatorio) si convienen al caso.',
        receive: 'Decisión informada con números encima.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Mes 6-12',
        what: 'Juicio oral con preparación de testigos, peritos y declaración tuya si corresponde.',
        receive: 'Defensa técnica frente al Tribunal Oral.',
        icon: Gavel,
      },
      {
        num: '06',
        when: 'Al cierre',
        what: 'Evaluamos recursos de nulidad o apelación. Te explicamos cumplimiento o reinserción.',
        receive: 'Documento de cierre + acompañamiento posterior.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero empezar mi defensa penal en Copiapó. ¿Cómo procedemos?',
  },

  // Bloque 6 omitido — defense-approach no muestra checklist de documentos.

  lawyer: {
    h2: 'Tu defensor · en este caso',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de defensa activa. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal. Eso nos permite anticipar la prueba de la Fiscalía, no solo reaccionar a ella.',
  },

  resolvedCases: {
    h2: 'Resultados reales obtenidos en · Copiapó · y Atacama',
    intro:
      'Selección anonimizada de casos cerrados con defensa activa. Datos modificados para proteger confidencialidad. Resultados reales.',
    cases: [
      {
        date: 'Ago 2024',
        type: 'Defensa Ley 20.000 microtráfico',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Suspensión condicional · sin antecedentes previos',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Robo con intimidación · imputado',
        venue: 'Tribunal Oral en lo Penal Copiapó',
        outcome: 'Absolución por impugnación de prueba',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Cuasidelito de lesiones · accidente vial',
        venue: 'Procedimiento abreviado',
        outcome: 'Acuerdo reparatorio · sin pena efectiva',
        placeholder: true,
      },
      {
        date: 'Ene 2024',
        type: 'Querella víctima de estafa',
        venue: 'Recuperación vía Fiscalía',
        outcome: '$9,2M reintegrados al querellante',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre defensa penal activa · en Copiapó',
    intro:
      'Si tu situación es urgente, escríbenos por WhatsApp y respondemos en minutos a cualquier hora.',
    items: [
      {
        q: '¿Por qué pagar abogado si tengo la Defensoría Penal Pública?',
        a: 'La DPP cumple un rol fundamental y para muchos casos es suficiente. Una defensa particular marca diferencia cuando: (a) el caso es complejo o de alto impacto, (b) quieres defensor de tu elección desde el primer minuto, (c) la DPP local está sobrecargada y tu causa avanza lento, o (d) necesitas peritos privados (mecánicos, psicológicos, contables) que la DPP no puede costear.',
      },
      {
        q: '¿Lo que les cuento queda 100% reservado?',
        a: 'Sí. Todo lo conversado queda amparado por secreto profesional y no puede ser usado en tu contra. Si prefieres, puedes empezar la consulta por WhatsApp sin dar tu nombre completo y nosotros te respondemos igual.',
      },
      {
        q: '¿Cuánto cuesta una defensa penal con ustedes?',
        a: 'Pactamos honorario fijo por etapa procesal (investigación, preparación de juicio, juicio oral). Te entregamos el detalle por escrito antes de empezar. No cobramos por audiencia ni por hora. En la primera reunión (sin compromiso) te decimos un rango realista según la complejidad.',
      },
      {
        q: 'Detuvieron a un familiar, ¿qué hago en los próximos 30 minutos?',
        a: '1) No firmes ninguna declaración sin abogado presente. 2) Anota nombre del fiscal y unidad policial donde está la persona. 3) Escríbenos por WhatsApp con esos datos. 4) Te decimos qué pedir en la unidad y nosotros coordinamos acudir al control de detención de las próximas 24 horas.',
      },
      {
        q: '¿Pueden ayudar si ya tengo sentencia condenatoria?',
        a: 'Sí. Aunque haya sentencia firme, hay opciones: recursos de revisión, solicitudes de beneficios penitenciarios (libertad condicional, salida controlada), recálculo de penas o defensa en eventuales nuevas causas. Lo evaluamos en consulta inicial.',
      },
      {
        q: '¿Pueden defenderme si vivo fuera de Copiapó?',
        a: 'Sí, dentro de toda la Región de Atacama. Las audiencias presenciales se realizan en los tribunales de Copiapó pero las reuniones contigo pueden ser por videollamada. Si vives fuera de Atacama, te derivamos a colegas de confianza en tu jurisdicción.',
      },
      {
        q: '¿Cuánto demora todo el proceso penal?',
        a: 'Depende del delito y la complejidad. Como referencia: causas con salida alternativa (suspensión condicional o acuerdo reparatorio) se resuelven en 2-6 meses. Causas que van a juicio oral demoran entre 8 y 18 meses desde la formalización. En cada audiencia te decimos en cuánto está la siguiente.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos hoy · 100% reservado',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Para consultas no urgentes, agendamos dentro de 48 horas hábiles.',
    waMessage:
      'Hola, necesito agendar una consulta urgente con un abogado penalista en Copiapó.',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Puedes contactarnos sin dar tu nombre completo si prefieres.',
    relatedServices: [
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si detuvieron a alguien en las últimas 24 horas. La primera audiencia define el rumbo del caso.',
      },
      {
        href: '/derecho-penal/querellas',
        title: 'Querellas y víctimas',
        body: 'Si fuiste víctima y quieres ejercer querella particular para presionar la investigación.',
      },
      {
        href: '/derecho-penal/resguardo-de-derechos',
        title: 'Resguardo de tus derechos',
        body: 'Garantías procesales del imputado, paso a paso. Anti-abuso policial y derechos en sede.',
      },
    ],
  },
};
