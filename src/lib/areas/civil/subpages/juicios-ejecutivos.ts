import {
  FileSearch,
  Search,
  Send,
  Lock,
  CircleDollarSign,
} from 'lucide-react';
import type { CivilSubpageConfig } from './types';

/**
 * Subpágina civil · Juicios ejecutivos.
 *
 * Tipo: procedimiento ejecutivo del CPC. La tabla central son los 6 títulos
 * ejecutivos del derecho chileno (pagaré, cheque, letra, factura cedida,
 * sentencia firme, escritura pública) con sus plazos de prescripción
 * ejecutiva — el dato más urgente, porque pasada la prescripción solo queda
 * la vía ordinaria (años más).
 *
 * Reemplaza la página WP `/derecho-civil/juicios-ejecutivos/`, con copy
 * repetido entre ésta y la de Contratos.
 */
export const juiciosEjecutivos: CivilSubpageConfig = {
  slug: 'juicios-ejecutivos',
  url: '/derecho-civil/juicios-ejecutivos',
  oldUrl: '/derecho-civil/juicios-ejecutivos',

  variants: { criticalDeadline: '1 año desde el protesto: prescripción' },

  meta: {
    title: 'Juicio Ejecutivo Copiapó | Cobro de Pagaré y Cheque',
    description:
      'Abogado de juicios ejecutivos en Copiapó: cobro de pagarés, cheques, letras y facturas. Embargo desde la notificación. Honorarios fijos.',
  },

  hero: {
    eyebrow: 'Derecho Civil · Cobranza',
    titlePlain: 'Abogado de',
    titleAccent: 'juicios ejecutivos',
    titleEnd: 'en Copiapó',
    subhead:
      'Un pagaré, cheque o factura impaga es un título ejecutivo: la ley te permite cobrar con embargo desde la notificación de la demanda, sin esperar la sentencia. Pero el tiempo corre: la mayoría de estos títulos prescribe en un año.\n\nLitigamos ante el Juzgado Civil de Copiapó el procedimiento ejecutivo: mandamiento de ejecución y embargo, oposición del deudor (si la hay), sentencia y remate. Te decimos antes de empezar si tu título sirve.',
    trustChips: [
      'Embargo desde la notificación',
      'Pagaré · cheque · letra · factura',
      'Plazo crítico de prescripción',
    ],
    stats: [
      { value: '4-6', label: 'Meses\nhasta remate' },
      { value: '1 año', label: 'Prescripción\nejecutiva típica' },
      { value: '6', label: 'Títulos\nejecutivos' },
    ],
    pullQuote:
      'En cobranza, el tiempo no juega a tu favor: la prescripción te deja con un papel sin fuerza ejecutiva.',
    waMessage:
      'Hola, tengo un pagaré / cheque / factura impaga en Copiapó. Necesito cobrar:',
  },

  quickDefinition: {
    h2: 'Qué es el juicio ejecutivo',
    body:
      'El **juicio ejecutivo** es el procedimiento del **Código de Procedimiento Civil (Libro III)** mediante el cual se cobra una obligación contenida en un **título ejecutivo**: pagaré, cheque, letra, factura cedida, sentencia firme o escritura pública. Su rasgo distintivo es que el tribunal ordena **embargo de bienes del deudor al notificar la demanda**, sin necesidad de sentencia previa. Si el deudor no se opone con excepciones válidas, en pocos meses se llega al **remate**. La acción ejecutiva **prescribe en plazos cortos**, por lo que actuar a tiempo es clave.',
    sourceLink: {
      label: 'Código de Procedimiento Civil · Juicio Ejecutivo (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=22740',
    },
  },

  consequences: {
    eyebrow: 'Por qué la prescripción es lo primero a revisar',
    h2: 'Un título prescrito · vale lo mismo que ningún título',
    intro:
      'La acción ejecutiva del pagaré, cheque y letra prescribe en un año. Pasado ese plazo, el documento ya no sirve para embargar — solo queda la vía ordinaria, que demora años más.',
    alone: {
      title: 'Si esperas o cobras por tu cuenta',
      points: [
        'El título puede prescribir en 1 año y pierdes la vía ejecutiva.',
        'El deudor traspasa o esconde bienes que ya no se pueden embargar.',
        'Cobranzas extrajudiciales agresivas pueden derivar en denuncias por hostigamiento.',
        'Negociar sin demanda quita presión real al deudor.',
        'Si el cheque tenía giro doloso, se pierde también la acción penal por inacción.',
      ],
    },
    withUs: {
      title: 'Con la demanda ejecutiva bien planteada',
      points: [
        'Revisamos en la primera reunión si tu título sigue vigente y qué bienes embargar.',
        'Demandamos con embargo solicitado desde la presentación.',
        'Notificamos al deudor por receptor judicial y embargamos en el mismo acto.',
        'Si el cheque tiene giro doloso, presentamos también querella criminal.',
        'Llegamos hasta el remate cuando el deudor no paga.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Los 6 títulos ejecutivos',
    h2: 'Qué documento tienes · y cuánto tiempo te queda',
    intro:
      'No todo papel firmado es título ejecutivo, y no todos los títulos prescriben en el mismo plazo. Identificar el tipo de documento define la estrategia y la urgencia.',
    head: [
      'Título ejecutivo',
      'Requisito de fuerza ejecutiva',
      'Prescripción ejecutiva',
      'Qué hacemos',
    ],
    rows: [
      {
        cells: [
          'Pagaré',
          'Firmado por el deudor. Si fue protestado, desde el protesto.',
          '1 año (Ley 18.092)',
          'Demanda ejecutiva con embargo desde la notificación.',
        ],
        critical: true,
      },
      {
        cells: [
          'Cheque',
          'Protestado por el banco por falta de fondos, cuenta cerrada u otra causal.',
          '1 año desde el protesto',
          'Cobro ejecutivo + querella por giro doloso cuando procede.',
        ],
        critical: true,
      },
      {
        cells: [
          'Letra de cambio',
          'Aceptada por el girado y protestada por falta de pago.',
          '1 año desde el vencimiento',
          'Embargo desde la demanda · cobro con intereses.',
        ],
      },
      {
        cells: [
          'Factura electrónica',
          'Cedida y aceptada (irrevocable transcurridos 8 días).',
          '1 año desde el vencimiento',
          'Cobranza ejecutiva con orden de embargo.',
        ],
      },
      {
        cells: [
          'Sentencia firme',
          'Resolución judicial ejecutoriada (sin recursos pendientes).',
          '3 años (CPC)',
          'Cumplimiento incidental ante el mismo tribunal.',
        ],
      },
      {
        cells: [
          'Escritura pública',
          'Contiene una obligación líquida y actualmente exigible.',
          '3 años',
          'Acción ejecutiva con embargo desde la notificación.',
        ],
      },
    ],
    note:
      'Plazos referenciales bajo la Ley 18.092 (pagaré, letra), la Ley sobre Cuentas Corrientes Bancarias y Cheques, y el Código de Procedimiento Civil. La prescripción ejecutiva corta no extingue la deuda — solo la vía ejecutiva. Pasado el plazo, queda la vía ordinaria.',
  },

  process: {
    h2: 'Cómo cobramos · tu título ejecutivo',
    intro:
      'Cinco pasos desde la revisión del documento hasta el pago efectivo o el remate de bienes.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos el título, su vigencia, los protestos y la solvencia conocida del deudor.',
        receive: 'Diagnóstico de viabilidad y proyección de plazos.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Investigamos bienes del deudor: vehículos, propiedades, cuentas, empleador.',
        receive: 'Mapa de bienes embargables priorizados.',
        icon: Search,
      },
      {
        num: '03',
        when: 'Presentación',
        what: 'Demandamos ante el Juzgado Civil de Copiapó pidiendo mandamiento de ejecución y embargo.',
        receive: 'Demanda admitida con orden de embargo lista para ejecutar.',
        icon: Send,
      },
      {
        num: '04',
        when: 'Embargo',
        what: 'Notificamos al deudor por receptor judicial y embargamos en el mismo acto.',
        receive: 'Bienes embargados a tu favor · acta de embargo.',
        icon: Lock,
      },
      {
        num: '05',
        when: 'Pago o remate',
        what: 'Si el deudor no se opone u opone excepciones rechazadas, llegamos a sentencia y remate.',
        receive: 'Pago efectivo o producto del remate aplicado a tu crédito.',
        icon: CircleDollarSign,
      },
    ],
    waMessage:
      'Hola, quiero iniciar un juicio ejecutivo en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para tu cobranza',
    intro:
      'Con el título y datos básicos del deudor podemos demandar. El resto lo investigamos nosotros.',
    items: [
      'Documento original (pagaré, cheque protestado, letra, factura cedida).',
      'Protesto bancario o notarial, si corresponde.',
      'Datos del deudor: nombre, RUT, domicilio conocido.',
      'Antecedentes del crédito: contrato o causa de la deuda.',
      'Cualquier comunicación previa donde el deudor reconoció la deuda.',
      'Información que tengas sobre bienes del deudor (auto, propiedad).',
    ],
    fallbackNote:
      'Si solo tienes copia o el documento se extravió, hay vías para reconstituir el título o ejercer acciones alternativas. Lo evaluamos antes de descartar el cobro.',
  },

  lawyer: {
    h2: 'Quién lleva · tu cobranza ejecutiva',
    lead: {
      name: 'Jorge Véliz Muñoz',
      role: 'Abogado · Civil y Administrativo',
      image: '/equipo/jorge-veliz.webp',
      bio: 'Abogado especializado en Derecho Civil con práctica habitual en cobranzas ejecutivas ante el Juzgado Civil de Copiapó. Tramita cobros de pagarés, cheques protestados, letras de cambio y facturas cedidas, con embargo solicitado desde la presentación y querella por giro doloso cuando corresponde.',
      emblematic:
        'Ha obtenido pagos negociados tras la notificación del embargo en casos donde el deudor venía evadiendo el cobro extrajudicial, y remates exitosos en juicios con oposición rechazada.',
      credentials: [
        'Cobranza ejecutiva',
        'Juzgado Civil de Copiapó',
        'Ley 18.092 (pagaré y letra)',
        'Querella por giro doloso',
      ],
      waDirect:
        'Hola Jorge, vengo de la página de juicios ejecutivos. Mi situación es:',
    },
    supportNote:
      'El estudio coordina con receptores judiciales y oficiales de embargo, e investiga bienes del deudor en CBR, Registro Civil (vehículos) y Bolsa Electrónica antes de presentar la demanda.',
  },

  resolvedCases: {
    h2: 'Cobranzas que · terminaron en pago',
    intro:
      'Selección anonimizada de cobranzas ejecutivas tramitadas por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Abr 2025',
        type: 'Cobro de pagaré con embargo de vehículo',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Pago negociado tras notificación · sin remate',
        placeholder: true,
      },
      {
        date: 'Feb 2025',
        type: 'Cheques protestados + querella por giro doloso',
        venue: 'Juzgado Civil + Juzgado de Garantía',
        outcome: 'Pago total + costas · querella sobreseída',
        placeholder: true,
      },
      {
        date: 'Nov 2024',
        type: 'Factura electrónica cedida no pagada',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Sentencia favorable · remate de bien embargado',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Cobro ejecutivo con oposición rechazada',
        venue: 'Juzgado Civil de Copiapó',
        outcome: 'Excepciones rechazadas · pago íntegro',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre juicios ejecutivos',
    intro:
      'Si tienes un pagaré, cheque o factura sin pagar, escríbenos por WhatsApp con la fecha del documento. Lo primero que hay que revisar es la prescripción.',
    items: [
      {
        q: '¿En cuánto tiempo prescribe un pagaré o un cheque?',
        a: 'La acción ejecutiva del pagaré y de la letra prescribe en 1 año desde el vencimiento (o desde el protesto, si corresponde), conforme a la Ley 18.092. El cheque prescribe también en 1 año desde el protesto. Pasado ese plazo, queda la acción ordinaria, que demora años más y no permite embargo desde la demanda.',
      },
      {
        q: '¿Qué pasa si el deudor no tiene bienes?',
        a: 'Antes de demandar investigamos: vehículos, propiedades, cuentas, empleador (para retención del 50% del sueldo sobre el mínimo legal). Si efectivamente no hay nada embargable, evaluamos contigo si conviene demandar igual para interrumpir la prescripción y embargar bienes futuros, o derivar la cobranza a una etapa de negociación.',
      },
      {
        q: 'El cheque tenía firma falsa o el deudor dice que fue robado, ¿igual cobro?',
        a: 'Sí. Si la firma efectivamente no es del deudor, no podemos cobrar ejecutivamente; pero el banco protesta igual, lo que abre la querella penal por uso fraudulento. Si la denuncia de "robo" del cheque es posterior al giro, podemos sostener que el deudor sí giró y que la denuncia fue una maniobra para evadir el pago.',
      },
      {
        q: '¿Puedo cobrar las costas e intereses junto con el capital?',
        a: 'Sí. El juicio ejecutivo se demanda por capital + intereses pactados (o legales) + reajustes desde la mora + costas. Si llegamos a sentencia favorable, el tribunal regula las costas y el deudor las paga.',
      },
      {
        q: '¿Cuánto demora desde la demanda hasta el pago?',
        a: 'Si el deudor no opone excepciones, entre 4 y 6 meses hasta el remate o el pago. Si opone excepciones, depende de su mérito: las dilatorias se rechazan rápido; las de fondo (falsedad, pago, prescripción) pueden alargar el juicio a 8-12 meses.',
      },
      {
        q: '¿Cuánto cuestan tus honorarios para cobrar?',
        a: 'Trabajamos con dos modalidades. Para deudas menores: honorario fijo pactado por escrito. Para deudas grandes: una combinación de honorario fijo reducido + un porcentaje del cobro efectivo (cuota litis). Tú eliges qué modelo te acomoda más antes de firmar.',
      },
      {
        q: 'El deudor ya me pagó parte de la deuda, ¿igual sirve la demanda ejecutiva?',
        a: 'Sí, por el saldo insoluto, siempre que el pago parcial no haya extinguido el título. Conviene tener constancia escrita del abono y de lo que falta. Si el deudor reconoció por escrito el saldo, ese reconocimiento puede valer también como nuevo título.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Cobra antes de que prescriba · con embargo desde la demanda',
    intro:
      'Cuéntanos qué título tienes (pagaré, cheque, letra, factura) y la fecha. Lo primero que revisamos es la prescripción. Si tu título sigue vivo, demandamos con embargo solicitado desde la presentación.',
    waMessage:
      'Hola, necesito iniciar un juicio ejecutivo en Copiapó. Mi situación es:',
    guarantees: [
      'Honorario fijo o cuota litis a elección',
      'Embargo solicitado desde la presentación',
      'Investigación previa de bienes del deudor',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Tu crédito cobrado', line2: 'antes de que prescriba.' },
    relatedServices: [
      {
        href: '/derecho-civil/contratos',
        title: 'Contratos civiles',
        body: 'Reconocimiento de deuda y cláusulas que crean título ejecutivo desde el inicio.',
      },
      {
        href: '/derecho-civil/juicios-de-arriendo',
        title: 'Juicios de arriendo',
        body: 'Cobro ejecutivo de rentas con contrato escrito y rentas líquidas.',
      },
      {
        href: '/derecho-civil/responsabilidad-civil',
        title: 'Responsabilidad civil',
        body: 'Cobro de indemnizaciones reconocidas judicialmente como sentencia firme.',
      },
    ],
  },
};
