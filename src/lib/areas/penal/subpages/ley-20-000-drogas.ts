import {
  Siren,
  Gavel,
  FileWarning,
  MessageCircle,
  Microscope,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Ley 20.000 (drogas y sustancias ilícitas).
 *
 * Reemplaza /ley-20-000-drogas-y-sustancias-ilicitas/ del WP. El slug nuevo se
 * acorta a `ley-20-000-drogas` (coincide con types.ts); `oldUrl` conserva el
 * slug largo para el redirect 301.
 * subpageType: specific-crime. Inputs del cliente marcados con [REEMPLAZAR: ...].
 */
export const ley20000Drogas: PenalSubpageConfig = {
  slug: 'ley-20-000-drogas',
  url: '/derecho-penal/ley-20-000-drogas',
  oldUrl: '/ley-20-000-drogas-y-sustancias-ilicitas',

  variants: {
    subpageType: 'specific-crime',
    audience: 'imputado',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Ley 20.000 (Drogas) en Copiapó | Defensa y Justicia',
    description:
      'Defensa penal por Ley 20.000 en Copiapó: porte, consumo, microtráfico y tráfico de drogas. Impugnamos procedimientos irregulares. Atención 24/7 por WhatsApp.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Ley 20.000 — Drogas',
    titlePlain: 'Abogado',
    titleAccent: 'Ley 20.000',
    titleEnd: 'de drogas en Copiapó',
    subhead:
      'Te detuvieron con droga, te controlaron en la calle o te formalizaron por microtráfico o tráfico. La calificación del delito —porte, microtráfico o tráfico— cambia la pena por años, y muchas causas se definen por cómo se hizo el procedimiento policial.\n\nAtendemos detenciones 24/7. No declares ni firmes nada sin abogado: en causas de droga, la primera versión pesa mucho.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Atención 24/7 detenciones',
      'Apoyo ex PDI · 20+ años',
    ],
    waMessage:
      'Hola, tengo una causa por Ley 20.000 (drogas) en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la Ley 20.000',
    body:
      'La **Ley 20.000** es la ley chilena que sanciona el tráfico ilícito de **estupefacientes y sustancias psicotrópicas**. Distingue varias figuras según la conducta y la cantidad: el **consumo** y el **porte para uso personal próximo** (falta, art. 50), el **microtráfico o tráfico de pequeñas cantidades** (art. 4) y el **tráfico** propiamente tal (arts. 1 y 3), además del **cultivo**. La calificación cambia la pena de manera radical y se discute ante el Juzgado de Garantía de Copiapó.',
    sourceLink: {
      label: 'Ley 20.000 de drogas (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=235507',
    },
  },

  audienceSplitter: {
    h2: 'Cómo te imputan · define · tu defensa',
    intro:
      'Cada situación se aborda distinto. Elige la que mejor te describe y te escribimos por WhatsApp con un mensaje listo para ese caso.',
    cards: [
      {
        icon: Siren,
        audience: 'imputado',
        title: 'Te detuvieron con droga',
        body: 'Te controlaron o detuvieron con sustancias. Hay un control de detención dentro de 24 horas y la calificación del delito está en juego.',
        ctaLabel: 'Hablar AHORA por WhatsApp',
        waMessage:
          'URGENTE. Me detuvieron con droga en Copiapó y necesito defensor para el control de detención.',
        detailLink: {
          label: 'Ver Control de detención',
          href: '/derecho-penal/control-de-detencion',
        },
        accent: 'urgent',
      },
      {
        icon: Gavel,
        audience: 'imputado',
        title: 'Te formalizaron por tráfico o microtráfico',
        body: 'La Fiscalía te imputa tráfico o microtráfico. La diferencia entre una y otra figura son años de pena: hay que pelearla.',
        ctaLabel: 'Necesito defensa',
        waMessage:
          'Hola, me formalizaron por tráfico o microtráfico en Copiapó y necesito defensa.',
        accent: 'gold',
      },
      {
        icon: FileWarning,
        audience: 'imputado',
        title: 'Hubo un procedimiento irregular',
        body: 'Crees que hubo una detención arbitraria, un montaje o pruebas mal obtenidas. Eso se puede impugnar desde el inicio.',
        ctaLabel: 'Revisar mi procedimiento',
        waMessage:
          'Hola, creo que hubo un procedimiento policial irregular en mi causa por Ley 20.000 en Copiapó.',
        accent: 'slate',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos de una causa · por Ley 20.000 · en Copiapó',
    intro:
      'Estos son los plazos que definen el resultado. La incautación y el pesaje fijan la calificación: hay que controlarlos.',
    rows: [
      {
        plazo: '24 horas',
        from: 'Desde la detención policial',
        whatHappens:
          'Control de detención en el Juzgado de Garantía. Se revisa la legalidad de la detención y del registro.',
        whatWeDo:
          'Comparecemos en menos de 2 horas y discutimos legalidad del procedimiento.',
      },
      {
        plazo: 'En el procedimiento',
        from: 'Pesaje y prueba de la sustancia',
        whatHappens:
          'La cantidad y la naturaleza de la droga se determinan con pesaje y peritaje; de ahí depende la calificación del delito.',
        whatWeDo:
          'Controlamos el pesaje y el protocolo de incautación para discutir la calificación.',
      },
      {
        plazo: 'Hasta 2 años',
        from: 'Desde la formalización',
        whatHappens:
          'Plazo de la investigación. La Fiscalía reúne peritajes, interceptaciones y declaraciones.',
        whatWeDo:
          'Levantamos investigación paralela e impugnamos la prueba mal obtenida.',
      },
      {
        plazo: 'Durante la investigación',
        from: 'Para salidas alternativas',
        whatHappens:
          'En microtráfico sin antecedentes previos puede proceder la suspensión condicional del procedimiento.',
        whatWeDo:
          'Negociamos la salida alternativa cuando evita la pena efectiva.',
      },
      {
        plazo: '10 días',
        from: 'Desde la sentencia definitiva',
        whatHappens:
          'Plazo para deducir el recurso de nulidad ante la Corte de Apelaciones de Copiapó.',
        whatWeDo:
          'Recurrimos cuando hay prueba ilícita o error en la calificación.',
      },
    ],
    sentenceTable: {
      h3: 'Penas de referencia · Ley 20.000',
      rows: [
        {
          figure: 'Consumo o porte personal (Art. 50)',
          baseSentence:
            'Falta: multa o asistencia a programas de prevención',
          aggravators: 'Consumo en lugares de riesgo',
          mitigators: 'Primer caso, voluntad de tratamiento',
        },
        {
          figure: 'Microtráfico (Art. 4)',
          baseSentence:
            'Presidio menor en sus grados medio a máximo (541 días a 5 años) + multa',
          aggravators: 'Cercanía a colegios, reincidencia',
          mitigators: 'Pequeña cantidad, irreprochable conducta, cooperación',
        },
        {
          figure: 'Tráfico (Arts. 1 y 3)',
          baseSentence:
            'Presidio mayor en sus grados mínimo a medio (5 años y 1 día a 15 años) + multa',
          aggravators: 'Asociación ilícita, grandes cantidades',
          mitigators: 'Cooperación eficaz, irreprochable conducta',
        },
        {
          figure: 'Cultivo (Art. 8)',
          baseSentence:
            'Presidio menor en su grado máximo a presidio mayor mínimo + multa',
          aggravators: 'Fin de tráfico, gran escala',
          mitigators: 'Autoconsumo acreditado, escala mínima',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo defendemos · tu causa de drogas · paso a paso',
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
        what: 'Comparecemos en el control de detención. Discutimos la legalidad de la detención y del registro.',
        receive: 'Tu primera audiencia con defensor presente.',
        icon: Gavel,
      },
      {
        num: '03',
        when: 'Primeras semanas',
        what: 'Revisamos el procedimiento policial, el acta de incautación y el pesaje. Detectamos vicios y discutimos la calificación.',
        receive: 'Informe técnico sobre la prueba y la calificación.',
        icon: Microscope,
      },
      {
        num: '04',
        when: 'Mes 1-6',
        what: 'Negociamos la recalificación a una figura menor o una salida alternativa cuando convienen, o preparamos el juicio.',
        receive: 'Decisión informada sobre tu mejor salida.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Llevamos el juicio oral si corresponde y evaluamos recursos. Buscamos evitar la condena o reducir la pena.',
        receive: 'Caso cerrado + recursos evaluados.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero empezar la defensa de mi causa por Ley 20.000 en Copiapó.',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu caso',
    intro:
      'Estos antecedentes nos permiten revisar el procedimiento policial y discutir la calificación del delito.',
    items: [
      'Acta de detención y parte policial',
      'Acta de incautación: tipo, cantidad y pesaje de la sustancia',
      'Lugar y circunstancias del control o de la detención',
      'Si hubo orden judicial de detención o de entrada y registro',
      'Datos de testigos del procedimiento',
      'Número de causa (RUC / RIT) y nombre del fiscal, si la causa ya está abierta',
    ],
    fallbackNote:
      'El acta de incautación y el pesaje son la prueba clave. Si no los tienes, los pedimos nosotros a la Fiscalía.',
  },

  lawyer: {
    h2: 'Tu defensor · en causas de Ley 20.000',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de Ley 20.000. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para revisar el procedimiento policial, la incautación y la cadena de custodia.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · causas de Ley 20.000 · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Sep 2024',
        type: 'Microtráfico · imputado sin antecedentes',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Suspensión condicional · sin pena efectiva',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Tráfico · imputación recalificada',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Recalificación a microtráfico',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Porte de droga · registro sin orden',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Prueba excluida por procedimiento irregular',
        placeholder: true,
      },
      {
        date: 'Dic 2023',
        type: 'Microtráfico · imputado',
        venue: 'Tribunal Oral en lo Penal Copiapó',
        outcome: 'Absolución por prueba insuficiente',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre causas de Ley 20.000 · en Copiapó',
    intro:
      'Si te detuvieron por droga ahora mismo, escríbenos por WhatsApp y respondemos en minutos.',
    items: [
      {
        q: '¿Cuál es la diferencia entre porte, microtráfico y tráfico?',
        a: 'Son tres niveles con penas muy distintas. El porte para consumo personal próximo es una falta (Art. 50). El microtráfico es el tráfico de pequeñas cantidades (Art. 4) y se castiga con presidio menor en sus grados medio a máximo. El tráfico propiamente tal (Arts. 1 y 3) llega a presidio mayor. La frontera entre una figura y otra depende de la cantidad, la pureza, el fraccionamiento y el contexto.',
      },
      {
        q: '¿Cuánta droga separa el microtráfico del tráfico?',
        a: 'La ley no fija un número exacto de gramos: habla de "pequeñas cantidades" para el microtráfico, y son los tribunales quienes lo interpretan caso a caso. Se considera no solo el peso, sino la pureza, si la droga estaba fraccionada en dosis, si había dinero o balanzas, y la situación personal del imputado. Por eso una buena defensa pelea la calificación desde el pesaje y el peritaje.',
      },
      {
        q: 'Me detuvieron con droga para mi consumo, ¿qué arriesgo?',
        a: 'Si la cantidad es coherente con un consumo personal próximo, la conducta puede tratarse como falta del Art. 50, sancionada con multa o asistencia a programas, no con cárcel. El riesgo es que la Fiscalía la califique como microtráfico. Acreditar la condición de consumidor —y que no había fines de tráfico— es central, y conviene hacerlo con abogado desde el inicio.',
      },
      {
        q: '¿Pueden registrarme o entrar a mi casa sin orden?',
        a: 'Por regla general, la entrada y registro de un domicilio requiere orden judicial, y el registro de personas tiene límites legales. Hay excepciones, como la flagrancia. Si el procedimiento se hizo sin orden cuando correspondía, o sin un indicio que lo justificara, la prueba obtenida puede impugnarse y quedar excluida del juicio.',
      },
      {
        q: '¿Sirve impugnar el procedimiento policial en una causa de droga?',
        a: 'Mucho. Una parte importante de las causas por Ley 20.000 se define por cómo se obtuvo la prueba: el control de identidad, el registro, la incautación, el pesaje y la cadena de custodia. Si alguno de esos pasos se hizo fuera de la ley, se puede pedir la exclusión de esa prueba, y sin ella la acusación suele caer.',
      },
      {
        q: '¿Puedo acceder a una salida alternativa en microtráfico?',
        a: 'Sí, es posible, sobre todo en microtráfico y sin antecedentes previos. La suspensión condicional del procedimiento permite cerrar la causa cumpliendo condiciones por un tiempo, sin condena ni antecedentes. No siempre conviene aceptarla de inmediato: si la prueba es débil, puede ser mejor ir a juicio. Lo evaluamos contigo con los números a la vista.',
      },
      {
        q: '¿Qué es la cooperación eficaz y me conviene?',
        a: 'La cooperación eficaz consiste en entregar información útil que permita esclarecer otros hechos o identificar a otros responsables, a cambio de una rebaja de pena. Puede ser una herramienta valiosa, pero tiene riesgos personales y de seguridad que hay que medir. Nunca es una decisión que debas tomar solo ni apurado: la analizamos en frío, contigo.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Hablemos hoy · 100% reservado',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Para consultas no urgentes, agendamos dentro de 48 horas hábiles.',
    waMessage:
      'Hola, necesito defensa por una causa de Ley 20.000 (drogas) en Copiapó.',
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
        body: 'Si te detuvieron en un control. La audiencia de las 24 horas define el rumbo del caso.',
      },
      {
        href: '/derecho-penal/resguardo-de-derechos',
        title: 'Resguardo de derechos',
        body: 'Si crees que el procedimiento policial vulneró tus garantías del Art. 93 CPP.',
      },
    ],
  },
};
