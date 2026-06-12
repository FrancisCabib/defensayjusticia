import {
  FileSearch,
  Camera,
  Calculator,
  Send,
  Coins,
} from 'lucide-react';
import type { CivilSubpageConfig } from './types';

/**
 * Subpágina civil · Responsabilidad civil.
 *
 * Tipo: acción de indemnización de perjuicios (contractual o
 * extracontractual). La tabla central son los 4 tipos de daño indemnizable
 * (emergente, lucro cesante, daño moral, daño físico) con cómo se prueban,
 * porque la prueba —no el derecho— es lo que decide cuánto se cobra.
 *
 * Reemplaza la página WP `/derecho-civil/responsabilidad-civil/`.
 */
export const responsabilidadCivil: CivilSubpageConfig = {
  slug: 'responsabilidad-civil',
  url: '/derecho-civil/responsabilidad-civil',
  oldUrl: '/derecho-civil/responsabilidad-civil',

  variants: { criticalDeadline: '4 años desde el daño: prescripción' },

  meta: {
    title: 'Indemnización Daños y Perjuicios Copiapó | Abogado Civil',
    description:
      'Abogado de responsabilidad civil en Copiapó: indemnización por daño emergente, lucro cesante y daño moral. Negligencias y accidentes. Honorarios fijos.',
  },

  hero: {
    eyebrow: 'Derecho Civil · Indemnización',
    titlePlain: 'Abogado de',
    titleAccent: 'responsabilidad civil',
    titleEnd: 'en Copiapó',
    subhead:
      'Cuando alguien te causa un daño —un accidente, una negligencia, un incumplimiento— la ley te permite exigir su reparación íntegra: lo que perdiste, lo que dejaste de ganar y el sufrimiento. Pero el cuánto y el cómo dependen casi por completo de la prueba.\n\nLitigamos indemnizaciones por daños y perjuicios ante el Juzgado Civil de Copiapó, con cuantificación pericial del daño emergente, del lucro cesante y del daño moral.',
    trustChips: [
      'Contractual y extracontractual',
      'Daño emergente · lucro cesante · moral',
      'Plazo crítico de prescripción',
    ],
    stats: [
      { value: '4', label: 'Tipos de\ndaño indemnizable' },
      { value: '4 años', label: 'Prescripción\nextracontractual' },
      { value: '5 años', label: 'Prescripción\ncontractual' },
    ],
    pullQuote:
      'En responsabilidad civil, el derecho lo tienes desde el daño. El cobro lo decide la prueba.',
    waMessage:
      'Hola, sufrí un daño en Copiapó y necesito evaluar una indemnización. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la responsabilidad civil',
    body:
      'La **responsabilidad civil** es la obligación de **indemnizar el daño causado** a otra persona. Puede ser **contractual**, cuando una de las partes incumple un contrato (Arts. 1545 y siguientes del Código Civil), o **extracontractual**, cuando el daño se produce sin contrato previo —accidentes, negligencias, hechos ilícitos— (Arts. 2314 y siguientes). En ambos casos, hay que probar **culpa o dolo**, el **daño** y la **relación causal** entre el hecho y el daño. La indemnización comprende **daño emergente**, **lucro cesante** y, cuando procede, **daño moral**.',
    sourceLink: {
      label: 'Código Civil · De los delitos y cuasidelitos (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=172986&idParte=8717789',
    },
  },

  consequences: {
    eyebrow: 'Por qué no es solo "demandar y listo"',
    h2: 'Sin prueba bien construida · la indemnización se queda en el papel',
    intro:
      'La sentencia favorable no es el final del juicio: es cuando empieza el cobro. Y el monto que el tribunal fija depende casi por entero del peritaje y de la documentación que se haya acompañado.',
    alone: {
      title: 'Si demandas sin estrategia probatoria',
      points: [
        'Sin peritaje, el tribunal fija un monto bajo o rechaza el daño moral.',
        'Sin boletas, presupuestos ni declaraciones, el daño emergente queda sin fundar.',
        'El plazo de prescripción corre — 4 años extracontractual, 5 contractual.',
        'Si demandas en sede equivocada (penal en vez de civil), pierdes tiempo.',
        'Sin investigación de la solvencia del demandado, ganas una sentencia incobrable.',
      ],
    },
    withUs: {
      title: 'Con la demanda bien construida',
      points: [
        'Coordinamos peritajes (médicos, contables, técnicos) según el tipo de daño.',
        'Cuantificamos lucro cesante con base contable, no estimaciones a ojo.',
        'Demandamos antes de la prescripción, con sumario por nuevos hechos si aparecen.',
        'Evaluamos si conviene la sede penal con demanda civil, o solo la civil.',
        'Investigamos solvencia y bienes embargables antes de invertir años en juicio.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Los 4 tipos de daño indemnizable',
    h2: 'Qué daño · te puedes indemnizar',
    intro:
      'La indemnización tiene que ser íntegra: cubrir todo el daño y no más que el daño. Distinguir los tipos define qué prueba ofrecer y cuánto pedir.',
    head: [
      'Tipo de daño',
      'Cuándo se indemniza',
      'Cómo se prueba',
      'Qué hacemos',
    ],
    rows: [
      {
        cells: [
          'Daño emergente',
          'Pérdida material concreta: auto chocado, casa dañada, gastos médicos pagados.',
          'Boletas, peritajes, presupuestos, facturas.',
          'Cuantificación documental y prueba pericial técnica.',
        ],
      },
      {
        cells: [
          'Lucro cesante',
          'Lo que la víctima dejó de ganar: días sin trabajar, contratos truncados, negocio perdido.',
          'Declaraciones de impuestos, contratos, peritaje contable.',
          'Peritaje contable + prueba documental de ingresos.',
        ],
      },
      {
        cells: [
          'Daño moral',
          'Sufrimiento psíquico, lesión a la honra, dolor por muerte de familiar.',
          'Declaraciones, peritaje psicológico, máximas de experiencia.',
          'Demanda con monto fundado y peritaje psicológico cuando procede.',
        ],
      },
      {
        cells: [
          'Daño físico (corporal)',
          'Lesiones a la persona: incapacidad temporal, permanente, secuelas.',
          'Informe médico-legal, peritaje del Servicio Médico Legal.',
          'Coordinación con perito médico + cuantificación por baremos.',
        ],
        critical: true,
      },
    ],
    note:
      'Plazos de prescripción: 4 años desde el hecho dañoso para la responsabilidad extracontractual (Art. 2332 CC); 5 años para la contractual (Art. 2515 CC). En casos de víctima menor de edad o con incapacidad, los plazos pueden suspenderse.',
  },

  process: {
    h2: 'Cómo construimos · tu demanda de indemnización',
    intro:
      'Cinco pasos donde la prueba se arma antes de demandar: una demanda bien fundada decide el monto y la rapidez del juicio.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos el hecho dañoso, los responsables, la sede competente y la prescripción.',
        receive: 'Diagnóstico de viabilidad y estrategia probatoria.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Reunimos prueba documental: boletas, contratos, informes médicos, fotos del daño.',
        receive: 'Carpeta probatoria base para la demanda.',
        icon: Camera,
      },
      {
        num: '03',
        when: 'Peritajes',
        what: 'Coordinamos peritos médicos, contables y técnicos según el tipo de daño.',
        receive: 'Informes periciales que cuantifican el daño.',
        icon: Calculator,
      },
      {
        num: '04',
        when: 'Demanda',
        what: 'Demandamos al Juzgado Civil de Copiapó con cuantificación detallada y prueba ofrecida.',
        receive: 'Demanda ingresada con monto fundado.',
        icon: Send,
      },
      {
        num: '05',
        when: 'Juicio y cobro',
        what: 'Litigamos hasta sentencia y, si la otra parte no paga, ejecutamos forzadamente.',
        receive: 'Indemnización pagada o producto del embargo aplicado.',
        icon: Coins,
      },
    ],
    waMessage:
      'Hola, necesito demandar una indemnización por daños en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu indemnización',
    intro:
      'La prueba se arma desde el día 1. Mientras más documentación tengas, más alta y más rápido cobrable es la indemnización.',
    items: [
      'Fecha y descripción detallada del hecho dañoso.',
      'Identificación del responsable (RUT, empresa, aseguradora).',
      'Boletas, presupuestos, facturas de los gastos asumidos.',
      'Informes médicos, partes policiales o constancias.',
      'Fotografías o videos del daño material o personal.',
      'Contratos, correos o mensajes que acrediten la relación con el demandado.',
      'Liquidaciones de sueldo o declaraciones de impuestos (para lucro cesante).',
    ],
    fallbackNote:
      'Si no tienes toda la documentación, no esperes: empieza igual. Muchos antecedentes los podemos pedir por oficio o reconstituir con peritajes.',
  },

  lawyer: {
    h2: 'Quién litiga · tu indemnización',
    lead: {
      name: 'Jorge Véliz Muñoz',
      role: 'Abogado · Civil y Administrativo',
      image: '/equipo/jorge-veliz.webp',
      bio: 'Abogado especializado en Derecho Civil con litigación habitual de acciones de indemnización contractual y extracontractual ante el Juzgado Civil de Copiapó. Construye demandas con peritaje contable, médico o técnico según el tipo de daño, e investiga la solvencia del demandado antes de partir.',
      emblematic:
        'Ha obtenido sentencias favorables en demandas por daño emergente y lucro cesante con peritaje contable, y en acciones por daño moral en casos de incumplimiento contractual grave.',
      credentials: [
        'Responsabilidad civil',
        'Juzgado Civil de Copiapó',
        'Prueba pericial',
        'Acción civil dentro del proceso penal',
      ],
      waDirect:
        'Hola Jorge, vengo de la página de responsabilidad civil. Mi situación es:',
    },
    supportNote:
      'El estudio coordina con peritos médicos, contables e ingenieros, y con el área penal cuando conviene ejercer la acción civil dentro del proceso penal.',
  },

  resolvedCases: {
    h2: 'Indemnizaciones que · efectivamente se cobraron',
    intro:
      'Selección anonimizada de demandas por daños y perjuicios tramitadas por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'May 2025',
        type: 'Indemnización por daño emergente y lucro cesante',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Sentencia favorable · pago íntegro tras embargo',
        placeholder: true,
      },
      {
        date: 'Feb 2025',
        type: 'Daño moral por incumplimiento contractual grave',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Daño moral reconocido · monto significativo',
        placeholder: true,
      },
      {
        date: 'Nov 2024',
        type: 'Indemnización extracontractual por accidente',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Aseguradora condenada · pago en cuotas',
        placeholder: true,
      },
      {
        date: 'Ago 2024',
        type: 'Acción civil dentro del proceso penal',
        venue: 'Juzgado de Garantía + Civil',
        outcome: 'Indemnización fijada en sentencia penal · cobrada',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre responsabilidad civil',
    intro:
      'Si sufriste un daño y quieres saber si vale la pena demandar, escríbenos por WhatsApp con la fecha del hecho. Lo primero es revisar la prescripción.',
    items: [
      {
        q: '¿En cuánto tiempo prescribe la acción de indemnización?',
        a: 'La responsabilidad extracontractual prescribe en 4 años desde el hecho dañoso (Art. 2332 del Código Civil). La contractual, en 5 años desde que la obligación se hizo exigible (Art. 2515). En casos de víctima menor de edad o con incapacidad, los plazos pueden suspenderse hasta que cese el impedimento.',
      },
      {
        q: '¿Puedo demandar daño moral o solo daño material?',
        a: 'Sí, el daño moral es indemnizable en Chile tanto en responsabilidad contractual como extracontractual. Su monto lo fija el tribunal apreciando el sufrimiento, la magnitud del hecho y los precedentes. Para reforzarlo conviene acompañar peritaje psicológico y declaraciones de familiares y testigos.',
      },
      {
        q: '¿Conviene la sede penal con acción civil, o solo la civil?',
        a: 'Depende. Si el hecho es delito (lesiones, hurto, estafa), puede convenir la acción civil dentro del proceso penal: aprovechas la prueba penal y el monto se fija en la misma sentencia. Si no hay delito o el proceso penal terminará por archivo, conviene ir directo a sede civil. Lo evaluamos caso a caso.',
      },
      {
        q: '¿El demandado tiene seguro? ¿Puedo demandar a la aseguradora directamente?',
        a: 'Si hay seguro obligatorio (SOAP en accidentes vehiculares) o de responsabilidad civil voluntaria, podemos demandar al responsable y a la aseguradora conjuntamente. Esto mejora la posibilidad de cobro: la aseguradora paga hasta el límite de la póliza y el responsable, el resto.',
      },
      {
        q: '¿Cuánto puedo pedir de indemnización?',
        a: 'No hay tope legal. El daño emergente se prueba con documentos (boletas, presupuestos); el lucro cesante con peritaje contable; el daño moral lo fija el tribunal. Cuantificamos cada partida fundadamente — pedir un monto desproporcionado debilita la demanda y baja las costas eventuales.',
      },
      {
        q: 'El responsable no tiene bienes. ¿Igual demando?',
        a: 'Investigamos solvencia antes de partir. Si efectivamente no hay bienes, evaluamos si conviene demandar para interrumpir la prescripción y embargar bienes futuros, o derivar a una negociación. Una sentencia incobrable es un costo sin retorno; mejor saberlo antes que después.',
      },
      {
        q: '¿Cuánto cuestan tus honorarios para esta acción?',
        a: 'Trabajamos con dos modelos: honorario fijo cuando el daño está bien acreditado y el cobro es probable, o cuota litis (porcentaje del cobro efectivo) cuando el éxito y el monto son inciertos. A esto se suma el gasto efectivo de peritajes. Te entregamos el modelo y el presupuesto antes de empezar.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Repara el daño · antes de que prescriba',
    intro:
      'Cuéntanos qué pasó, cuándo ocurrió y qué prueba tienes. Te decimos si la acción está viva, qué se puede pedir y qué prueba conviene ir armando.',
    waMessage:
      'Hola, necesito evaluar una demanda de indemnización en Copiapó. Mi situación es:',
    guarantees: [
      'Honorario fijo o cuota litis a elección',
      'Evaluación de prescripción antes de cobrar',
      'Coordinación de peritajes',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'El daño no se borra,', line2: 'pero la ley sí lo repara.' },
    relatedServices: [
      {
        href: '/derecho-civil/contratos',
        title: 'Contratos civiles',
        body: 'Reclamo de cláusula penal cuando el incumplimiento ya estaba pactado en el contrato.',
      },
      {
        href: '/derecho-civil/juicios-ejecutivos',
        title: 'Juicios ejecutivos',
        body: 'Cobro de la indemnización una vez fijada en sentencia firme.',
      },
      {
        href: '/derecho-civil/recursos-administrativos-y-reclamaciones',
        title: 'Recursos administrativos',
        body: 'Falta de servicio del Estado: vía administrativa antes o paralela a la civil.',
      },
    ],
  },
};
