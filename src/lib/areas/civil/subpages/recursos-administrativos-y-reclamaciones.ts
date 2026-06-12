import {
  FileSearch,
  Mail,
  Building2,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type { CivilSubpageConfig } from './types';

/**
 * Subpágina civil · Recursos administrativos y reclamaciones.
 *
 * Tipo: derecho administrativo (mantenido en el clúster civil por decisión
 * del cliente). La tabla central son los 6 recursos del derecho
 * administrativo chileno (reposición, jerárquico, extraordinario de
 * revisión, reclamación municipal, dictamen de Contraloría, nulidad de
 * derecho público) con sus plazos y autoridad competente. Es el dato más
 * crítico, porque la mayoría de los recursos administrativos tienen plazos
 * de días, no de meses.
 *
 * Reemplaza la página WP `/derecho-civil/recursos-administrativos-y-reclamaciones/`.
 */
export const recursosAdministrativosYReclamaciones: CivilSubpageConfig = {
  slug: 'recursos-administrativos-y-reclamaciones',
  url: '/derecho-civil/recursos-administrativos-y-reclamaciones',
  oldUrl: '/derecho-civil/recursos-administrativos-y-reclamaciones',

  variants: { criticalDeadline: '5 días para reposición y jerárquico' },

  meta: {
    title: 'Recursos Administrativos en Copiapó | Defensa & Justicia',
    description:
      'Abogado de recursos administrativos en Copiapó: reposición, jerárquico y reclamaciones ante Contraloría. Plazos críticos. Ley 19.880. Honorarios fijos.',
  },

  hero: {
    eyebrow: 'Derecho Civil · Administrativo',
    titlePlain: 'Abogado de',
    titleAccent: 'recursos administrativos',
    titleEnd: 'en Copiapó',
    subhead:
      'Una multa de Carabineros, una sanción del SEC, una resolución municipal que rechaza un permiso, un sumario interno: el Estado dicta miles de actos administrativos al año, y la mayoría de ellos pueden impugnarse. Pero los plazos son cortos: 5 días para reposición, 30 para una reclamación municipal.\n\nLitigamos recursos administrativos ante el órgano emisor, su superior jerárquico, la Contraloría General y los tribunales contencioso-administrativos.',
    trustChips: [
      'Ley 19.880 · Bases de Procedimientos',
      'Reposición y jerárquico en 5 días',
      'Contraloría y Tribunal de Letras',
    ],
    stats: [
      { value: '5', label: 'Días para\nreposición' },
      { value: '30', label: 'Días reclamo\nmunicipal' },
      { value: '6', label: 'Recursos\ndisponibles' },
    ],
    pullQuote:
      'El acto administrativo se ejecuta apenas se notifica. Recurrirlo a tiempo es la única forma de suspender sus efectos.',
    waMessage:
      'Hola, recibí una multa / sanción / resolución administrativa en Copiapó y necesito impugnarla. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son los recursos administrativos',
    body:
      'Los **recursos administrativos** son las vías que la **Ley 19.880 sobre Bases de los Procedimientos Administrativos** entrega al particular para impugnar un **acto administrativo** —una multa, una resolución, un decreto, un dictamen— ante la propia administración. Los principales son **reposición** (ante el mismo órgano que dictó el acto) y **jerárquico** (ante el superior). Plazo: **5 días hábiles** desde la notificación. Agotada la vía administrativa, queda la **justicia ordinaria** (tribunales civiles, contencioso-administrativos especiales) o la **Contraloría General de la República**.',
    sourceLink: {
      label: 'Ley 19.880 de Bases de Procedimientos Administrativos (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=210676',
    },
  },

  consequences: {
    eyebrow: 'Por qué el plazo es lo que decide',
    h2: 'Pasados 5 días · el acto se vuelve firme y se cobra',
    intro:
      'A diferencia del derecho civil, donde los plazos se cuentan en años, el derecho administrativo se cuenta en días hábiles. Perder el plazo de reposición casi siempre significa pagar.',
    alone: {
      title: 'Si no recurres dentro de los plazos',
      points: [
        'La multa o sanción se cobra coactivamente vía Tesorería.',
        'La resolución se ejecuta (cierre, demolición, denegación) sin más trámite.',
        'Pierdes la vía administrativa y solo te queda la judicial (más cara y larga).',
        'Algunos casos exigen agotar la vía administrativa antes de ir a tribunales.',
        'Si tu RUT queda con sanción firme, puede afectar contratos y licitaciones futuras.',
      ],
    },
    withUs: {
      title: 'Con el recurso bien interpuesto',
      points: [
        'Te decimos en 24 horas qué recurso corresponde y con qué causales.',
        'Redactamos reposición y jerárquico en subsidio dentro de los 5 días.',
        'Pedimos la suspensión del acto cuando hay perjuicio irreparable.',
        'Escalamos a Contraloría con denuncia documentada si la administración no responde.',
        'Si la vía administrativa se agota, presentamos reclamación ante tribunal competente.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Los 6 recursos disponibles',
    h2: 'Qué recurso · y ante qué autoridad',
    intro:
      'Cada acto administrativo admite recursos distintos según el órgano emisor. Identificar el correcto y respetar el plazo es la diferencia entre impugnar y pagar.',
    head: [
      'Recurso',
      'Quién lo conoce',
      'Plazo desde notificación',
      'Qué hacemos',
    ],
    rows: [
      {
        cells: [
          'Reposición',
          'El mismo órgano que dictó el acto.',
          '5 días hábiles',
          'Redactamos con causales legales y solicitud de suspensión.',
        ],
        critical: true,
      },
      {
        cells: [
          'Jerárquico (subsidiario)',
          'Superior jerárquico del órgano que dictó.',
          '5 días hábiles (junto con reposición)',
          'Escalamos al superior si rechazan la reposición.',
        ],
        critical: true,
      },
      {
        cells: [
          'Extraordinario de revisión',
          'El órgano que dictó el acto.',
          '1 año desde notificación',
          'Casos calificados: error grave, prueba nueva, vicio.',
        ],
      },
      {
        cells: [
          'Reclamación municipal',
          'Alcalde y luego Corte de Apelaciones de Copiapó.',
          '30 días',
          'Reclamo contra actos del municipio (permisos, patentes, sanciones).',
        ],
      },
      {
        cells: [
          'Dictamen de Contraloría',
          'Contraloría General de la República.',
          'Sin plazo legal — práctica recomienda no demorar',
          'Solicitud de dictamen o denuncia documentada.',
        ],
      },
      {
        cells: [
          'Nulidad de derecho público',
          'Juzgado Civil (acción ordinaria).',
          '5 años (jurisprudencia mayoritaria)',
          'Demanda por acto dictado fuera de competencia o sin investidura.',
        ],
      },
    ],
    note:
      'Plazos referenciales bajo la Ley 19.880 y la Ley Orgánica de Municipalidades. Algunos sectores (SII, Inspección del Trabajo, SEC, Salud) tienen procedimientos especiales con sus propios plazos — los revisamos al evaluar el caso.',
  },

  process: {
    h2: 'Cómo recurrimos · tu acto administrativo',
    intro:
      'Cinco pasos donde el plazo es lo primero a proteger. La reposición debe ingresarse antes del día 5, sin excepciones.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos la notificación, la fecha exacta y los vicios del acto recurrible.',
        receive: 'Diagnóstico del recurso correcto y plazo crítico marcado.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Días 2-4',
        what: 'Redactamos la reposición con causales legales y, en subsidio, el recurso jerárquico.',
        receive: 'Recursos redactados, listos para ingresar.',
        icon: Mail,
      },
      {
        num: '03',
        when: 'Día 5 o antes',
        what: 'Ingresamos los recursos por la vía formal del órgano (OIRS, oficina de partes, plataforma digital).',
        receive: 'Recursos ingresados con cargo de recepción.',
        icon: Building2,
      },
      {
        num: '04',
        when: 'Resolución administrativa',
        what: 'Seguimos la tramitación, complementamos prueba y respondemos requerimientos.',
        receive: 'Resolución de la administración sobre el recurso.',
        icon: ShieldCheck,
      },
      {
        num: '05',
        when: 'Vía judicial o Contraloría',
        what: 'Si la administración rechaza o no responde, escalamos a Contraloría o reclamación judicial.',
        receive: 'Reclamación ante Corte o demanda ante Juzgado Civil.',
        icon: Scale,
      },
    ],
    waMessage:
      'Hola, necesito recurrir un acto administrativo en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu recurso',
    intro:
      'Los recursos administrativos se ganan con plazo y con prueba documental. Si trae lo siguiente, partimos el mismo día.',
    items: [
      'Notificación del acto (resolución, multa, decreto) con fecha y cargo de recepción.',
      'Antecedentes del procedimiento previo (sumario, denuncia, expediente).',
      'Documentación que acredite tus argumentos (contratos, permisos, peritajes).',
      'Identificación del órgano emisor y datos de su jefe de servicio.',
      'Si es municipal: ordenanzas o decretos relacionados.',
      'Antecedentes de notificaciones o requerimientos anteriores del mismo organismo.',
    ],
    fallbackNote:
      'Si no tienes la notificación a la mano pero recuerdas la fecha aproximada, igual partimos: lo primero es no perder el plazo de los 5 días.',
  },

  lawyer: {
    h2: 'Quién litiga · tu recurso administrativo',
    lead: {
      name: 'Jorge Véliz Muñoz',
      role: 'Abogado · Civil y Administrativo',
      image: '/equipo/jorge-veliz.webp',
      bio: 'Abogado especializado en Derecho Administrativo con práctica regular ante municipios, superintendencias, la Contraloría Regional de Atacama y la Corte de Apelaciones de Copiapó. Litiga reposiciones, recursos jerárquicos, reclamaciones municipales y denuncias ante Contraloría con foco en el cumplimiento del plazo y en la fundamentación legal sólida.',
      emblematic:
        'Ha obtenido revocaciones parciales y totales de multas administrativas vía reposición, dictámenes favorables de la Contraloría Regional y sentencias favorables en reclamaciones municipales ante la Corte de Apelaciones de Copiapó.',
      credentials: [
        'Ley 19.880',
        'Contraloría General de la República',
        'Reclamaciones municipales',
        'Recursos ante superintendencias',
      ],
      waDirect:
        'Hola Jorge, vengo de la página de recursos administrativos. Tengo un acto que impugnar:',
    },
    supportNote:
      'El estudio coordina con peritos según la materia (urbanismo, sanitaria, ambiental) y tiene experiencia en el tránsito de los recursos hacia la vía judicial cuando la administración rechaza o guarda silencio.',
  },

  resolvedCases: {
    h2: 'Recursos que · cambiaron el acto administrativo',
    intro:
      'Selección anonimizada de recursos administrativos tramitados por el estudio. Datos modificados para proteger la confidencialidad de los recurrentes.',
    cases: [
      {
        date: 'Abr 2025',
        type: 'Reposición contra multa municipal por construcción',
        venue: 'Municipalidad de Copiapó',
        outcome: 'Reposición acogida · multa anulada',
        placeholder: true,
      },
      {
        date: 'Feb 2025',
        type: 'Reclamación municipal por rechazo de patente',
        venue: 'Corte de Apelaciones de Copiapó',
        outcome: 'Reclamación acogida · patente otorgada',
        placeholder: true,
      },
      {
        date: 'Nov 2024',
        type: 'Denuncia a Contraloría por silencio administrativo',
        venue: 'Contraloría Regional de Atacama',
        outcome: 'Dictamen favorable · órgano obligado a resolver',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Jerárquico contra sanción de superintendencia',
        venue: 'Superintendencia · Santiago',
        outcome: 'Sanción rebajada · multa fraccionada',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre recursos administrativos',
    intro:
      'Si te notificaron una multa o resolución, escríbenos por WhatsApp con la fecha de notificación. El plazo de 5 días es crítico — empezamos el mismo día.',
    items: [
      {
        q: '¿Cuántos días tengo para recurrir una multa o resolución administrativa?',
        a: 'La regla general de la Ley 19.880 es de 5 días hábiles desde la notificación para interponer reposición. El mismo plazo aplica para el jerárquico en subsidio. Algunos sectores tienen plazos especiales: reclamaciones municipales (30 días), multas del SII o de la Inspección del Trabajo (procedimientos propios). Lo primero que revisamos es la fecha exacta de notificación.',
      },
      {
        q: '¿Conviene presentar reposición sola o reposición con jerárquico en subsidio?',
        a: 'Casi siempre conviene presentar ambas en un solo escrito: la reposición ante el mismo órgano y, en subsidio (si rechaza), el jerárquico ante el superior. Así protege ambas vías en el mismo plazo de 5 días. Si solo presentas reposición y rechazan, perdiste el jerárquico.',
      },
      {
        q: '¿Recurrir suspende la ejecución del acto (la multa o el cierre)?',
        a: 'No automáticamente. La ejecución del acto continúa salvo que pidamos expresamente la suspensión y el órgano la conceda. Por eso siempre la solicitamos en el mismo escrito, fundando que la ejecución causa perjuicio irreparable. Si la administración no suspende, podemos pedirla ante Contraloría o ante el tribunal competente.',
      },
      {
        q: '¿Qué hago si la administración no me responde en plazo?',
        a: 'La Ley 19.880 fija plazos para resolver. Si vencen sin respuesta, opera el silencio: negativo en algunos casos (se entiende rechazado y queda habilitada la vía judicial) o positivo en otros (se entiende acogido). En paralelo, podemos denunciar ante Contraloría por incumplimiento del deber de resolver.',
      },
      {
        q: '¿Y si ya pasaron los 5 días? ¿Tengo alguna vía?',
        a: 'Sí, pero más limitadas. Si pasaron los 5 días, queda el recurso extraordinario de revisión (en casos calificados, hasta 1 año), la nulidad de derecho público ante el Juzgado Civil (hasta 5 años, según jurisprudencia) o, en casos graves, la acción de protección ante la Corte de Apelaciones (30 días desde el acto u omisión). Cada vía tiene requisitos estrictos.',
      },
      {
        q: '¿Sirve denunciar a Contraloría o solo pierdo tiempo?',
        a: 'Sirve, pero hay que usarlo bien. La Contraloría dicta dictámenes obligatorios para la administración: en materias bien fundadas, ordena revocar el acto. Una denuncia mal armada (sin documentación o sin marco legal) suele archivarse. Por eso preparamos las denuncias con fundamento jurídico completo.',
      },
      {
        q: '¿Cuánto cuesta interponer estos recursos?',
        a: 'Pactamos honorario fijo por escrito según la complejidad del acto y la cantidad de vías a usar (reposición y jerárquico simultáneos, denuncia a Contraloría, reclamación judicial). No hay aranceles ni costas en los recursos administrativos: la reposición y el jerárquico se interponen gratis ante el órgano.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Recurre dentro de los 5 días · antes de que el acto se vuelva firme',
    intro:
      'Cuéntanos qué te notificaron, cuándo y por qué órgano. Te decimos el mismo día qué recurso corresponde y empezamos a redactarlo. El plazo no perdona.',
    waMessage:
      'Hola, necesito recurrir un acto administrativo en Copiapó. Tengo plazos:',
    guarantees: [
      'Diagnóstico en 24 horas hábiles',
      'Honorario fijo por escrito',
      'Reposición y jerárquico en un solo escrito',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'El plazo no perdona,', line2: 'el acto bien recurrido tampoco.' },
    relatedServices: [
      {
        href: '/derecho-civil/responsabilidad-civil',
        title: 'Responsabilidad civil',
        body: 'Indemnización por falta de servicio del Estado cuando el acto causó daño.',
      },
      {
        href: '/derecho-tributario',
        title: 'Derecho Tributario',
        body: 'Reclamación tributaria ante el SII y el TTA: procedimientos especiales y plazos propios.',
      },
      {
        href: '/derecho-laboral',
        title: 'Derecho Laboral',
        body: 'Multas de la Inspección del Trabajo: reposición y reclamo judicial laboral.',
      },
    ],
  },
};
