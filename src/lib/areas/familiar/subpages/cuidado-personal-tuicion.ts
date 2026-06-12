import {
  FileSearch,
  ClipboardList,
  Send,
  Scale,
  Home,
} from 'lucide-react';
import type { FamiliarSubpageConfig } from './types';

/**
 * Subpágina familiar · Cuidado personal (tuición).
 *
 * Tipo: define con quién viven los hijos. La tabla central son las vías por
 * las que se determina o cambia el cuidado personal. La fila de «cambio por
 * riesgo» va marcada como crítica.
 *
 * Reemplaza la página WP `/derecho-familiar/cuidado-personal-tuicion/`.
 */
export const cuidadoPersonalTuicion: FamiliarSubpageConfig = {
  slug: 'cuidado-personal-tuicion',
  url: '/derecho-familiar/cuidado-personal-tuicion',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Abogada de Tuición y Cuidado Personal en Copiapó',
    description:
      '¿Conflicto sobre con quién viven los hijos? Abogada de cuidado personal y tuición en Copiapó: solicitud, regularización y cambio ante el Tribunal de Familia.',
  },

  hero: {
    eyebrow: 'Derecho Familiar · Cuidado personal',
    titlePlain: 'Abogada de',
    titleAccent: 'cuidado personal',
    titleEnd: '(tuición) en Copiapó',
    subhead:
      'El cuidado personal —lo que comúnmente se llama tuición— define con quién viven los hijos en el día a día. Cuando no hay claridad o el entorno deja de ser seguro, esa indefinición pesa directamente sobre los niños.\n\nTe ayudamos a solicitar, regularizar o modificar el cuidado personal ante el Tribunal de Familia de Copiapó, siempre con el interés superior del niño como criterio.',
    trustChips: [
      'Solicitud y regularización',
      'Cambio de tuición por riesgo',
      'Interés superior del niño',
    ],
    stats: [
      { value: '4', label: 'Vías de\ncuidado personal' },
      { value: 'Tribunal', label: 'de Familia\nCopiapó' },
      { value: 'Niño', label: 'Interés superior\ncomo criterio' },
    ],
    pullQuote:
      'El cuidado personal no se trata de quién gana: se trata de dónde está mejor el niño.',
    waMessage:
      'Hola, necesito ayuda con el cuidado personal (tuición) de un niño. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el cuidado personal o tuición',
    body:
      'El **cuidado personal** —conocido popularmente como **tuición**— es el derecho y deber de tener a un hijo viviendo bajo el propio cuidado, atendiendo su crianza diaria. Cuando los padres viven separados, puede determinarse por **acuerdo** entre ellos o, a falta de acuerdo, por el **Tribunal de Familia**, que decide según el **interés superior del niño**. Puede ejercerlo uno de los padres o ambos de forma compartida, y puede modificarse cuando las circunstancias cambian o el entorno deja de ser seguro.',
    sourceLink: {
      label: 'Ley 19.968 de Tribunales de Familia (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=229557',
    },
  },

  consequences: {
    eyebrow: 'Por qué regularizarlo',
    h2: 'Un cuidado personal sin definir · deja a los hijos en el medio',
    intro:
      'Un acuerdo «de palabra» funciona hasta que deja de funcionar. Cuando surge el conflicto, sin respaldo legal son los niños quienes quedan expuestos.',
    alone: {
      title: 'Si dejas el cuidado personal sin regularizar',
      points: [
        'Cualquiera de los padres puede cambiar las reglas de un día para otro.',
        'No tienes cómo acreditar formalmente con quién vive el niño.',
        'Trámites de salud, colegio o viajes se complican sin respaldo legal.',
        'Si el entorno se vuelve riesgoso, no hay una resolución que te ampare.',
        'El conflicto se prolonga y el niño lo vive en medio de la incertidumbre.',
      ],
    },
    withUs: {
      title: 'Con el cuidado personal resuelto ante el tribunal',
      points: [
        'Formalizamos un acuerdo claro y aprobado por el Tribunal de Familia.',
        'Estructuramos el cuidado personal compartido cuando es lo mejor para el niño.',
        'Si no hay acuerdo, litigamos acreditando el entorno más adecuado.',
        'Pedimos el cambio de cuidado personal cuando hay riesgo o negligencia.',
        'Le damos al niño una estructura estable y respaldada legalmente.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Cómo se determina la tuición',
    h2: 'Las vías para · definir el cuidado personal',
    intro:
      'El cuidado personal puede definirse de varias maneras según haya o no acuerdo entre los padres, y revisarse cuando el entorno del niño cambia.',
    head: ['Vía', 'Cuándo aplica', 'Cómo se define', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Acuerdo de los padres',
          'Los padres acuerdan con quién vive el hijo.',
          'Por acta ante el Tribunal de Familia o escritura, y aprobación judicial.',
          'Redactamos el acuerdo y lo formalizamos ante el tribunal.',
        ],
      },
      {
        cells: [
          'Cuidado personal compartido',
          'Ambos padres asumen el cuidado de común acuerdo.',
          'Requiere acuerdo de los padres y un régimen de corresponsabilidad.',
          'Estructuramos el acuerdo de cuidado compartido y sus reglas.',
        ],
      },
      {
        cells: [
          'Atribución judicial',
          'No hay acuerdo entre los padres.',
          'El tribunal decide según el interés superior del niño.',
          'Litigamos acreditando cuál es el mejor entorno para el hijo.',
        ],
      },
      {
        cells: [
          'Cambio de cuidado personal',
          'El entorno actual pone en riesgo al niño.',
          'Se modifica por causa calificada: negligencia, maltrato o riesgo.',
          'Pedimos el cambio con urgencia y las medidas de resguardo.',
        ],
        critical: true,
      },
    ],
    note:
      'El cuidado personal se rige por el Código Civil y se tramita ante el Tribunal de Familia (Ley 19.968). En toda decisión prima el interés superior del niño; cada caso se evalúa en concreto.',
  },

  process: {
    h2: 'Cómo resolvemos · el cuidado personal',
    intro:
      'Cinco pasos desde la primera conversación hasta la resolución del tribunal.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Evaluamos tu caso: si se trata de fijar, regularizar o cambiar el cuidado personal.',
        receive: 'Un diagnóstico claro de la vía que corresponde.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Reunimos los antecedentes que acreditan el entorno del niño y la situación de cada padre.',
        receive: 'El expediente del caso, ordenado para el tribunal.',
        icon: ClipboardList,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Presentamos el acuerdo o la demanda de cuidado personal ante el Tribunal de Familia.',
        receive: 'Tu solicitud ingresada formalmente.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Audiencia',
        what: 'Comparecemos a la audiencia y acreditamos cuál es el entorno más adecuado para el niño.',
        receive: 'Representación en la audiencia, con la prueba rendida.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Resolución',
        what: 'Obtenida la resolución, dejamos formalizado y estable el cuidado personal del niño.',
        receive: 'El cuidado personal definido y con respaldo legal.',
        icon: Home,
      },
    ],
    waMessage:
      'Hola, necesito resolver el cuidado personal (tuición) de un niño en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu caso de tuición',
    intro:
      'Con estos antecedentes podemos armar el caso. Si te falta alguno, lo vemos contigo.',
    items: [
      'Certificado de nacimiento del niño, niña o adolescente.',
      'Tu cédula de identidad y los datos del otro padre o madre.',
      'Antecedentes del entorno actual del niño: con quién vive hoy.',
      'Cualquier acuerdo o resolución previa sobre el cuidado personal.',
      'Antecedentes que muestren tu vínculo y capacidad de cuidado.',
      'Si hay riesgo, todo antecedente que lo respalde (informes, denuncias).',
    ],
    fallbackNote:
      'Si tu preocupación es un riesgo actual para el niño, escríbenos de inmediato: hay medidas de resguardo que se pueden pedir con urgencia, sin esperar a reunir todo.',
  },

  lawyer: {
    h2: 'Quién lleva · tu caso de cuidado personal',
    lead: {
      name: 'Marcela Iriarte Arias',
      role: 'Abogada · Derecho de Familia',
      image: '/equipo/marcela-iriarte.webp',
      bio: 'Abogada especializada en Derecho de Familia, con práctica habitual ante el Tribunal de Familia de Copiapó. Lleva causas de cuidado personal, régimen de visitas, pensión de alimentos y divorcio, con un enfoque centrado en el interés superior de los niños y en darles estabilidad.',
      emblematic:
        'Ha obtenido la atribución y el cambio de cuidado personal acreditando ante el tribunal el entorno más seguro para el niño, y ha formalizado acuerdos de cuidado compartido que funcionan en la práctica.',
      credentials: [
        'Derecho de Familia',
        'Tribunal de Familia',
        'Mediación familiar',
      ],
      waDirect:
        'Hola Marcela, vengo de la página de cuidado personal. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con psicólogos y peritos del área psicosocial — clave para acreditar ante el Tribunal de Familia cuál es el entorno que mejor resguarda el interés superior del niño.',
  },

  resolvedCases: {
    h2: 'Casos de tuición · resueltos por el estudio',
    intro:
      'Selección anonimizada de causas de cuidado personal del estudio. Datos modificados para proteger la confidencialidad de cada familia.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Atribución de cuidado personal sin acuerdo',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Cuidado personal atribuido al entorno más estable',
        placeholder: true,
      },
      {
        date: 'Dic 2024',
        type: 'Cambio de tuición por entorno de riesgo',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Cuidado personal modificado · medidas de resguardo',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Acuerdo de cuidado personal compartido',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Acuerdo de corresponsabilidad aprobado',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Regularización de un acuerdo informal',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Cuidado personal formalizado ante el tribunal',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el cuidado personal',
    intro:
      'Si tienes un conflicto sobre con quién deben vivir los hijos, escríbenos por WhatsApp. La primera orientación es sin compromiso.',
    items: [
      {
        q: '¿Qué diferencia hay entre cuidado personal, tuición y patria potestad?',
        a: '«Tuición» es el nombre coloquial del cuidado personal: define con quién vive el hijo y quién atiende su crianza diaria. La patria potestad es distinta: es el conjunto de derechos sobre los bienes del hijo y su representación legal. Una persona puede tener el cuidado personal sin tener la patria potestad, y viceversa. Lo aclaramos según tu caso.',
      },
      {
        q: '¿Quién decide con quién viven los hijos?',
        a: 'Si los padres están de acuerdo, lo deciden ellos y lo formalizan ante el Tribunal de Familia. Si no hay acuerdo, decide el tribunal, y su único criterio es el interés superior del niño: con cuál de los padres —o en qué modalidad— el niño está mejor. No hay una preferencia automática por la madre o el padre.',
      },
      {
        q: '¿Existe el cuidado personal compartido en Chile?',
        a: 'Sí. La ley permite el cuidado personal compartido, en que ambos padres asumen de forma corresponsable la crianza. Requiere acuerdo de los padres y una organización clara de tiempos y responsabilidades. Estructuramos ese acuerdo para que funcione en la práctica y no solo en el papel.',
      },
      {
        q: '¿Puedo cambiar la tuición si el niño está en riesgo?',
        a: 'Sí. El cuidado personal se puede modificar cuando hay una causa calificada: negligencia, maltrato, un entorno que pone en riesgo al niño. Si la situación es urgente, además del cambio se pueden pedir medidas de resguardo inmediatas. No esperes: escríbenos apenas detectes el riesgo.',
      },
      {
        q: '¿El niño puede opinar sobre con quién quiere vivir?',
        a: 'Sí. El Tribunal de Familia debe oír al niño, niña o adolescente y considerar su opinión según su edad y madurez. No es que el niño «elija» de forma vinculante, pero su voluntad es un antecedente relevante que el tribunal pondera dentro del interés superior del niño.',
      },
      {
        q: '¿Tener el cuidado personal me da derecho a pensión de alimentos?',
        a: 'El padre o madre que tiene el cuidado personal puede demandar pensión de alimentos al otro, porque ambos deben contribuir a la mantención de los hijos. Cuidado personal y pensión son temas distintos pero conectados, y muchas veces se tramitan en conjunto. Te orientamos sobre ambos.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Dale al niño · una estructura estable',
    intro:
      'Cuéntanos tu situación y te decimos cómo fijar, regularizar o cambiar el cuidado personal. La primera orientación es sin compromiso.',
    waMessage:
      'Hola, necesito resolver el cuidado personal (tuición) de un niño en Copiapó. Mi situación es:',
    guarantees: [
      'Primera orientación sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'El interés del niño', line2: 'primero. Siempre.' },
    relatedServices: [
      {
        href: '/derecho-familiar/regimen-de-visitas',
        title: 'Régimen de visitas',
        body: 'El padre o madre que no tiene el cuidado personal conserva el derecho a ver a sus hijos.',
      },
      {
        href: '/derecho-familiar/pension-de-alimentos',
        title: 'Pensión de alimentos',
        body: 'Quien tiene el cuidado personal puede demandar la pensión. Suelen ir de la mano.',
      },
      {
        href: '/derecho-familiar/violencia-intrafamiliar',
        title: 'Violencia intrafamiliar',
        body: 'Si el cambio de tuición se debe a un entorno de violencia, actuamos con medidas urgentes.',
      },
    ],
  },
};
