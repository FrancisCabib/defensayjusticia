import {
  FileSearch,
  GitBranch,
  Send,
  Scale,
  FileCheck,
} from 'lucide-react';
import type { FamiliarSubpageConfig } from './types';

/**
 * Subpágina familiar · Divorcio.
 *
 * Tipo: disolución del vínculo matrimonial. La tabla central son los 3 tipos
 * de divorcio de la Ley 19.947 (mutuo acuerdo / unilateral / por culpa) con
 * sus requisitos de cese de convivencia — el dato que más se busca.
 *
 * Reemplaza la página WP `/derecho-familiar/divorcio/`.
 */
export const divorcio: FamiliarSubpageConfig = {
  slug: 'divorcio',
  url: '/derecho-familiar/divorcio',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Abogada de Divorcio en Copiapó | Mutuo Acuerdo o Unilateral',
    description:
      'Abogada de divorcio en Copiapó: mutuo acuerdo, unilateral o por culpa. Te explicamos qué divorcio te corresponde y tramitamos todo ante el Tribunal de Familia.',
  },

  hero: {
    eyebrow: 'Derecho Familiar · Divorcio',
    titlePlain: 'Abogada de',
    titleAccent: 'divorcio',
    titleEnd: 'en Copiapó',
    subhead:
      'Un matrimonio que ya terminó en los hechos sigue produciendo efectos legales mientras no haya divorcio: en el patrimonio, en la herencia, en la posibilidad de rehacer tu vida con certeza jurídica.\n\nTe explicamos con claridad qué tipo de divorcio corresponde a tu caso —de mutuo acuerdo, unilateral o por culpa— y lo tramitamos completo ante el Tribunal de Familia de Copiapó.',
    trustChips: [
      'Mutuo acuerdo y unilateral',
      'Acuerdo completo y suficiente',
      'Tribunal de Familia de Copiapó',
    ],
    stats: [
      { value: '3', label: 'Tipos de\ndivorcio' },
      { value: '1 año', label: 'Cese mínimo\nmutuo acuerdo' },
      { value: '3 años', label: 'Cese mínimo\nunilateral' },
    ],
    pullQuote:
      'El divorcio no es el final de un trámite: es el inicio de una etapa con certeza legal.',
    waMessage:
      'Hola, necesito divorciarme y quiero saber cómo empezar. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el divorcio y qué tipos existen',
    body:
      'El **divorcio** es la disolución legal del matrimonio, regulada en la **Ley 19.947 de Matrimonio Civil**. Pone fin al vínculo y permite a ambos volver a casarse. Existen tres vías: el **divorcio de mutuo acuerdo**, cuando ambos cónyuges lo piden tras un cese de convivencia de al menos un año; el **divorcio unilateral**, que solicita uno solo tras un cese de tres años; y el **divorcio por culpa**, fundado en una falta grave imputable al otro cónyuge. Lo resuelve el Tribunal de Familia.',
    sourceLink: {
      label: 'Ley 19.947 de Matrimonio Civil (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=225128',
    },
  },

  consequences: {
    eyebrow: 'Por qué no dejarlo pendiente',
    h2: 'Un matrimonio sin disolver · sigue teniendo efectos legales',
    intro:
      'Mientras no haya sentencia de divorcio, el matrimonio sigue vivo para la ley, aunque la convivencia haya terminado hace años.',
    alone: {
      title: 'Si postergas el divorcio o lo haces sin abogada',
      points: [
        'Tu cónyuge sigue siendo tu heredero y tú el suyo.',
        'El régimen de bienes sigue corriendo y mezclando patrimonios.',
        'No puedes volver a casarte ni regularizar una nueva relación.',
        'Presentas un acuerdo incompleto que el tribunal rechaza, y todo se atrasa.',
        'Renuncias sin saberlo a una compensación económica que te correspondía.',
      ],
    },
    withUs: {
      title: 'Con el divorcio bien tramitado',
      points: [
        'Te decimos exactamente qué tipo de divorcio corresponde a tu caso.',
        'Redactamos un acuerdo completo y suficiente que el tribunal aprueba.',
        'Regulamos de una vez alimentos, cuidado personal y régimen de visitas.',
        'Evaluamos y reclamamos la compensación económica cuando procede.',
        'Tramitamos hasta la inscripción de la sentencia en el Registro Civil.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Los tres tipos de divorcio',
    h2: 'Qué divorcio · corresponde a tu caso',
    intro:
      'La Ley 19.947 contempla tres vías de divorcio, cada una con sus propios requisitos. Elegir la correcta define cuánto demora y qué hay que probar.',
    head: [
      'Tipo de divorcio',
      'Quién lo solicita',
      'Requisito de cese de convivencia',
      'Qué hacemos',
    ],
    rows: [
      {
        cells: [
          'Mutuo acuerdo',
          'Ambos cónyuges, de común acuerdo.',
          'Cese de convivencia de al menos 1 año, con un acuerdo completo y suficiente.',
          'Redactamos el acuerdo regulatorio y tramitamos el divorcio.',
        ],
      },
      {
        cells: [
          'Unilateral',
          'Uno de los cónyuges, aunque el otro no esté de acuerdo.',
          'Cese de convivencia de al menos 3 años.',
          'Acreditamos el cese de convivencia y llevamos el juicio.',
        ],
      },
      {
        cells: [
          'Por culpa',
          'El cónyuge afectado por una falta grave del otro.',
          'Sin plazo de cese; debe probarse la falta imputable al otro cónyuge.',
          'Acreditamos la causal y la violación grave de los deberes del matrimonio.',
        ],
      },
    ],
    note:
      'Tipos de divorcio de la Ley 19.947. El «acuerdo completo y suficiente» debe regular alimentos, cuidado personal y relación directa y regular de los hijos. La compensación económica se discute dentro del mismo juicio.',
  },

  process: {
    h2: 'Cómo tramitamos · tu divorcio',
    intro:
      'Cinco pasos desde la primera conversación hasta la sentencia inscrita. En cada etapa sabes qué hacemos y qué obtienes.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos tu situación y definimos qué tipo de divorcio corresponde y qué hay que acreditar.',
        receive: 'Claridad sobre la vía de divorcio y sus tiempos.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Reunimos los antecedentes y, si hay hijos o bienes, preparamos el acuerdo completo y suficiente.',
        receive: 'El acuerdo regulatorio redactado y revisado.',
        icon: GitBranch,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Presentamos la demanda o solicitud de divorcio ante el Tribunal de Familia de Copiapó.',
        receive: 'Tu divorcio ingresado formalmente al tribunal.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Audiencia',
        what: 'Comparecemos a la audiencia, defendemos el acuerdo y, si procede, la compensación económica.',
        receive: 'Representación en la audiencia de divorcio.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Sentencia',
        what: 'Obtenida la sentencia, gestionamos su inscripción en el Registro Civil.',
        receive: 'Tu divorcio firme e inscrito, con certeza legal.',
        icon: FileCheck,
      },
    ],
    waMessage:
      'Hola, quiero tramitar mi divorcio en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu divorcio',
    intro:
      'Con estos documentos podemos definir la vía y preparar el caso. Si te falta alguno, lo obtenemos nosotros.',
    items: [
      'Certificado de matrimonio.',
      'Certificado de nacimiento de los hijos en común, si los hay.',
      'Tu cédula de identidad y los datos del otro cónyuge.',
      'Fecha aproximada del cese de la convivencia.',
      'Antecedentes de los bienes del matrimonio, si los hay.',
      'Cualquier acuerdo previo sobre hijos o bienes que ya hayan conversado.',
    ],
    fallbackNote:
      'No necesitas tener todo resuelto con tu cónyuge para empezar: parte del trabajo es justamente ordenar y formalizar esos acuerdos.',
  },

  lawyer: {
    h2: 'Quién tramita · tu divorcio',
    lead: {
      name: 'Marcela Iriarte Arias',
      role: 'Abogada · Derecho de Familia',
      image: '/equipo/marcela-iriarte.webp',
      bio: 'Abogada especializada en Derecho de Familia, con práctica habitual ante el Tribunal de Familia de Copiapó. Lleva divorcios de mutuo acuerdo y unilaterales, redacción de acuerdos regulatorios y compensación económica, cuidando que cada acuerdo proteja a su representado y a los hijos.',
      emblematic:
        'Ha tramitado divorcios de mutuo acuerdo con acuerdos completos aprobados sin observaciones, y divorcios unilaterales acreditando el cese de convivencia frente a la oposición del otro cónyuge.',
      credentials: [
        'Derecho de Familia',
        'Tribunal de Familia',
        'Mediación familiar',
      ],
      waDirect:
        'Hola Marcela, vengo de la página de divorcio. Mi situación es:',
    },
    supportNote:
      'El estudio coordina con profesionales del área psicosocial y, cuando hay bienes en juego, con el área civil — para que el divorcio cierre también lo patrimonial sin dejar cabos sueltos.',
  },

  resolvedCases: {
    h2: 'Divorcios que · cerraron bien una etapa',
    intro:
      'Selección anonimizada de divorcios tramitados por el estudio. Datos modificados para proteger la confidencialidad de cada familia.',
    cases: [
      {
        date: 'Abr 2025',
        type: 'Divorcio de mutuo acuerdo con hijos menores',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Acuerdo completo aprobado · divorcio en plazo',
        placeholder: true,
      },
      {
        date: 'Feb 2025',
        type: 'Divorcio unilateral con oposición del cónyuge',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Cese de convivencia acreditado · divorcio decretado',
        placeholder: true,
      },
      {
        date: 'Nov 2024',
        type: 'Divorcio con compensación económica',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Compensación económica reconocida',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Divorcio de mutuo acuerdo sin hijos',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Divorcio tramitado de forma ágil',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el divorcio',
    intro:
      'Si quieres divorciarte y no sabes por dónde empezar, escríbenos por WhatsApp. La primera orientación es sin compromiso.',
    items: [
      {
        q: '¿Cuánto tiempo de separación necesito para divorciarme?',
        a: 'Depende del tipo de divorcio. El de mutuo acuerdo exige un cese de convivencia de al menos un año. El unilateral —que pide solo uno de los cónyuges— exige un cese de al menos tres años. El divorcio por culpa no tiene plazo de cese, pero requiere probar una falta grave imputable al otro cónyuge.',
      },
      {
        q: '¿Puedo divorciarme si mi cónyuge no quiere?',
        a: 'Sí. El divorcio unilateral existe precisamente para eso: lo solicita uno solo de los cónyuges, aunque el otro se oponga, acreditando un cese de convivencia de al menos tres años. La oposición del otro no impide el divorcio; lo que se discute es si se cumplen los requisitos legales.',
      },
      {
        q: '¿Qué es el «acuerdo completo y suficiente»?',
        a: 'En el divorcio de mutuo acuerdo, la ley exige presentar un acuerdo que regule las relaciones entre los cónyuges y con los hijos: pensión de alimentos, cuidado personal y relación directa y regular (visitas). Es «completo» si cubre todas esas materias y «suficiente» si resguarda el interés de los hijos y evita futuros conflictos. Redactarlo bien es clave para que el tribunal lo apruebe.',
      },
      {
        q: '¿Qué es la compensación económica?',
        a: 'Es una suma que un cónyuge puede pedir al otro cuando, por dedicarse al cuidado de los hijos o del hogar, no pudo desarrollar una actividad remunerada o lo hizo en menor medida. Se discute dentro del mismo juicio de divorcio. Evaluamos si te corresponde y la reclamamos.',
      },
      {
        q: '¿Tengo que ir a tribunales o el divorcio es solo papeleo?',
        a: 'El divorcio en Chile es siempre judicial: lo resuelve el Tribunal de Familia mediante una sentencia. Incluso el de mutuo acuerdo requiere una audiencia. Lo que cambia con una buena asesoría es que el trámite sea ágil y que el resultado proteja tus derechos, no que se evite el tribunal.',
      },
      {
        q: '¿Qué pasa con los bienes al divorciarse?',
        a: 'Depende del régimen patrimonial del matrimonio (sociedad conyugal, separación de bienes o participación en los gananciales). El divorcio pone fin al régimen, y la liquidación de los bienes puede hacerse en el mismo proceso o por separado. Lo revisamos para que no queden cabos sueltos.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Divórciate con claridad · y sin pasos en falso',
    intro:
      'Cuéntanos tu situación y te decimos qué tipo de divorcio corresponde, qué necesitas y cuánto demora. La primera orientación es sin compromiso.',
    waMessage:
      'Hola, quiero tramitar mi divorcio en Copiapó. Mi situación es:',
    guarantees: [
      'Primera orientación sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Cerrar bien un ciclo', line2: 'también es protegerte.' },
    relatedServices: [
      {
        href: '/derecho-familiar/pension-de-alimentos',
        title: 'Pensión de alimentos',
        body: 'El divorcio con hijos exige regular la pensión. La fijamos dentro del mismo acuerdo.',
      },
      {
        href: '/derecho-familiar/cuidado-personal-tuicion',
        title: 'Cuidado personal (tuición)',
        body: 'Definir con quién viven los hijos es parte del acuerdo completo y suficiente.',
      },
      {
        href: '/derecho-familiar/regimen-de-visitas',
        title: 'Régimen de visitas',
        body: 'La relación directa y regular con los hijos también se regula al divorciarse.',
      },
    ],
  },
};
