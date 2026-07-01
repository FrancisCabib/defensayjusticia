import {
  Gavel,
  CalendarCheck,
  Building2,
  MessageCircle,
  Microscope,
  Scale,
  Award,
} from 'lucide-react';
import type { PenalSubpageConfig } from './types';

/**
 * Subpágina penal · Delitos contra la función pública.
 *
 * Reemplaza /delitos-contra-la-funcion-publica/ del WP. Tono sobrio y reservado:
 * estos casos se planifican, no se resuelven con la urgencia de una detención.
 * subpageType: specific-crime. Inputs del cliente marcados con [REEMPLAZAR: ...].
 */
export const delitosContraLaFuncionPublica: PenalSubpageConfig = {
  slug: 'delitos-contra-la-funcion-publica',
  url: '/derecho-penal/delitos-contra-la-funcion-publica',
  oldUrl: '/delitos-contra-la-funcion-publica',

  variants: {
    subpageType: 'specific-crime',
    audience: 'imputado',
    criticalDeadline: null,
    sensitivity: 'standard',
  },

  meta: {
    title: 'Cohecho y Malversación en Copiapó | Defensa y Justicia',
    description:
      'Defensa penal para funcionarios públicos en Copiapó: cohecho, malversación, fraude al fisco y negociación incompatible. Defensa técnica y reservada.',
  },

  hero: {
    eyebrow: 'Derecho Penal · Delitos de función pública',
    titlePlain: 'Defensa penal en',
    titleAccent: 'delitos de función pública',
    titleEnd: 'en Copiapó',
    subhead:
      'Cohecho, malversación de caudales públicos, fraude al fisco o negociación incompatible: una imputación por un delito funcionario combina responsabilidad penal y administrativa, y arriesga la inhabilitación para ejercer cargos públicos. Es una defensa que se planifica con tiempo y reserva.\n\nSi te citaron a declarar a la Fiscalía o a la Contraloría, lo que digas sin abogado puede usarse en tu contra. Conviene preparar esa declaración.',
    trustChips: [
      'Juzgado de Garantía Copiapó',
      'Defensa técnica reservada',
      'Apoyo ex PDI · 20+ años',
    ],
    waMessage:
      'Hola, necesito defensa por un delito contra la función pública en Copiapó. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son los delitos contra la función pública',
    body:
      'Los **delitos contra la función pública** son las figuras del **Código Penal** cometidas por —o en contra de— **empleados públicos** (definidos en el art. 260 CP). Incluyen el **cohecho** (arts. 248 a 251), la **malversación de caudales públicos** (arts. 233 y siguientes), el **fraude al fisco** (art. 239), la **negociación incompatible** (art. 240) y la **prevaricación**. La investigación la lleva el Ministerio Público, con apoyo de la Contraloría, y las penas suelen incluir la **inhabilitación para cargos públicos**.',
    sourceLink: {
      label: 'Código Penal · Delitos de los empleados públicos (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=1984',
    },
  },

  audienceSplitter: {
    h2: 'Tu rol en el caso · define · la defensa',
    intro:
      'Una imputación funcionaria se aborda distinto según tu rol. Elige el que mejor te describe y te escribimos por WhatsApp con un mensaje listo para ese caso.',
    cards: [
      {
        icon: Gavel,
        audience: 'imputado',
        title: 'Te formalizaron como funcionario',
        body: 'Te imputan cohecho, malversación o fraude al fisco. Hay una defensa técnica que separa la responsabilidad penal de la administrativa.',
        ctaLabel: 'Necesito defensa',
        waMessage:
          'Hola, soy funcionario público y me formalizaron por un delito funcionario en Copiapó.',
        accent: 'gold',
      },
      {
        icon: CalendarCheck,
        audience: 'imputado',
        title: 'Te citaron a declarar',
        body: 'Te citaron a la Fiscalía o a la Contraloría como testigo o sospechoso. Lo que digas sin abogado puede usarse en tu contra.',
        ctaLabel: 'Preparar mi declaración',
        waMessage:
          'Hola, me citaron a declarar por un delito funcionario en Copiapó y necesito asesoría.',
        detailLink: {
          label: 'Ver Resguardo de derechos',
          href: '/derecho-penal/resguardo-de-derechos',
        },
        accent: 'slate',
      },
      {
        icon: Building2,
        audience: 'imputado',
        title: 'Eres un particular implicado',
        body: 'No eres funcionario, pero te imputan cohecho activo o tráfico de influencias. Hay una defensa específica para no-funcionarios.',
        ctaLabel: 'Consultar mi caso',
        waMessage:
          'Hola, soy un particular imputado en un delito contra la función pública en Copiapó.',
        accent: 'gold',
      },
    ],
  },

  legalDeadlines: {
    h2: 'Los plazos de una causa · por un delito · funcionario',
    intro:
      'Estos son los momentos que definen el resultado. El primero —tu declaración— es el más decisivo.',
    rows: [
      {
        plazo: 'Antes de declarar',
        from: 'Citación de la Fiscalía o la Contraloría',
        whatHappens:
          'La calidad de imputado se configura desde la primera actuación. Lo que declares sin defensa puede marcar todo el caso.',
        whatWeDo:
          'Preparamos tu declaración y te acompañamos: nunca declaras solo.',
      },
      {
        plazo: '24 horas',
        from: 'Si llega a haber detención',
        whatHappens:
          'Aunque es menos frecuente en delitos funcionarios, si hay detención el control se realiza dentro de 24 horas.',
        whatWeDo:
          'Comparecemos en el control de detención si llega a ocurrir.',
      },
      {
        plazo: 'Hasta 2 años',
        from: 'Desde la formalización',
        whatHappens:
          'La Fiscalía, con apoyo de la Contraloría, reúne informes contables, peritajes y documentos públicos.',
        whatWeDo:
          'Solicitamos diligencias y peritajes propios; controlamos la prueba documental.',
      },
      {
        plazo: 'Sumario paralelo',
        from: 'En sede administrativa',
        whatHappens:
          'En paralelo puede correr un sumario administrativo. Son procesos distintos, con efectos distintos.',
        whatWeDo:
          'Coordinamos la defensa penal y la administrativa para que no se contradigan.',
      },
      {
        plazo: '10 días',
        from: 'Desde la sentencia definitiva',
        whatHappens:
          'Plazo para deducir el recurso de nulidad ante la Corte de Apelaciones de Copiapó.',
        whatWeDo:
          'Recurrimos cuando hay error de derecho o prueba mal valorada.',
      },
    ],
    sentenceTable: {
      h3: 'Penas de referencia · delitos de función pública',
      rows: [
        {
          figure: 'Cohecho',
          baseSentence:
            'Presidio menor + multa + inhabilitación para cargos públicos',
          aggravators: 'Monto elevado, reiteración',
          mitigators: 'Cooperación, restitución',
        },
        {
          figure: 'Malversación de caudales públicos',
          baseSentence:
            'Presidio menor a mayor + multa, según el monto malversado',
          aggravators: 'Monto elevado, perjuicio grave al servicio',
          mitigators: 'Reintegro de los fondos, irreprochable conducta',
        },
        {
          figure: 'Fraude al fisco',
          baseSentence:
            'Presidio menor a mayor + multa + inhabilitación',
          aggravators: 'Monto elevado, abuso del cargo',
          mitigators: 'Reparación del perjuicio fiscal',
        },
        {
          figure: 'Negociación incompatible',
          baseSentence:
            'Presidio menor + multa + inhabilitación para cargos públicos',
          aggravators: 'Beneficio económico relevante',
          mitigators: 'Inexistencia de perjuicio, colaboración',
        },
      ],
    },
  },

  process: {
    h2: 'Cómo construimos · tu defensa · paso a paso',
    intro:
      'Cinco pasos, con la calma y la reserva que un caso funcionario exige. Sabes qué pasa y qué obtienes en cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Primera reunión',
        what: 'Analizamos en reserva los hechos, las actuaciones y tu situación funcionaria. Sin urgencias mal aconsejadas.',
        receive: 'Diagnóstico claro de tu exposición penal y administrativa.',
        icon: MessageCircle,
      },
      {
        num: '02',
        when: 'Antes de declarar',
        what: 'Preparamos tu declaración ante la Fiscalía o la Contraloría y te acompañamos a la diligencia.',
        receive: 'Declaración preparada, sin improvisar.',
        icon: CalendarCheck,
      },
      {
        num: '03',
        when: 'Investigación',
        what: 'Revisamos informes contables, peritajes y documentos públicos. Solicitamos las diligencias que faltan.',
        receive: 'Teoría del caso con respaldo documental.',
        icon: Microscope,
      },
      {
        num: '04',
        when: 'Audiencias',
        what: 'Litigamos las cautelares y negociamos salidas cuando convienen, separando lo penal de lo administrativo.',
        receive: 'Estrategia coordinada en ambas sedes.',
        icon: Scale,
      },
      {
        num: '05',
        when: 'Cierre',
        what: 'Llevamos el juicio si corresponde y evaluamos recursos. Cuidamos el efecto sobre tu carrera funcionaria.',
        receive: 'Caso cerrado + recursos evaluados.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero empezar la defensa de mi causa por un delito funcionario en Copiapó.',
  },

  documents: {
    h2: 'Qué necesitamos para preparar tu defensa',
    intro:
      'Estos antecedentes nos permiten dimensionar el caso. Toda la revisión es estrictamente confidencial.',
    items: [
      'Citación, formalización o cualquier notificación que hayas recibido',
      'Tu nombramiento o contrata y la descripción de tus funciones',
      'Documentos, resoluciones o expedientes vinculados a los hechos',
      'Antecedentes del sumario administrativo, si existe',
      'Datos de la causa (RUC / RIT) y del fiscal a cargo',
      'Nombres de otros funcionarios o personas involucradas',
    ],
    fallbackNote:
      'Toda la revisión es estrictamente confidencial. Si no tienes los documentos, definimos cómo obtenerlos sin exponer tu posición.',
  },

  lawyer: {
    h2: 'Tu defensor · en delitos de función pública',
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en causas de delitos contra las personas y la propiedad, Ley 20.000, delitos de la Ley de Tránsito y delitos económicos, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic: 'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de delitos de función pública. Mi situación es:',
    },
    investigatorNote:
      'Trabaja con apoyo investigativo de un ex detective de la PDI con más de 20 años en investigación criminal — clave para revisar la prueba documental y contable, base de casi todo delito funcionario.',
  },

  resolvedCases: {
    h2: 'Resultados reales en · delitos de función pública · en Copiapó',
    intro:
      'Selección anonimizada de casos cerrados. Datos modificados para proteger la confidencialidad de cada cliente. Resultados reales.',
    cases: [
      {
        date: 'Oct 2024',
        type: 'Cohecho · funcionario municipal',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Sobreseimiento definitivo',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Malversación · reintegro de fondos',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Suspensión condicional · sin condena',
        placeholder: true,
      },
      {
        date: 'Abr 2024',
        type: 'Fraude al fisco · funcionario imputado',
        venue: 'Tribunal Oral en lo Penal Copiapó',
        outcome: 'Absolución por prueba insuficiente',
        placeholder: true,
      },
      {
        date: 'Ene 2024',
        type: 'Negociación incompatible',
        venue: 'Juzgado de Garantía Copiapó',
        outcome: 'Recalificación · pena rebajada',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre delitos funcionarios · en Copiapó',
    intro:
      'Si recibiste una citación o una formalización, escríbenos por WhatsApp para una primera evaluación reservada.',
    items: [
      {
        q: '¿Qué se considera "empleado público" para efectos penales?',
        a: 'El Código Penal tiene una definición amplia en su art. 260: empleado público es todo el que desempeña un cargo o función pública, sea en la administración central, municipios, empresas del Estado u organismos creados por ley, tenga o no nombramiento formal y reciba o no remuneración. Esa definición penal es más amplia que la del Estatuto Administrativo, y por eso muchas personas no saben que están alcanzadas por estos delitos.',
      },
      {
        q: '¿Puedo seguir trabajando si me formalizan por cohecho?',
        a: 'La formalización por sí sola no te destituye: eso depende del sumario administrativo, que es un proceso distinto. Sí puede dictarse una medida cautelar —como la suspensión del cargo— durante la investigación. Parte de la defensa es discutir esas medidas y coordinar lo penal con lo administrativo para proteger, en lo posible, tu continuidad laboral.',
      },
      {
        q: '¿Qué diferencia hay entre el sumario administrativo y el proceso penal?',
        a: 'Son procesos paralelos e independientes. El sumario administrativo lo lleva tu institución o la Contraloría y puede terminar en sanciones como la destitución. El proceso penal lo lleva el Ministerio Público ante los tribunales y puede terminar en una pena. Pueden tener resultados distintos sobre los mismos hechos, así que la defensa debe trabajarse en ambas sedes a la vez.',
      },
      {
        q: '¿La inhabilitación se aplica desde la formalización o desde la sentencia?',
        a: 'La inhabilitación para ejercer cargos públicos es una pena: se aplica con la sentencia condenatoria firme, no con la sola formalización. Durante la investigación, en cambio, sí pueden decretarse medidas cautelares que afecten temporalmente el ejercicio del cargo. Distinguir ambos momentos es importante para no asumir consecuencias antes de tiempo.',
      },
      {
        q: '¿Puede la Contraloría querellarse contra mí?',
        a: 'El Consejo de Defensa del Estado puede ejercer acciones penales para defender el patrimonio fiscal, y la Contraloría puede formular cargos en sede administrativa y poner antecedentes en conocimiento del Ministerio Público. En la práctica, una causa por delito funcionario suele tener al Estado como parte interesada, lo que hace aún más necesaria una defensa técnica sólida.',
      },
      {
        q: '¿Aplica la suspensión condicional en delitos funcionarios?',
        a: 'Puede aplicar, dependiendo de la figura concreta, de la pena en abstracto y de tus antecedentes. En algunas malversaciones y negociaciones incompatibles, el reintegro de los fondos y la irreprochable conducta abren esa puerta. En las figuras más graves es más difícil. Evaluamos en tu caso si es una salida realista o si conviene discutir la prueba en juicio.',
      },
      {
        q: 'Soy particular, no funcionario, ¿igual me pueden imputar?',
        a: 'Sí. Un particular puede ser imputado, por ejemplo, por cohecho activo —ofrecer o dar un beneficio a un funcionario— o por tráfico de influencias. La defensa de un no-funcionario tiene matices propios: tu posición y tus deberes no son los de un empleado público, y eso se hace valer. Te defendemos con una estrategia específica para ese rol.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Conversemos tu caso · con reserva total',
    intro:
      'Una defensa por un delito funcionario se planifica con tiempo y discreción. Agenda una primera reunión confidencial con el estudio.',
    waMessage:
      'Hola, necesito asesoría confidencial por un delito contra la función pública en Copiapó.',
    confidentialityDisclaimer:
      'Tu situación queda bajo secreto profesional. Toda consulta es estrictamente confidencial.',
    relatedServices: [
      {
        href: '/derecho-penal/defensa-activa',
        title: 'Defensa activa',
        body: 'La estrategia completa de defensa, desde la investigación hasta el cierre del caso.',
      },
      {
        href: '/derecho-penal/resguardo-de-derechos',
        title: 'Resguardo de derechos',
        body: 'Tus garantías como imputado cuando te citan a declarar. Cómo y cuándo ejercerlas.',
      },
      {
        href: '/derecho-penal/control-de-detencion',
        title: 'Control de detención',
        body: 'Si la causa llega a una detención. La primera audiencia define el rumbo.',
      },
    ],
  },
};
