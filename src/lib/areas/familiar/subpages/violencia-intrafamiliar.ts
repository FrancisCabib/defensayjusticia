import {
  MessageCircle,
  ClipboardList,
  Siren,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { FamiliarSubpageConfig } from './types';

/**
 * Subpágina familiar · Violencia intrafamiliar (VIF).
 *
 * Tipo: protección urgente. Time-critical — las medidas de protección se piden
 * y resuelven con rapidez, de ahí el chip rojo en el hero. Tono cuidado:
 * confidencialidad y «no estás sola/o» en todo el contenido.
 *
 * Reemplaza la página WP `/derecho-familiar/violencia-intra-familiar/`
 * (slug → `violencia-intrafamiliar`, con 301).
 */
export const violenciaIntrafamiliar: FamiliarSubpageConfig = {
  slug: 'violencia-intrafamiliar',
  url: '/derecho-familiar/violencia-intrafamiliar',
  oldUrl: '/derecho-familiar/violencia-intra-familiar',

  variants: { criticalDeadline: 'Medidas de protección urgentes' },

  meta: {
    title: 'Abogada VIF en Copiapó | Violencia Intrafamiliar',
    description:
      'Abogada de violencia intrafamiliar en Copiapó. Medidas de protección urgentes, denuncia y representación ante el Tribunal de Familia. Atención confidencial.',
  },

  hero: {
    eyebrow: 'Derecho Familiar · Violencia intrafamiliar',
    titlePlain: 'Abogada en',
    titleAccent: 'violencia intrafamiliar',
    titleEnd: 'en Copiapó',
    subhead:
      'Si vives agresiones, amenazas o cualquier forma de violencia dentro de tu familia, no tienes que enfrentarlo en silencio ni a solas. La ley contempla medidas que pueden protegerte —y proteger a tus hijos— con rapidez.\n\nTe acompañamos para denunciar, pedir medidas de protección y resguardar tus derechos ante el Tribunal de Familia de Copiapó, con total confidencialidad.',
    trustChips: [
      'Medidas de protección urgentes',
      'Atención confidencial',
      'Defensa de la víctima',
    ],
    stats: [
      { value: 'Ley', label: '20.066\nde VIF' },
      { value: 'Urgente', label: 'Medidas\ncautelares' },
      { value: '100%', label: 'Confidencial\ny reservado' },
    ],
    pullQuote:
      'Pedir ayuda no es exagerar. Es el primer paso para estar a salvo.',
    waMessage:
      'Hola, necesito ayuda por una situación de violencia intrafamiliar. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la violencia intrafamiliar',
    body:
      'La **violencia intrafamiliar (VIF)** es todo maltrato que afecte la vida o la integridad física o psíquica de quien tiene o tuvo una relación de familia o pareja, regulada en la **Ley 20.066**. Cuando no constituye delito, la conoce el **Tribunal de Familia**; cuando sí lo constituye —como el maltrato habitual— interviene la justicia penal. En ambos casos pueden dictarse **medidas de protección** rápidas: prohibición de acercamiento, salida del agresor del hogar y otras orientadas a frenar el riesgo.',
    sourceLink: {
      label: 'Ley 20.066 de Violencia Intrafamiliar (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=242648',
    },
  },

  consequences: {
    eyebrow: 'Por qué no esperar',
    h2: 'Frente a la violencia · el tiempo nunca juega a favor',
    intro:
      'La violencia intrafamiliar rara vez se detiene sola, y tiende a escalar. Actuar a tiempo, con respaldo, es lo que cambia el desenlace.',
    alone: {
      title: 'Si no denuncias o lo enfrentas sin apoyo',
      points: [
        'La situación de riesgo se mantiene, y muchas veces se agrava.',
        'No accedes a las medidas de protección que la ley contempla para ti.',
        'Tus hijos siguen expuestos a un entorno de violencia.',
        'Sin acompañamiento, el proceso se siente abrumador y se abandona.',
        'No quedan registrados los antecedentes que después serán clave.',
      ],
    },
    withUs: {
      title: 'Con acompañamiento legal desde el primer momento',
      points: [
        'Te escuchamos en reserva y te explicamos tus opciones sin presionarte.',
        'Pedimos medidas de protección urgentes para ti y para tus hijos.',
        'Presentamos la denuncia o demanda y te acompañamos en cada audiencia.',
        'Ordenamos los antecedentes que respaldan tu caso ante el tribunal.',
        'Coordinamos el resguardo del cuidado de los hijos y la pensión si aplica.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Medidas de protección',
    h2: 'Las medidas que · pueden protegerte',
    intro:
      'Frente a una situación de violencia intrafamiliar, el tribunal puede dictar medidas de protección con rapidez. Estas son las principales y cómo las gestionamos.',
    head: ['Medida de protección', 'Qué ordena', 'Cuándo se aplica', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Prohibición de acercamiento',
          'Prohíbe al agresor acercarse a la víctima, su hogar o su trabajo.',
          'Existe riesgo de una nueva agresión o de contacto intimidatorio.',
          'Pedimos la medida cautelar de inmediato, con los antecedentes.',
        ],
        critical: true,
      },
      {
        cells: [
          'Salida del agresor del hogar',
          'Obliga al agresor a abandonar el domicilio que comparte con la víctima.',
          'La convivencia mantiene o aumenta la situación de riesgo.',
          'Solicitamos la salida del hogar como medida de protección urgente.',
        ],
      },
      {
        cells: [
          'Prohibición de porte de armas',
          'Retira y prohíbe al agresor el porte y la tenencia de armas.',
          'Existe peligro para la integridad de la víctima o su familia.',
          'Pedimos la incautación y la prohibición ante el tribunal.',
        ],
      },
      {
        cells: [
          'Medidas accesorias',
          'Asistencia obligatoria a programas y, según el caso, monitoreo telemático.',
          'El tribunal busca prevenir que la violencia se repita.',
          'Hacemos seguimiento del cumplimiento efectivo de las medidas.',
        ],
      },
    ],
    note:
      'Medidas de la Ley 20.066. Si los hechos constituyen delito, el caso lo conoce la justicia penal; si no, el Tribunal de Familia. La urgencia y la medida concreta dependen de cada situación.',
  },

  process: {
    h2: 'Cómo te acompañamos · paso a paso',
    intro:
      'Cinco pasos pensados para protegerte primero y avanzar a tu ritmo, sin que tengas que enfrentar nada a solas.',
    steps: [
      {
        num: '01',
        when: 'Apenas nos escribes',
        what: 'Te escuchamos en reserva, sin juicios, y te explicamos con calma qué opciones tienes.',
        receive: 'Claridad sobre tus alternativas, sin presión para decidir.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Primeros días',
        what: 'Reunimos los antecedentes de tu situación con el cuidado y la confidencialidad que merece.',
        receive: 'Tu caso ordenado y respaldado, listo para presentar.',
        icon: ClipboardList,
      },
      {
        num: '03',
        when: 'Sin demora',
        what: 'Presentamos la denuncia o demanda y solicitamos las medidas de protección urgentes.',
        receive: 'Las medidas de protección pedidas ante el tribunal.',
        icon: Siren,
      },
      {
        num: '04',
        when: 'Audiencia',
        what: 'Te acompañamos y representamos en la audiencia, para que no enfrentes ese momento sola o solo.',
        receive: 'Representación y acompañamiento en la audiencia.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Después',
        what: 'Hacemos seguimiento del cumplimiento de las medidas y resguardamos a los hijos si corresponde.',
        receive: 'Seguimiento hasta que tu situación esté resguardada.',
        icon: ShieldCheck,
      },
    ],
    waMessage:
      'Hola, necesito ayuda y protección por una situación de violencia intrafamiliar en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué nos sirve saber para actuar',
    intro:
      'Estos antecedentes ayudan, pero ninguno es un requisito para empezar. Lo urgente es que nos escribas.',
    items: [
      'Tu cédula de identidad (o tus datos, si prefieres no enviar documentos).',
      'Una descripción de lo que está ocurriendo, hasta donde te sientas en confianza.',
      'Fechas o episodios relevantes que recuerdes.',
      'Constancias o denuncias previas en Carabineros, PDI o Fiscalía, si las hay.',
      'Certificados médicos o de atención, si existen.',
      'Datos de los hijos, si también están expuestos a la situación.',
    ],
    fallbackNote:
      'Si no tienes ningún documento, no importa: escríbenos igual. Lo primero siempre es tu seguridad; el resto lo construimos contigo, a tu ritmo y en reserva.',
  },

  lawyer: {
    h2: 'Quién te acompaña · en este proceso',
    lead: {
      name: 'Marcela Iriarte Arias',
      role: 'Abogada · Derecho de Familia',
      image: '/equipo/marcela-iriarte.webp',
      bio: 'Abogada especializada en Derecho de Familia, con práctica habitual ante el Tribunal de Familia de Copiapó. Lleva causas de violencia intrafamiliar, medidas de protección, cuidado personal y pensión de alimentos, con un trato cuidadoso y confidencial hacia quienes han vivido violencia.',
      emblematic:
        'Ha obtenido medidas de protección urgentes —prohibición de acercamiento y salida del agresor del hogar— para resguardar a víctimas de violencia intrafamiliar y a sus hijos en la Región de Atacama.',
      credentials: [
        'Derecho de Familia',
        'Violencia intrafamiliar',
        'Tribunal de Familia',
      ],
      waDirect:
        'Hola Marcela, vengo de la página de violencia intrafamiliar. Necesito ayuda y mi situación es:',
    },
    supportNote:
      'El estudio trabaja con psicólogos y profesionales del área psicosocial — un apoyo importante para acompañar a la víctima y para acreditar ante el tribunal el impacto de la violencia.',
  },

  resolvedCases: {
    h2: 'Situaciones que · se lograron resguardar',
    intro:
      'Selección anonimizada de causas de violencia intrafamiliar del estudio. Datos modificados y resguardados para proteger por completo la identidad de las personas.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Solicitud de medidas de protección urgentes',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Prohibición de acercamiento decretada',
        placeholder: true,
      },
      {
        date: 'Ene 2025',
        type: 'Salida del agresor del hogar común',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Salida del hogar ordenada · víctima resguardada',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'VIF con hijos expuestos a la situación',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Medidas de protección para la madre y los hijos',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Acompañamiento en denuncia y audiencia',
        venue: 'Tribunal de Familia de Copiapó',
        outcome: 'Medidas accesorias y seguimiento activo',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre violencia intrafamiliar',
    intro:
      'Si estás viviendo una situación de violencia, escríbenos por WhatsApp. Te atendemos con reserva absoluta y sin que tengas que decidir nada de inmediato.',
    items: [
      {
        q: '¿Qué cuenta como violencia intrafamiliar?',
        a: 'No es solo la violencia física. La Ley 20.066 incluye el maltrato psicológico, las amenazas, el control y el daño a la integridad de quien tiene o tuvo una relación de familia o de pareja. Si te sientes en riesgo o vulnerada dentro de tu entorno familiar, eso ya es motivo suficiente para buscar orientación.',
      },
      {
        q: '¿Es confidencial si los contacto?',
        a: 'Sí, completamente. La conversación queda amparada por el secreto profesional. Puedes escribirnos sin dar tu nombre completo si así te sientes más segura o seguro, y avanzar al ritmo que necesites. Lo primero es tu tranquilidad para poder hablar.',
      },
      {
        q: '¿Qué medidas de protección puedo pedir?',
        a: 'Según el caso, el tribunal puede ordenar la prohibición de que el agresor se acerque a ti, a tu hogar o a tu trabajo; la salida del agresor del domicilio común; la prohibición de porte de armas; y otras medidas accesorias como la asistencia obligatoria a programas. Evaluamos contigo cuáles pedir y con qué urgencia.',
      },
      {
        q: '¿La violencia intrafamiliar se ve en el Tribunal de Familia o es penal?',
        a: 'Depende de los hechos. Cuando la violencia no constituye un delito, el caso lo conoce el Tribunal de Familia. Cuando sí lo constituye —por ejemplo, el maltrato habitual o las lesiones— interviene la justicia penal. En ambos escenarios se pueden dictar medidas de protección, y nosotros te orientamos sobre la vía que corresponde.',
      },
      {
        q: '¿Qué pasa con mis hijos si denuncio?',
        a: 'La protección de los hijos es parte central del caso. Si los niños están expuestos a la violencia, pueden incluirse en las medidas de protección, y se puede resguardar su cuidado personal. Denunciar no te pone en riesgo de «perder» a tus hijos: al contrario, es una forma de protegerlos a ellos también.',
      },
      {
        q: '¿Tengo que tener pruebas para denunciar?',
        a: 'No necesitas llegar con un expediente armado. Tu relato es un antecedente válido y central. Los certificados médicos, constancias o testigos ayudan, pero no son un requisito para iniciar. Si los tienes, los usamos; si no, construimos el caso contigo. Lo importante es dar el primer paso.',
      },
    ],
  },

  ctaFinal: {
    h2: 'No estás sola · no estás solo',
    intro:
      'Cuéntanos lo que está pasando, con la confianza y el tiempo que necesites. Te atendemos con reserva absoluta y te decimos cómo protegerte.',
    waMessage:
      'Hola, necesito ayuda y protección por una situación de violencia intrafamiliar en Copiapó. Mi situación es:',
    guarantees: [
      'Atención confidencial y en reserva',
      'Medidas de protección urgentes',
      'Te explicamos antes de cada paso',
      'Acompañamiento en cada audiencia',
    ],
    mantra: { line1: 'Pedir ayuda', line2: 'es el primer acto de protección.' },
    relatedServices: [
      {
        href: '/derecho-familiar/cuidado-personal-tuicion',
        title: 'Cuidado personal (tuición)',
        body: 'Resguardamos con quién viven los hijos cuando hay un entorno de violencia.',
      },
      {
        href: '/derecho-familiar/regimen-de-visitas',
        title: 'Régimen de visitas',
        body: 'El régimen de visitas puede revisarse o suspenderse cuando hay riesgo para el niño.',
      },
      {
        href: '/derecho-familiar/adopcion-y-medidas-de-proteccion',
        title: 'Adopción y medidas de protección',
        body: 'Si la situación afecta directamente a un niño, pedimos medidas de protección para él.',
      },
    ],
  },
};
