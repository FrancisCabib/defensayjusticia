import {
  FileSearch,
  ClipboardList,
  Send,
  Scale,
  CalendarCheck,
} from 'lucide-react';
import type { FamiliarSubpageConfig } from './types';

/**
 * Subpágina familiar · Régimen de visitas.
 *
 * Tipo: relación directa y regular con los hijos. La tabla central son las
 * situaciones del régimen (acordado, judicial, incumplimiento, suspensión);
 * la fila de incumplimiento va marcada como crítica.
 *
 * Reemplaza la página WP `/derecho-familiar/regimen-de-visitas/`.
 */
export const regimenDeVisitas: FamiliarSubpageConfig = {
  slug: 'regimen-de-visitas',
  url: '/derecho-familiar/regimen-de-visitas',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Abogada de Régimen de Visitas en Copiapó | Defensa Familiar',
    description:
      '¿No te dejan ver a tus hijos? Abogada de régimen de visitas en Copiapó: fijación, cumplimiento y modificación ante el Tribunal de Familia.',
  },

  hero: {
    eyebrow: 'Derecho Familiar · Régimen de visitas',
    titlePlain: 'Abogada de',
    titleAccent: 'régimen de visitas',
    titleEnd: 'en Copiapó',
    subhead:
      'Ver a tus hijos cuando no vives con ellos no es una concesión que dependa de la buena voluntad del otro padre: es un derecho de los hijos y tuyo, que la ley llama relación directa y regular.\n\nTe ayudamos a fijar el régimen de visitas, a hacerlo cumplir cuando se incumple y a ajustarlo cuando las circunstancias cambian, siempre ante el Tribunal de Familia de Copiapó.',
    trustChips: [
      'Fijación del régimen',
      'Cumplimiento forzado',
      'Relación directa y regular',
    ],
    stats: [
      { value: 'Art. 229', label: 'Código\nCivil' },
      { value: 'Tribunal', label: 'de Familia\nCopiapó' },
      { value: 'Niño', label: 'Su bienestar\nprimero' },
    ],
    pullQuote:
      'Cuando se interrumpe el vínculo con un hijo, cada semana que pasa cuenta.',
    waMessage:
      'Hola, necesito ayuda con el régimen de visitas de mis hijos. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es el régimen de visitas',
    body:
      'El **régimen de visitas** es el nombre común de lo que la ley denomina **relación directa y regular**: el derecho y el deber del padre o madre que no tiene el cuidado personal de mantener un vínculo periódico con sus hijos. Está reconocido en el **Código Civil (Art. 229)** y lo resuelve el **Tribunal de Familia**. Puede fijarse por acuerdo de los padres o por sentencia, y siempre se establece pensando en el bienestar del niño, no en la conveniencia de los adultos.',
    sourceLink: {
      label: 'Ley 19.968 de Tribunales de Familia (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=229557',
    },
  },

  consequences: {
    eyebrow: 'Por qué actuar a tiempo',
    h2: 'Un vínculo interrumpido · es difícil de reconstruir después',
    intro:
      'El tiempo con un hijo no se recupera. Cuando las visitas se bloquean o no se cumplen, cada mes sin actuar deja una marca.',
    alone: {
      title: 'Si no fijas el régimen o no lo haces cumplir',
      points: [
        'Las visitas dependen del ánimo del otro padre, no de una regla clara.',
        'No tienes cómo exigir el cumplimiento si te niegan ver a tus hijos.',
        'El vínculo con tus hijos se debilita mientras el conflicto se alarga.',
        'Un acuerdo «de palabra» se rompe sin ninguna consecuencia.',
        'Pierdes etapas de la vida de tus hijos que no van a volver.',
      ],
    },
    withUs: {
      title: 'Con un régimen de visitas fijado y exigible',
      points: [
        'Fijamos días, horarios y vacaciones de forma clara y aprobada por el tribunal.',
        'Si te niegan las visitas, pedimos el cumplimiento forzado y apremios.',
        'Ampliamos el régimen cuando la relación con tus hijos lo permite.',
        'Lo modificamos cuando cambian el trabajo, el domicilio o las edades.',
        'Le damos a tus hijos un contacto estable y previsible con ambos padres.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Las situaciones del régimen',
    h2: 'Cómo se fija · y se hace cumplir el régimen',
    intro:
      'El régimen de visitas puede acordarse, fijarse judicialmente, hacerse cumplir o modificarse. Estas son las situaciones más frecuentes y lo que hacemos en cada una.',
    head: ['Situación', 'Qué significa', 'Cuándo aplica', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Régimen acordado',
          'Los padres fijan de común acuerdo los días, horarios y vacaciones.',
          'Hay acuerdo y disposición entre ambos padres.',
          'Redactamos el acuerdo y lo aprobamos ante el Tribunal de Familia.',
        ],
      },
      {
        cells: [
          'Régimen judicial',
          'El tribunal fija la relación directa y regular por sentencia.',
          'No hay acuerdo o el que existía dejó de respetarse.',
          'Demandamos la fijación del régimen ante el Tribunal de Familia.',
        ],
      },
      {
        cells: [
          'Incumplimiento',
          'El padre con el cuidado personal no respeta las visitas fijadas.',
          'El régimen existe pero, en los hechos, se bloquea.',
          'Pedimos el cumplimiento forzado y, si persiste, apremios.',
        ],
        critical: true,
      },
      {
        cells: [
          'Suspensión o modificación',
          'El régimen se ajusta o se suspende según el caso.',
          'Cambian las circunstancias, o el régimen pone en riesgo al niño.',
          'Solicitamos ampliar, modificar o suspender el régimen vigente.',
        ],
      },
    ],
    note:
      'La relación directa y regular se rige por el Código Civil y se tramita ante el Tribunal de Familia (Ley 19.968). Siempre se resuelve en función del bienestar del niño.',
  },

  process: {
    h2: 'Cómo aseguramos · tu régimen de visitas',
    intro:
      'Cinco pasos para fijar el régimen o para hacerlo cumplir cuando se está incumpliendo.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Evaluamos tu caso: si hay que fijar el régimen, hacerlo cumplir o modificarlo.',
        receive: 'Un diagnóstico claro de la acción que corresponde.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Reunimos los antecedentes del caso y proponemos un régimen realista de días y horarios.',
        receive: 'Una propuesta de régimen lista para presentar.',
        icon: ClipboardList,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Presentamos el acuerdo o la demanda de régimen de visitas ante el Tribunal de Familia.',
        receive: 'Tu solicitud ingresada formalmente al tribunal.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Audiencia',
        what: 'Comparecemos a la audiencia y defendemos un régimen que resguarde el vínculo con tus hijos.',
        receive: 'Representación en la audiencia del caso.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cumplimiento',
        what: 'Fijado el régimen, si no se respeta solicitamos su cumplimiento forzado y apremios.',
        receive: 'Un régimen de visitas estable y exigible.',
        icon: CalendarCheck,
      },
    ],
    waMessage:
      'Hola, necesito fijar o hacer cumplir un régimen de visitas en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu caso de visitas',
    intro:
      'Con estos antecedentes podemos armar el caso. Si te falta alguno, lo vemos contigo.',
    items: [
      'Certificado de nacimiento de cada hijo.',
      'Tu cédula de identidad y los datos del otro padre o madre.',
      'El acuerdo o la resolución de régimen anterior, si ya existía uno.',
      'Antecedentes de tu disponibilidad: trabajo, domicilio, horarios.',
      'Registro de las visitas que se hayan negado o incumplido, si aplica.',
      'Cualquier dato relevante sobre la rutina y necesidades de los hijos.',
    ],
    fallbackNote:
      'Si te están negando ver a tus hijos ahora mismo, escríbenos igual: no necesitas tener todo reunido para que iniciemos las gestiones.',
  },

  lawyer: {
    h2: 'Quién lleva · tu caso de visitas',
    lead: {
      name: 'Marcela Iriarte Arias',
      role: 'Abogada · Derecho de Familia',
      image: '/equipo/marcela-iriarte.webp',
      bio: 'Abogada especializada en Derecho de Familia, con práctica habitual ante el Tribunal de Familia de Copiapó. Lleva causas de régimen de visitas, cuidado personal, pensión de alimentos y divorcio, con un enfoque centrado en proteger el vínculo de los niños con ambos padres.',
      emblematic:
        'Ha logrado fijar regímenes de visitas claros y exigibles, y restablecer el contacto de padres con sus hijos pidiendo el cumplimiento forzado frente a la negativa del otro padre.',
      credentials: [
        'Derecho de Familia',
        'Tribunal de Familia',
        'Mediación familiar',
      ],
      waDirect:
        'Hola Marcela, vengo de la página de régimen de visitas. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con profesionales del área psicosocial cuando el caso lo requiere — útil para acreditar ante el tribunal qué régimen resguarda mejor el vínculo del niño con ambos padres.',
  },

  resolvedCases: {
    h2: 'Vínculos que · se lograron proteger',
    intro:
      'Selección anonimizada de causas de régimen de visitas del estudio. Datos modificados para proteger la confidencialidad de cada familia.',
    cases: [
      {
        date: 'Abr 2025',
        type: 'Fijación de régimen de visitas sin acuerdo previo',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Régimen fijado · días y vacaciones definidos',
        placeholder: true,
      },
      {
        date: 'Ene 2025',
        type: 'Incumplimiento reiterado del régimen de visitas',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Cumplimiento forzado decretado',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Ampliación del régimen por nueva rutina',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Régimen ampliado a favor del vínculo',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Régimen acordado tras mediación',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Acuerdo de visitas aprobado por el tribunal',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre el régimen de visitas',
    intro:
      'Si no te dejan ver a tus hijos o el acuerdo no se cumple, escríbenos por WhatsApp. La primera orientación es sin compromiso.',
    items: [
      {
        q: '¿Qué hago si no me dejan ver a mis hijos?',
        a: 'Si ya hay un régimen de visitas fijado y no se respeta, se puede pedir su cumplimiento forzado ante el Tribunal de Familia, e incluso apremios contra quien lo incumple. Si todavía no hay un régimen establecido, el paso es demandarlo. En ambos casos, mientras antes se actúe, mejor: el vínculo con los hijos no espera.',
      },
      {
        q: '¿El régimen de visitas es lo mismo que la relación directa y regular?',
        a: 'Sí. «Régimen de visitas» es el nombre coloquial; la ley lo llama «relación directa y regular». Es el derecho y el deber del padre o madre que no tiene el cuidado personal de mantener un contacto periódico y significativo con sus hijos. No es solo «visitar»: es sostener un vínculo real.',
      },
      {
        q: '¿Puedo ver a mis hijos si no estoy al día con la pensión?',
        a: 'Sí. El régimen de visitas y la pensión de alimentos son obligaciones distintas. No pagar la pensión no hace perder el derecho a relación directa y regular, y tampoco se puede usar la pensión impaga como excusa para negar las visitas. Son temas separados, y así los aborda el tribunal.',
      },
      {
        q: '¿Puede un abuelo o abuela pedir un régimen de visitas?',
        a: 'El vínculo del niño con su familia extendida también puede protegerse. Cuando es en beneficio del niño, abuelos u otros parientes cercanos pueden solicitar al Tribunal de Familia una relación directa y regular. Lo evaluamos según el caso y el interés del niño.',
      },
      {
        q: '¿Se puede modificar un régimen de visitas ya fijado?',
        a: 'Sí. El régimen se puede ampliar, reducir o reorganizar cuando cambian las circunstancias: un nuevo trabajo, un cambio de ciudad, el crecimiento de los hijos. Se solicita al Tribunal de Familia acreditando el cambio. También puede suspenderse si el régimen llegara a poner en riesgo al niño.',
      },
      {
        q: '¿Sirve de algo un acuerdo de visitas hecho entre los padres?',
        a: 'Un acuerdo entre los padres es un buen punto de partida, pero «de palabra» no es exigible. Para que tenga fuerza legal y se pueda hacer cumplir, debe presentarse ante el Tribunal de Familia y ser aprobado. Redactamos y formalizamos ese acuerdo para que de verdad te respalde.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Protege tu vínculo · con tus hijos',
    intro:
      'Cuéntanos tu situación y te decimos cómo fijar o hacer cumplir el régimen de visitas. La primera orientación es sin compromiso.',
    waMessage:
      'Hola, necesito ayuda con el régimen de visitas de mis hijos en Copiapó. Mi situación es:',
    guarantees: [
      'Primera orientación sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Ver a tus hijos', line2: 'no es un favor: es un derecho.' },
    relatedServices: [
      {
        href: '/derecho-familiar/cuidado-personal-tuicion',
        title: 'Cuidado personal (tuición)',
        body: 'El régimen de visitas existe cuando el cuidado personal lo tiene el otro padre.',
      },
      {
        href: '/derecho-familiar/pension-de-alimentos',
        title: 'Pensión de alimentos',
        body: 'Visitas y pensión son obligaciones distintas. Te orientamos sobre ambas.',
      },
      {
        href: '/derecho-familiar/divorcio',
        title: 'Divorcio',
        body: 'El régimen de visitas se regula dentro del acuerdo del divorcio cuando hay hijos.',
      },
    ],
  },
};
