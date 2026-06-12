import {
  HeartHandshake,
  Users,
  Banknote,
  MessageCircle,
  FileSearch,
  Gavel,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Querellas y víctimas.
 *
 * Página nueva desprendida de /defensa-de-victimas-o-imputados/ (WP). Captura el
 * intent VÍCTIMA / querellante particular, separado del intent imputado.
 *
 * subpageType: procedural-stage · audience: victima.
 * Inputs pendientes del cliente marcados con [REEMPLAZAR: ...].
 */
export const querellas: PenalSubpageConfig = {
  slug: 'querellas',
  url: '/derecho-penal/querellas',

  variants: {
    subpageType: 'procedural-stage',
    audience: 'victima',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Abogado Querellante en Copiapó | Defensa y Justicia',
    description:
      'Querella particular en Copiapó: convierte a la víctima en parte del proceso penal para proponer diligencias y exigir reparación.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Querellas y víctimas',
    titlePlain: 'Abogado',
    titleAccent: 'querellante',
    titleEnd: 'en Copiapó para víctimas de un delito',
    subhead:
      'Si fuiste víctima de un delito, la denuncia solo informa a la Fiscalía. La querella particular te convierte en parte del proceso: puedes proponer diligencias, ofrecer prueba, recurrir resoluciones y exigir la reparación del daño. En Copiapó la presentamos ante el Juzgado de Garantía competente.\n\nNo esperes a que el caso se enfríe. Mientras antes actúes, más prueba se conserva y más fuerza tiene tu querella.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Querellante particular',
      'Apoyo ex PDI · 20+ años',
    ],
    waMessage:
      'Hola, fui víctima de un delito en Copiapó y quiero presentar una querella particular. Lo que pasó es:',
  },

  quickDefinition: {
    h2: 'Qué es una querella particular',
    body:
      'Una **querella particular** es la acción penal que ejerce la víctima de un delito ante el Juzgado de Garantía, regulada en los **artículos 111 a 121 del Código Procesal Penal (Ley 19.696)**. A diferencia de la denuncia —que solo informa al Ministerio Público— la querella convierte a la víctima en **interviniente formal** del proceso, con derecho a proponer diligencias, ofrecer prueba, recurrir resoluciones y exigir reparación. En Copiapó se presenta ante el Juzgado de Garantía territorialmente competente.',
    sourceLink: {
      label: 'Código Procesal Penal · Art. 111 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=176595',
    },
  },

  audienceSplitter: {
    h2: 'Quién puede querellarse · y cómo · te ayudamos',
    intro:
      'La ley permite querellarse a la víctima y también a sus familiares directos. Elige tu situación y te escribimos por WhatsApp con un mensaje listo para ese caso.',
    cards: [
      {
        icon: HeartHandshake,
        audience: 'victima',
        title: 'Víctima directa de un delito',
        body: 'Sufriste un delito y quieres ser parte activa del proceso, no solo testigo. La querella te da voz para exigir diligencias y reparación.',
        ctaLabel: 'Quiero presentar querella',
        waMessage:
          'Hola, fui víctima directa de un delito en Copiapó y quiero presentar una querella particular.',
        accent: 'gold',
      },
      {
        icon: Users,
        audience: 'familia',
        title: 'Familiar de la víctima',
        body: 'Eres cónyuge, conviviente, padre, madre, hijo/a o representante legal de la víctima. La ley te permite querellarte en su nombre.',
        ctaLabel: 'Consultar mi caso',
        waMessage:
          'Hola, soy familiar de una víctima de delito en Copiapó y quiero querellarme en su nombre.',
        accent: 'slate',
      },
      {
        icon: Banknote,
        audience: 'victima',
        title: 'Víctima de estafa o fraude',
        body: 'Te estafaron, te giraron un cheque sin fondos o sufriste un fraude. La querella acelera la investigación y la recuperación del dinero.',
        ctaLabel: 'Recuperar lo defraudado',
        waMessage:
          'Hola, fui víctima de una estafa o fraude en Copiapó y quiero querellarme para recuperar mi dinero.',
        detailLink: {
          label: 'Ver Delitos contra la propiedad',
          href: '/derecho-penal/delitos-contra-la-propiedad',
        },
        accent: 'gold',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos de la víctima · que conviene · no dejar pasar',
    intro:
      'Como víctima tienes derechos con plazo. Estos son los que más definen el resultado de tu caso.',
    rows: [
      {
        plazo: '48 horas',
        from: 'Tras sufrir el delito',
        whatHappens:
          'Mientras antes denuncies, más prueba se conserva: cámaras de seguridad, peritajes y testigos todavía ubicables.',
        whatWeDo:
          'Te acompañamos en la denuncia y aseguramos la prueba clave de inmediato.',
      },
      {
        plazo: '5 a 15 años',
        from: 'Plazo de prescripción del delito',
        whatHappens:
          'El derecho a perseguir el delito caduca: 5 años los simples delitos, 10 a 15 los crímenes (Art. 94 CP). Los delitos sexuales contra menores no prescriben.',
        whatWeDo:
          'Verificamos la prescripción antes de actuar para no perder tu caso.',
      },
      {
        plazo: 'Cierre de investigación',
        from: 'Límite para presentar la querella',
        whatHappens:
          'Puedes querellarte mientras la investigación siga abierta (Art. 112 CPP), pero hacerlo antes es mucho más eficaz.',
        whatWeDo:
          'Redactamos y presentamos la querella dentro del plazo útil del proceso.',
      },
      {
        plazo: 'Tras el archivo',
        from: 'Si la Fiscalía no investiga',
        whatHappens:
          'Si el fiscal archiva provisionalmente, puedes pedir la reapertura de la investigación y nuevas diligencias.',
        whatWeDo:
          'Solicitamos la reapertura y reclamamos ante el fiscal regional si insiste.',
      },
      {
        plazo: 'Durante el proceso',
        from: 'Acción de reparación del daño',
        whatHappens:
          'Como querellante puedes exigir la reparación del daño dentro del mismo proceso penal.',
        whatWeDo:
          'Cuantificamos el daño y reclamamos la indemnización o restitución que corresponde.',
      },
    ],
  },

  process: {
    h2: 'Cómo presentamos · y movemos · tu querella',
    intro:
      'Cinco pasos desde tu relato hasta el cierre del caso. Sabes qué pasa, qué necesitamos de ti y qué obtienes en cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Nos cuentas qué pasó por WhatsApp o en reunión. Evaluamos si los hechos constituyen delito y si conviene querella o denuncia.',
        receive: 'Diagnóstico claro de tu caso.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Semana 1',
        what: 'Redactamos la querella con la calificación jurídica correcta y la lista de diligencias que pediremos a la Fiscalía.',
        receive: 'Querella lista para presentar.',
        icon: FileSearch,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Presentamos la querella ante el Juzgado de Garantía de Copiapó territorialmente competente.',
        receive: 'Quedas reconocido como interviniente del proceso.',
        icon: Gavel,
      },
      {
        num: '04',
        when: 'Investigación',
        what: 'Proponemos diligencias, aportamos prueba y controlamos el avance de la Fiscalía. Si intenta archivar sin razón, nos oponemos.',
        receive: 'Presión real sobre la investigación.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Buscamos la sanción del responsable y la reparación del daño, en juicio o por acuerdo reparatorio cuando conviene.',
        receive: 'Resolución y reparación de tu caso.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero presentar una querella particular en Copiapó. Lo que me pasó es:',
  },

  documents: {
    h2: 'Qué necesitamos para redactar tu querella',
    intro:
      'Para preparar una querella sólida reunimos estos antecedentes. No necesitas tenerlo todo desde el inicio.',
    items: [
      'Relato escrito de los hechos, con fechas, lugares y personas involucradas',
      'Datos del o los responsables, si los conoces: nombre, RUT, domicilio',
      'Toda prueba disponible: fotos, capturas de WhatsApp, correos, boletas, facturas',
      'Certificados médicos o constancias de lesiones, si corresponde',
      'Número de causa (RUC / RIT) y nombre del fiscal, si ya hiciste la denuncia',
      'Testigos que puedan declarar y cómo ubicarlos',
    ],
    fallbackNote:
      'No necesitas tenerlo todo para empezar. Con un relato básico podemos redactar la querella y luego completar los antecedentes mediante diligencias.',
  },

  lawyer: {
    h2: 'Tu abogado · como querellante',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de querellas. Quiero presentar una querella por:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para aportar diligencias propias cuando la Fiscalía avanza lento y reconstruir los hechos a favor de la víctima.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · querellas · en Copiapó y Atacama',
    intro:
      'Selección anonimizada de querellas ejercidas por el estudio. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Nov 2024',
        type: 'Querella por estafa · víctima',
        venue: 'Recuperación vía Fiscalía de Copiapó',
        outcome: '$9,2M reintegrados al querellante',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Querella por lesiones · víctima',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Condena del responsable + indemnización',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Reapertura de investigación archivada',
        venue: 'Fiscalía Local de Copiapó',
        outcome: 'Investigación reabierta tras nuevas diligencias',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Querella por delito contra la propiedad',
        venue: 'Tribunal Oral en lo Penal Copiapó',
        outcome: 'Acuerdo reparatorio · daño restituido',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre querellas · en Copiapó',
    intro:
      'Si tu caso es urgente, escríbenos por WhatsApp y te respondemos en minutos.',
    items: [
      {
        q: '¿Cuál es la diferencia entre denuncia y querella en Chile?',
        a: 'La denuncia solo informa a la Fiscalía de que ocurrió un delito; quien denuncia no es parte del proceso. La querella, en cambio, te convierte en interviniente formal: puedes proponer diligencias, ofrecer prueba, conocer la carpeta investigativa, recurrir resoluciones y oponerte si el fiscal quiere archivar. La querella te da control real sobre el avance del caso.',
      },
      {
        q: '¿Cuánto cuesta presentar una querella en Copiapó?',
        a: 'Pactamos un honorario fijo, informado por escrito antes de empezar, según la complejidad del delito y la etapa del proceso. En la primera reunión, sin compromiso, te damos un rango realista. En algunos delitos violentos o sexuales existen además vías de asistencia gratuita; te orientamos sobre cuál te conviene.',
      },
      {
        q: '¿Qué documentos necesito para presentar una querella?',
        a: 'Lo esencial es un relato claro de los hechos con fechas y lugares, los datos del responsable si los conoces, y toda prueba disponible: fotos, mensajes de WhatsApp, correos, boletas o certificados médicos. Si ya hiciste la denuncia, el número de causa ayuda. No necesitas tenerlo todo: con un relato básico redactamos la querella y completamos el resto con diligencias.',
      },
      {
        q: '¿En cuánto tiempo prescribe mi derecho a querellarme?',
        a: 'Depende del delito. Como referencia del Art. 94 del Código Penal: las faltas prescriben en 6 meses, los simples delitos en 5 años y los crímenes en 10 años. Los delitos sexuales contra menores de edad son imprescriptibles. Conviene verificar el plazo cuanto antes, porque vencido ya no se puede perseguir el delito.',
      },
      {
        q: '¿Puedo querellarme si la Fiscalía ya archivó mi caso?',
        a: 'Sí. Si la Fiscalía aplicó un archivo provisional, puedes pedir la reapertura de la investigación y proponer diligencias concretas. Si el fiscal se niega sin fundamento, se puede reclamar ante las autoridades del Ministerio Público. Una querella bien fundada es la mejor forma de evitar —o revertir— un archivo.',
      },
      {
        q: '¿Qué es el querellante adhesivo y cuándo conviene?',
        a: 'Es la víctima que se suma a una investigación ya en curso, adhiriéndose a la acusación del fiscal y aportando la suya. Conviene cuando la Fiscalía ya investiga bien y solo quieres asegurar tu voz, tus diligencias y la reparación del daño dentro del mismo proceso, sin partir una causa desde cero.',
      },
      {
        q: '¿La querella obliga al fiscal a investigar?',
        a: 'No de forma automática, pero lo presiona de manera concreta: como querellante puedes proponer diligencias por escrito, exigir respuesta, controlar los plazos y oponerte al archivo. En la práctica, una causa con querellante activo avanza distinto que una que solo depende de la carga de trabajo del fiscal.',
      },
      {
        q: '¿Puedo retirar la querella si llegamos a un acuerdo?',
        a: 'En muchos delitos sí. Si el responsable repara el daño, puede procederse a un acuerdo reparatorio que pone fin a la causa, o al desistimiento de la querella. En delitos graves o de acción penal pública la decisión final es del Ministerio Público. Evaluamos contigo si el acuerdo te conviene más que seguir hasta el juicio.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos de tu caso · 100% reservado',
    intro:
      'Cuéntanos qué pasó y te decimos si conviene querella o denuncia. La primera consulta es sin compromiso y totalmente confidencial.',
    waMessage:
      'Hola, quiero presentar una querella particular en Copiapó. Mi caso es:',
    confidentialityDisclaimer:
      'Tu caso queda bajo secreto profesional. Si fuiste víctima de un delito violento o sexual, puedes contactarnos con total reserva.',
    relatedServices: [
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'Si después tu rol cambia y pasas a ser imputado, esta es la estrategia de defensa.',
      },
      {
        href: '/derecho-penal/delitos-contra-la-propiedad',
        title: 'Delitos contra la propiedad',
        body: 'Robo, hurto y estafa. Querella para acelerar la investigación y recuperar lo perdido.',
      },
      {
        href: '/derecho-penal/delitos-sexuales',
        title: 'Delitos sexuales',
        body: 'Acompañamiento confidencial a víctimas de delitos sexuales, con reserva total de identidad.',
      },
    ],
  },
};
