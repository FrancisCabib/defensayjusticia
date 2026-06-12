import {
  FileSearch,
  ScanSearch,
  PenLine,
  Stamp,
  FileCheck,
} from 'lucide-react';
import type { TributarioSubpageConfig } from './types';

/**
 * Subpágina tributaria · Estatutos societarios defectuosos.
 *
 * Tipo: servicio correctivo societario. Es la página menos "SII" del clúster:
 * no hay plazos fatales, su tabla central son los tipos de defecto y su
 * saneamiento. Sin chip de plazo crítico; sin sourceLink (Ley 19.499 / 20.659
 * referidas en el cuerpo).
 *
 * Reemplaza la página WP `/derecho-tributario/estatutos-societarios-defectuosos/`.
 */
export const estatutosSocietariosDefectuosos: TributarioSubpageConfig = {
  slug: 'estatutos-societarios-defectuosos',
  url: '/derecho-tributario/estatutos-societarios-defectuosos',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Estatutos Societarios Defectuosos | Abogado en Copiapó',
    description:
      'Un vicio en los estatutos puede anular tu sociedad o bloquear trámites. En Copiapó revisamos, saneamos y reformamos estatutos societarios defectuosos.',
  },

  hero: {
    eyebrow: 'Derecho Tributario · Societario',
    titlePlain: 'Abogado para',
    titleAccent: 'estatutos societarios',
    titleEnd: 'defectuosos',
    subhead:
      'Muchas empresas de Copiapó operan con estatutos mal redactados, incompletos o con vicios formales de constitución, sin saberlo. El problema aparece tarde: al vender, al incorporar un socio, al pedir un crédito o cuando el SII revisa la sociedad.\n\nRevisamos tus estatutos, identificamos los defectos y los saneamos conforme a la ley, antes de que se transformen en un conflicto entre socios o en la nulidad de la sociedad.',
    trustChips: [
      'Saneamiento de vicios formales',
      'Reforma de estatutos',
      'Sociedades y empresas (EIRL, SpA, Ltda.)',
    ],
    stats: [
      { value: 'Ley', label: '19.499\nsaneamiento' },
      { value: 'RES', label: 'Registro de\nEmpresas' },
      { value: '1 vez', label: 'Bien hecho,\npara siempre' },
    ],
    pullQuote:
      'Un error en la constitución de tu empresa puede salir más caro que cualquier multa.',
    waMessage:
      'Hola, creo que mi sociedad tiene estatutos con defectos y quiero revisarlos. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué son los estatutos societarios y por qué pueden ser defectuosos',
    body:
      'Los **estatutos societarios** son las reglas que rigen una sociedad: su objeto, capital, administración y reparto de utilidades. Un estatuto es **defectuoso** cuando tiene vicios formales en su constitución o modificación —errores en la escritura, el extracto o la inscripción—, o cláusulas ambiguas o contradictorias. La **Ley 19.499** permite sanear los vicios formales de constitución y modificación; las sociedades del **Registro de Empresas y Sociedades (Ley 20.659)** se rectifican por vía electrónica. Corregir a tiempo evita la nulidad y los conflictos entre socios.',
  },

  consequences: {
    eyebrow: 'El costo de no corregirlo',
    h2: 'Un estatuto defectuoso · es una bomba de tiempo legal',
    intro:
      'Un vicio en los estatutos no molesta mientras todo va bien. Estalla justo cuando más se necesita que la sociedad funcione: una venta, un crédito, la entrada de un socio.',
    alone: {
      title: 'Si dejas el estatuto defectuoso como está',
      points: [
        'Riesgo de nulidad de la sociedad: los actos celebrados quedan en duda.',
        'Conflictos entre socios por cláusulas ambiguas o contradictorias.',
        'Bancos, notarías y el Conservador rechazan o traban trámites.',
        'El SII puede cuestionar la sociedad y rechazar gastos asociados.',
        'No puedes vender, aportar ni reorganizar la empresa con seguridad.',
      ],
    },
    withUs: {
      title: 'Con los estatutos revisados y saneados',
      points: [
        'Saneamos los vicios formales conforme a la Ley 19.499.',
        'Reformamos las cláusulas ambiguas con redacción clara y precisa.',
        'Rectificamos los datos de sociedades del Registro de Empresas (Ley 20.659).',
        'Dejamos la sociedad en condiciones de vender, crecer o incorporar socios.',
        'Evitas que un defecto formal frene una operación importante.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Tipos de defecto societario',
    h2: 'Los defectos que · revisamos en tus estatutos',
    intro:
      'No todos los defectos son iguales ni se corrigen de la misma forma. Estos son los más frecuentes en las empresas de la Región de Atacama y cómo los abordamos.',
    head: ['Tipo de defecto', 'Ejemplo frecuente', 'Riesgo', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Vicio de constitución',
          'Errores u omisiones en la escritura, el extracto o su inscripción.',
          'Nulidad de la sociedad; los actos celebrados quedan en duda.',
          'Saneamos el vicio formal conforme a la Ley 19.499.',
        ],
      },
      {
        cells: [
          'Cláusulas ambiguas',
          'Objeto, administración o reparto de utilidades mal definidos.',
          'Conflictos y bloqueo de decisiones entre los socios.',
          'Reformamos los estatutos con cláusulas claras y sin contradicciones.',
        ],
      },
      {
        cells: [
          'Errores en el Registro',
          'Datos mal ingresados en el Registro de Empresas y Sociedades.',
          'Trámites bancarios, notariales y tributarios bloqueados.',
          'Rectificamos los datos en el registro electrónico (Ley 20.659).',
        ],
      },
      {
        cells: [
          'Modificación no inscrita',
          'Cambio de socios, capital o giro acordado pero no formalizado.',
          'El cambio no es oponible a terceros ni al SII.',
          'Formalizamos e inscribimos la modificación pendiente.',
        ],
      },
    ],
    note:
      'El saneamiento se rige por la Ley 19.499 y, para las sociedades del régimen simplificado, por la Ley 20.659. Cada estatuto debe revisarse en concreto para definir la vía de corrección.',
  },

  process: {
    h2: 'Cómo corregimos · tus estatutos societarios',
    intro:
      'Cinco pasos desde la revisión hasta los estatutos saneados e inscritos. Sabes qué hacemos y qué obtienes en cada etapa.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos la escritura de constitución, el extracto, las inscripciones y todas las modificaciones de la sociedad.',
        receive: 'Un diagnóstico del estado real de tus estatutos.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Identificamos los defectos —formales y de redacción— y su impacto legal y tributario.',
        receive: 'El listado de defectos detectados y su nivel de riesgo.',
        icon: ScanSearch,
      },
      {
        num: '03',
        when: 'Semana 2',
        what: 'Definimos la vía de corrección —saneamiento, reforma o rectificación— y redactamos los textos.',
        receive: 'La estrategia de corrección y los borradores listos.',
        icon: PenLine,
      },
      {
        num: '04',
        when: 'Semanas 3 a 4',
        what: 'Formalizamos la corrección: escritura, extracto, inscripción y publicación o registro electrónico.',
        receive: 'La corrección tramitada ante los organismos que corresponda.',
        icon: Stamp,
      },
      {
        num: '05',
        when: 'Al cierre',
        what: 'Te entregamos los estatutos saneados y al día, con un informe del trabajo realizado.',
        receive: 'Tu sociedad regularizada y lista para operar sin trabas.',
        icon: FileCheck,
      },
    ],
    waMessage:
      'Hola, quiero que revisen y corrijan los estatutos de mi sociedad en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tus estatutos',
    intro:
      'Para diagnosticar tu sociedad necesitamos los documentos de su constitución y sus modificaciones. Si te falta alguno, lo obtenemos nosotros.',
    items: [
      'Escritura de constitución de la sociedad.',
      'Extracto y su inscripción en el Registro de Comercio.',
      'Publicación en el Diario Oficial, si corresponde.',
      'Escrituras de modificación posteriores (cambios de socios, capital, giro).',
      'Certificado de estatuto actualizado o de vigencia de la sociedad.',
      'Si es una sociedad del Registro de Empresas y Sociedades, el formulario y su RUT.',
    ],
    fallbackNote:
      'Si no tienes a mano toda la documentación, basta con el RUT de la sociedad: con eso obtenemos las inscripciones y reconstruimos su historial societario.',
  },

  lawyer: {
    h2: 'Quién revisa · tus estatutos societarios',
    lead: {
      name: 'Iván Sáez Fernandoy',
      role: 'Abogado · Derecho Tributario y Penal Económico',
      image: '/equipo/ivan-saez.webp',
      bio: 'Abogado especializado en Derecho Tributario y Penal Económico, con experiencia en derecho societario aplicado a empresas de Copiapó: constitución, saneamiento de vicios formales, reforma de estatutos y reorganización de sociedades, siempre con la mirada puesta en el impacto tributario.',
      emblematic:
        'Ha saneado vicios de constitución que impedían vender una empresa familiar y reformado estatutos con cláusulas contradictorias antes de que derivaran en un juicio entre socios.',
      credentials: [
        'Derecho Societario',
        'Derecho Tributario',
        'Saneamiento Ley 19.499',
      ],
      waDirect:
        'Hola Iván, vengo de la página de estatutos societarios defectuosos. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con contadores que revisan el impacto tributario de cada modificación societaria — clave para que la corrección de los estatutos no abra, sin querer, una contingencia con el SII.',
  },

  resolvedCases: {
    h2: 'Sociedades que · quedaron en regla',
    intro:
      'Selección anonimizada de casos societarios asumidos por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Feb 2025',
        type: 'Vicio formal de constitución de una Ltda.',
        venue: 'Saneamiento · Ley 19.499',
        outcome: 'Sociedad saneada · operación de venta destrabada',
        placeholder: true,
      },
      {
        date: 'Nov 2024',
        type: 'Cláusulas de administración contradictorias',
        venue: 'Reforma de estatutos',
        outcome: 'Estatutos reformados · conflicto entre socios evitado',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Datos erróneos en sociedad del Registro de Empresas',
        venue: 'Registro de Empresas y Sociedades',
        outcome: 'Rectificación inscrita · trámites bancarios liberados',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Modificación de capital acordada y no inscrita',
        venue: 'Registro de Comercio · Copiapó',
        outcome: 'Modificación formalizada e inscrita',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre estatutos societarios',
    intro:
      'Si tienes dudas sobre la constitución o los estatutos de tu sociedad, conviene revisarlos antes de cualquier operación. Escríbenos por WhatsApp.',
    items: [
      {
        q: '¿Cómo sé si mis estatutos tienen un defecto?',
        a: 'Los defectos rara vez se notan en el día a día: aparecen al vender la empresa, incorporar un socio, pedir un crédito o cuando el SII revisa la sociedad. Las señales de alerta son escrituras antiguas nunca actualizadas, cambios de socios o capital que no se formalizaron, y cláusulas que los propios socios interpretan distinto. Una revisión profesional lo confirma con certeza.',
      },
      {
        q: '¿Qué es el saneamiento de una sociedad?',
        a: 'El saneamiento es el procedimiento que permite corregir los vicios formales en la constitución o modificación de una sociedad, regulado por la Ley 19.499. En lugar de declarar nula la sociedad, la ley permite subsanar el error mediante una escritura de saneamiento y su inscripción, dejando la sociedad regularizada y válida.',
      },
      {
        q: '¿Un estatuto defectuoso puede anular mi sociedad?',
        a: 'Un vicio formal grave puede acarrear la nulidad de la sociedad, lo que pone en duda los actos y contratos celebrados a su nombre. Por eso la ley contempla el saneamiento: corregir el vicio a tiempo evita la nulidad y sus consecuencias. El riesgo real depende del tipo de vicio, que evaluamos en la revisión.',
      },
      {
        q: '¿Qué relación tienen los estatutos con el SII?',
        a: 'El SII puede cuestionar operaciones o rechazar gastos cuando la sociedad presenta defectos formales o cuando su objeto, administración o estructura no son claros. Unos estatutos bien redactados y al día reducen ese riesgo y dan respaldo frente a una eventual fiscalización.',
      },
      {
        q: '¿Sirve para sociedades creadas en el Registro de Empresas y Sociedades?',
        a: 'Sí. Las sociedades constituidas bajo el régimen simplificado de la Ley 20.659 ("Empresa en un Día") también pueden tener errores —datos mal ingresados, modificaciones mal cargadas—. Para ellas existe un mecanismo de rectificación electrónica, que tramitamos directamente en el Registro de Empresas y Sociedades.',
      },
      {
        q: '¿Cuánto demora corregir unos estatutos?',
        a: 'Depende del tipo de corrección. Una rectificación en el Registro de Empresas puede resolverse en días; un saneamiento que requiere escritura, inscripción y publicación suele tomar algunas semanas. En la revisión inicial te entregamos un plazo estimado y los costos por escrito.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Revisa tus estatutos · antes de que sea un problema',
    intro:
      'Una revisión de estatutos es rápida y puede evitarte un conflicto societario o una operación trabada. Cuéntanos sobre tu sociedad y la revisamos.',
    waMessage:
      'Hola, quiero revisar y corregir los estatutos de mi sociedad en Copiapó. Mi situación es:',
    guarantees: [
      'Diagnóstico inicial sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'Un vicio en el estatuto', line2: 'no se arregla solo.' },
    relatedServices: [
      {
        href: '/derecho-tributario/fiscalizacion-sii',
        title: 'Fiscalización del SII',
        body: 'Unos estatutos claros y al día son tu respaldo si el SII fiscaliza la sociedad.',
      },
      {
        href: '/derecho-tributario/defensa-ante-sii',
        title: 'Defensa ante el SII',
        body: 'Representación ante el Tribunal Tributario si el SII cuestiona operaciones de tu empresa.',
      },
      {
        href: '/derecho-tributario/citaciones-sii',
        title: 'Citaciones del SII',
        body: 'Si el SII ya citó a tu sociedad, preparamos la respuesta dentro del plazo de un mes.',
      },
    ],
  },
};
