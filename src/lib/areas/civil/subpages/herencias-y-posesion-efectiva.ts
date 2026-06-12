import {
  FileSearch,
  Users,
  FilePlus,
  Building,
  Stamp,
} from 'lucide-react';
import type { CivilSubpageConfig } from './types';

/**
 * Subpágina civil · Herencias y posesión efectiva.
 *
 * Tipo: trámite mixto (Registro Civil para intestadas, Juzgado Civil para
 * testadas). La tabla central son las 5 vías que abre una sucesión —
 * posesión efectiva intestada, testada, partición, cesión de derechos
 * hereditarios e impuesto a la herencia — con plazos y tribunal/órgano
 * competente. Es el dato que más se busca y el que diferencia esta página
 * del resto del clúster.
 *
 * Reemplaza la página WP `/derecho-civil/herencias-y-posesion-efectiva/`.
 */
export const herenciasYPosesionEfectiva: CivilSubpageConfig = {
  slug: 'herencias-y-posesion-efectiva',
  url: '/derecho-civil/herencias-y-posesion-efectiva',
  oldUrl: '/derecho-civil/herencias-y-posesion-efectiva',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Abogado de Herencias en Copiapó | Posesión Efectiva',
    description:
      'Abogado de herencias en Copiapó: posesión efectiva intestada (Registro Civil) o testada (Juzgado Civil), partición e impuesto. Honorarios fijos.',
  },

  hero: {
    eyebrow: 'Derecho Civil · Herencias',
    titlePlain: 'Abogado de',
    titleAccent: 'herencias',
    titleEnd: 'en Copiapó',
    subhead:
      'Una herencia sin tramitar mantiene los bienes inscritos a nombre del fallecido: no puedes vender, hipotecar ni inscribir el dominio a tu nombre, y los plazos del impuesto a la herencia siguen corriendo.\n\nTramitamos la posesión efectiva por la vía que corresponda —intestada ante el Registro Civil o testada ante el Juzgado Civil de Copiapó— y la partición de bienes cuando los herederos no logran acuerdo.',
    trustChips: [
      'Intestada ante Registro Civil',
      'Testada ante Juzgado Civil',
      'Partición y cesión de derechos',
    ],
    stats: [
      { value: '2-4', label: 'Meses\nintestada' },
      { value: '6-12', label: 'Meses\ntestada' },
      { value: '5', label: 'Vías de\ntrámite' },
    ],
    pullQuote:
      'La herencia no se hereda; se acepta y se inscribe. Mientras no se haga, los bienes siguen siendo del fallecido.',
    waMessage:
      'Hola, necesito tramitar la posesión efectiva de una herencia en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la posesión efectiva',
    body:
      'La **posesión efectiva** es la resolución que reconoce a una o varias personas como herederas de un fallecido y les permite disponer de los bienes hereditarios. Sin ella **no puedes vender, hipotecar ni inscribir a tu nombre** los bienes del causante. Si **no hay testamento**, la tramita el **Registro Civil** mediante un trámite administrativo. Si **hay testamento**, la tramita el **Juzgado Civil** mediante un procedimiento voluntario. La regula el **Código Civil (Libro III)** y la Ley 19.903.',
    sourceLink: {
      label: 'Ley 19.903 sobre Posesión Efectiva (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=215644',
    },
  },

  consequences: {
    eyebrow: 'Por qué no postergar la posesión efectiva',
    h2: 'Una herencia sin tramitar · paraliza tu patrimonio',
    intro:
      'No es solo papeleo. Mientras la posesión efectiva no esté inscrita, ningún heredero puede disponer del inmueble, del auto ni de las cuentas bancarias del fallecido.',
    alone: {
      title: 'Si dejas la herencia sin tramitar',
      points: [
        'Los bienes siguen inscritos a nombre del fallecido — no puedes vender ni hipotecar.',
        'El impuesto a la herencia genera reajustes e intereses por mora.',
        'Otros herederos pueden ceder sus derechos a terceros sin que te enteres.',
        'Si pasa el tiempo, hay que ubicar y citar a herederos que vivían fuera.',
        'Si hay desacuerdo, escala a partición judicial y se demora años.',
      ],
    },
    withUs: {
      title: 'Con la posesión efectiva bien tramitada',
      points: [
        'Te decimos en la primera reunión qué vía corresponde y cuánto demora.',
        'Tramitamos la posesión efectiva intestada online ante el Registro Civil.',
        'Si hay testamento, llevamos la voluntaria al Juzgado Civil de Copiapó.',
        'Calculamos el impuesto a la herencia y gestionamos exenciones cuando aplican.',
        'Inscribimos en el Conservador de Bienes Raíces y en el SII según corresponda.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Las 5 vías que abre una sucesión',
    h2: 'Qué vía corresponde · a tu herencia',
    intro:
      'No todas las herencias se tramitan igual. Saber si es intestada o testada, si hay acuerdo o disputa, y si hay impuesto definen el órgano competente, el plazo y el costo.',
    head: [
      'Vía',
      'Cuándo aplica',
      'Plazo aprox.',
      'Qué hacemos',
    ],
    rows: [
      {
        cells: [
          'Posesión efectiva intestada',
          'No hay testamento. Herederos de acuerdo. Trámite ante el Registro Civil.',
          '2 a 4 meses',
          'Solicitud, inventario valorizado, publicación e inscripción del auto.',
        ],
      },
      {
        cells: [
          'Posesión efectiva testada',
          'Hay testamento. Trámite voluntario ante el Juzgado Civil de Copiapó.',
          '6 a 12 meses',
          'Demanda voluntaria, citación a herederos, publicación e inscripción.',
        ],
      },
      {
        cells: [
          'Partición de bienes (judicial)',
          'Los herederos no logran acuerdo sobre cómo dividir.',
          '8 a 18 meses',
          'Juicio particional ante árbitro de Derecho.',
        ],
      },
      {
        cells: [
          'Cesión de derechos hereditarios',
          'Un heredero quiere salir de la sucesión cediendo su cuota.',
          '2 a 6 semanas',
          'Escritura pública, notificación al deudor e inscripción en CBR.',
        ],
      },
      {
        cells: [
          'Impuesto a la herencia (SII)',
          'Patrimonio sobre las exenciones de la Ley 16.271.',
          'Antes de inscribir',
          'Cálculo, declaración, exenciones y pago.',
        ],
        critical: true,
      },
    ],
    note:
      'Plazos referenciales para Atacama (Registro Civil regional, Juzgado Civil de Copiapó, CBR de Copiapó). El impuesto a la herencia se rige por la Ley 16.271 — devenga reajustes e intereses si no se paga en plazo.',
  },

  process: {
    h2: 'Cómo tramitamos · tu herencia',
    intro:
      'Cinco pasos desde el certificado de defunción hasta la inscripción en el Conservador de Bienes Raíces.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos certificados, testamento (si hay), bienes y vínculo de cada heredero.',
        receive: 'Diagnóstico de la vía: intestada, testada o partición.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Reunimos certificados de matrimonio, nacimiento, defunción, inscripciones del CBR y avalúos del SII.',
        receive: 'Inventario valorizado y nómina de herederos.',
        icon: Users,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Ingresamos la solicitud al Registro Civil (intestada) o demanda voluntaria al Juzgado Civil (testada).',
        receive: 'Trámite ingresado con número de expediente o folio.',
        icon: FilePlus,
      },
      {
        num: '04',
        when: 'SII',
        what: 'Calculamos el impuesto a la herencia y gestionamos exenciones o pagos a la Tesorería General.',
        receive: 'Impuesto declarado y, si corresponde, pagado.',
        icon: Building,
      },
      {
        num: '05',
        when: 'Inscripción',
        what: 'Una vez firme el auto de posesión efectiva, inscribimos en el CBR y en el Registro de Vehículos motorizados.',
        receive: 'Bienes inscritos a tu nombre y de los demás herederos.',
        icon: Stamp,
      },
    ],
    waMessage:
      'Hola, quiero iniciar la posesión efectiva de un familiar fallecido en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu herencia',
    intro:
      'Con estos antecedentes podemos definir la vía. Si te falta alguno, lo obtenemos nosotros (los certificados básicos son gratuitos por web).',
    items: [
      'Certificado de defunción del causante.',
      'Certificado de matrimonio del causante (si era casado).',
      'Certificados de nacimiento de cada heredero.',
      'Testamento, si existe (otorgado en notaría o ante testigos).',
      'Inscripciones del CBR de las propiedades del fallecido.',
      'Avalúo fiscal vigente de cada bien raíz (SII).',
      'Documentación de vehículos, cuentas bancarias y demás bienes.',
    ],
    fallbackNote:
      'No necesitas tenerlo todo el primer día: lo levantamos por ti. Lo que importa es saber con qué bienes y con qué herederos partimos.',
  },

  lawyer: {
    h2: 'Quién tramita · tu herencia',
    lead: {
      name: 'Jorge Véliz Muñoz',
      role: 'Abogado · Civil y Administrativo',
      image: '/equipo/jorge-veliz.webp',
      bio: 'Abogado especializado en Derecho Civil y Administrativo, con práctica habitual ante el Juzgado Civil de Copiapó, el Registro Civil de Atacama y el Conservador de Bienes Raíces. Tramita posesiones efectivas intestadas y testadas, particiones de bienes y cesiones de derechos hereditarios, cuidando que la herencia quede inscrita y libre de gravámenes.',
      emblematic:
        'Ha tramitado posesiones efectivas con bienes en varias regiones, particiones entre herederos en conflicto y declaraciones de impuesto a la herencia con aplicación de exenciones legales.',
      credentials: [
        'Derecho Civil',
        'Juzgado Civil de Copiapó',
        'Registro Civil de Atacama',
        'Conservador de Bienes Raíces',
      ],
      waDirect:
        'Hola Jorge, vengo de la página de herencias. Mi situación es:',
    },
    supportNote:
      'El estudio coordina con peritos avaluadores y contadores cuando hay patrimonio complejo, y con el área tributaria cuando el impuesto a la herencia exige planificación.',
  },

  resolvedCases: {
    h2: 'Herencias que · cerraron sin disputa',
    intro:
      'Selección anonimizada de posesiones efectivas y particiones tramitadas por el estudio. Datos modificados para proteger la confidencialidad de las familias.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Posesión efectiva intestada con varios inmuebles',
        venue: 'Registro Civil · Atacama',
        outcome: 'Inscrita en CBR en plazo · impuesto pagado',
        placeholder: true,
      },
      {
        date: 'Ene 2025',
        type: 'Posesión efectiva testada con legados',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Auto firme · legados cumplidos',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Partición de bienes con desacuerdo entre herederos',
        venue: 'Árbitro de Derecho · Copiapó',
        outcome: 'Acuerdo parcial homologado · partición cerrada',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Cesión de derechos hereditarios y salida de heredero',
        venue: 'Notaría · Copiapó',
        outcome: 'Cesión inscrita · partición posterior simplificada',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre herencias',
    intro:
      'Si falleció un familiar y no sabes por dónde empezar, escríbenos por WhatsApp. La primera orientación es sin compromiso.',
    items: [
      {
        q: '¿Cuánto demora la posesión efectiva?',
        a: 'Si la herencia es intestada (sin testamento) y los herederos están de acuerdo, entre 2 y 4 meses ante el Registro Civil. Si hay testamento, se tramita ante el Juzgado Civil de Copiapó como gestión voluntaria y demora entre 6 y 12 meses, principalmente por las publicaciones y citaciones obligatorias.',
      },
      {
        q: '¿Cuánto cuesta tramitar una herencia?',
        a: 'Pactamos honorario fijo por escrito, calculado según la vía (intestada, testada o partición) y la cantidad de bienes. A esto se suman gastos efectivos: publicaciones, certificados, inscripciones en el Conservador de Bienes Raíces y el impuesto a la herencia. Te entregamos un presupuesto cerrado antes de empezar.',
      },
      {
        q: '¿Qué pasa si los herederos no se ponen de acuerdo?',
        a: 'Si todos están vivos y ubicables pero no logran dividir los bienes, se pide la partición ante un árbitro de Derecho. La partición es obligatoria salvo que haya acuerdo unánime. El árbitro escucha a las partes, valoriza los bienes y propone una división que, una vez aprobada, se inscribe igual que la posesión efectiva.',
      },
      {
        q: '¿Tengo que pagar impuesto a la herencia?',
        a: 'Depende del monto. La Ley 16.271 contempla exenciones según el grado de parentesco (hijos, cónyuge, ascendientes tienen exenciones mayores). Calculamos el impuesto, declaramos en el SII y pagamos en la Tesorería General. Si no se paga, devenga reajustes e intereses por mora.',
      },
      {
        q: '¿Puedo vender la casa de mi padre fallecido antes de la posesión efectiva?',
        a: 'No. Mientras la propiedad esté inscrita a nombre del causante, ningún heredero puede vender ni hipotecar. La posesión efectiva inscrita en el Conservador de Bienes Raíces es lo que habilita a los herederos para disponer del inmueble.',
      },
      {
        q: '¿Y si descubrimos un testamento después de inscribir la posesión efectiva intestada?',
        a: 'La posesión efectiva intestada se deja sin efecto y se inicia la testada ante el Juzgado Civil. Por eso revisamos siempre el Registro Nacional de Testamentos antes de partir: evitamos rehacer el trámite y perder los aranceles ya pagados.',
      },
      {
        q: '¿Necesito que todos los herederos firmen para iniciar el trámite?',
        a: 'Para la posesión efectiva intestada vía Registro Civil, sí: el portal requiere identificar a cada heredero. Si alguno no quiere firmar o no se puede ubicar, se tramita ante el Juzgado Civil mediante citación por edicto. No es un bloqueo definitivo.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Tramita la herencia · sin paralizar el patrimonio',
    intro:
      'Cuéntanos qué bienes hay, quiénes son los herederos y si existe testamento. Te decimos qué vía corresponde, cuánto demora y cuánto cuesta antes de empezar.',
    waMessage:
      'Hola, necesito tramitar la posesión efectiva en Copiapó. Mi situación es:',
    guarantees: [
      'Honorario fijo por escrito',
      'Plazos y gastos del trámite por adelantado',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Una herencia bien cerrada', line2: 'evita un juicio entre hermanos.' },
    relatedServices: [
      {
        href: '/derecho-civil/contratos',
        title: 'Contratos civiles',
        body: 'Cesiones de derechos hereditarios y reconocimientos de deuda entre coherederos.',
      },
      {
        href: '/derecho-civil/responsabilidad-civil',
        title: 'Responsabilidad civil',
        body: 'Daños causados por el causante o reclamables a su sucesión.',
      },
      {
        href: '/derecho-civil/juicios-ejecutivos',
        title: 'Juicios ejecutivos',
        body: 'Cobro de deudas a favor o en contra de la herencia.',
      },
    ],
  },
};
