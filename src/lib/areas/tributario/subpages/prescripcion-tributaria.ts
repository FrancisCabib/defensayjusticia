import {
  Search,
  Calendar,
  Scale,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';
import type { TributarioSubpageConfig } from './types';

/**
 * Subpágina tributaria · Prescripción tributaria.
 *
 * Tipo: mecanismo legal de extinción de deuda. No es time-critical en sí
 * (el tiempo juega a favor del contribuyente), pero la urgencia aparece
 * cuando la Tesorería ya inició cobranza o embargo.
 *
 * Reemplaza la página WP `/prescripcion-tributaria/` (1.014 palabras, sin
 * FAQPage schema). Foto del abogado: placeholder Unsplash — reemplazar por
 * foto real del estudio.
 */
export const prescripcionTributaria: TributarioSubpageConfig = {
  slug: 'prescripcion-tributaria',
  url: '/derecho-tributario/prescripcion-tributaria',
  oldUrl: '/prescripcion-tributaria',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Prescripción Tributaria en Copiapó | Abogado SII y Tesorería',
    description:
      'El SII y la Tesorería no pueden cobrar deudas prescritas. En Copiapó revisamos si tu deuda tributaria prescribió (3 o 6 años) y frenamos embargos y cobranzas.',
  },

  hero: {
    eyebrow: 'Derecho Tributario · Prescripción',
    titlePlain: 'Abogado de',
    titleAccent: 'prescripción tributaria',
    titleEnd: 'en Copiapó',
    subhead:
      'Muchos contribuyentes de Copiapó siguen pagando —o son embargados por— deudas que el SII y la Tesorería ya no tienen derecho a cobrar. La ley pone un límite de tiempo: cumplido el plazo, la deuda se extingue.\n\nRevisamos cada período, identificamos lo que ya prescribió y lo hacemos valer ante la Tesorería o el Tribunal Tributario. No pagues por algo que la ley dejó atrás.',
    trustChips: [
      'Plazos de 3 y 6 años',
      'Frenamos embargos de Tesorería',
      'Defensa ante el TTA de Atacama',
    ],
    stats: [
      { value: '3 años', label: 'Prescripción\nordinaria' },
      { value: '6 años', label: 'Prescripción\nextraordinaria' },
      { value: 'Art. 200', label: 'Código\nTributario' },
    ],
    pullQuote:
      'Hay deudas que el SII ya no puede cobrar. El problema es que casi nadie las revisa.',
    waMessage:
      'Hola, tengo una deuda con el SII o la Tesorería y quiero saber si ya prescribió. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es la prescripción tributaria',
    body:
      'La **prescripción tributaria** es el modo en que una deuda con el SII o la Tesorería se extingue por el solo paso del tiempo. El **Art. 200 del Código Tributario** da al SII **3 años** para liquidar y girar impuestos, plazo que sube a **6 años** cuando la declaración no se presentó o fue maliciosamente falsa. El **Art. 201** regula el plazo de la acción de cobro de la Tesorería. Cumplido el plazo sin una actuación válida, la deuda ya no puede exigirse.',
    sourceLink: {
      label: 'Código Tributario · Art. 200 y 201 (BCN)',
      href: 'https://www.bcn.cl/leychile/navegar?idNorma=6374',
    },
  },

  consequences: {
    eyebrow: 'El costo de no revisarlo',
    h2: 'Dejar correr una deuda · sale más caro de lo que crees',
    intro:
      'Una deuda tributaria antigua no desaparece sola del sistema: hay que hacer valer la prescripción. Mientras no lo haces, esto es lo que ocurre.',
    alone: {
      title: 'Si no revisas la prescripción',
      points: [
        'Pagas o te embargan por deudas que la ley ya no permite cobrar.',
        'La Tesorería retiene tu devolución de renta para imputarla a la deuda.',
        'Embargo de sueldo, cuentas bancarias o bienes en cobranza coactiva.',
        'Apareces en boletines comerciales: crédito y licitaciones bloqueados.',
        'Intereses y reajustes siguen engrosando un monto que no corresponde.',
      ],
    },
    withUs: {
      title: 'Con un abogado que hace valer la prescripción',
      points: [
        'Revisamos período por período qué deuda ya prescribió.',
        'Alegamos la prescripción como excepción ante la Tesorería o el TTA.',
        'Frenamos embargos y cobranzas administrativas o judiciales.',
        'Depuramos tu situación ante el SII y normalizamos tu RUT.',
        'Recuperas acceso a crédito, licitaciones y devoluciones retenidas.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Plazos de prescripción',
    h2: 'Los plazos que · hacen morir la deuda',
    intro:
      'La prescripción tributaria no es un solo plazo: depende del impuesto, de si declaraste y de las actuaciones del SII. Estos son los plazos que revisamos en tu caso.',
    head: ['Plazo', 'Cuándo aplica', 'Qué significa', 'Qué hacemos'],
    rows: [
      {
        cells: [
          '3 años',
          'Impuestos con declaración presentada dentro de plazo.',
          'Pasado el plazo, el SII no puede liquidar ni girar (Art. 200 CT).',
          'Verificamos la fecha de cada período y alegamos la prescripción.',
        ],
      },
      {
        cells: [
          '6 años',
          'Impuestos sujetos a declaración no presentada o maliciosamente falsa.',
          'El plazo se extiende; el SII debe probar la malicia para aplicarlo.',
          'Discutimos que no hubo declaración maliciosamente falsa.',
        ],
      },
      {
        cells: [
          '+3 meses',
          'Cuando el SII notifica válidamente una citación (Art. 63 CT).',
          'La citación aumenta el plazo de prescripción de las partidas citadas.',
          'Revisamos si la citación fue notificada de forma válida.',
        ],
      },
      {
        cells: [
          '3 años',
          'Acción de cobro de la Tesorería General de la República (Art. 201 CT).',
          'Vencido el plazo, la Tesorería no puede ejecutar el cobro.',
          'Oponemos la prescripción como excepción en el juicio de cobranza.',
        ],
      },
    ],
    note:
      'Plazos del Código Tributario (Arts. 200 y 201). Son referenciales: pueden aumentarse, interrumpirse o suspenderse según las actuaciones del SII y de la Tesorería. Cada deuda debe revisarse en concreto.',
  },

  process: {
    h2: 'Cómo hacemos · prescribir tu deuda',
    intro:
      'Cinco pasos desde tu primer mensaje hasta la deuda extinguida. En cada etapa sabes qué hacemos y qué obtienes.',
    steps: [
      {
        num: '01',
        when: 'Día 1',
        what: 'Revisamos tu cartola de deuda de la Tesorería y todas las notificaciones del SII para fechar cada período.',
        receive: 'Un diagnóstico claro de qué deuda podría estar prescrita.',
        icon: Search,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Identificamos qué períodos cumplieron el plazo de 3 o 6 años y si hubo actuaciones que lo interrumpieron.',
        receive: 'El mapa de prescripción de tu caso, período por período.',
        icon: Calendar,
      },
      {
        num: '03',
        when: 'Según la etapa',
        what: 'Hacemos valer la prescripción: por vía administrativa ante el SII o como excepción ante el Tribunal Tributario y la Tesorería.',
        receive: 'La prescripción presentada formalmente y por escrito.',
        icon: Scale,
      },
      {
        num: '04',
        when: 'Durante el proceso',
        what: 'Pedimos frenar embargos y cobranzas mientras se resuelve la prescripción alegada.',
        receive: 'Suspensión de las medidas de cobro sobre tu patrimonio.',
        icon: ShieldCheck,
      },
      {
        num: '05',
        when: 'Al cierre',
        what: 'Confirmamos la extinción de la deuda y depuramos tu situación ante el SII y la Tesorería.',
        receive: 'Tu RUT limpio y un respaldo escrito del cierre.',
        icon: FileCheck,
      },
    ],
    waMessage:
      'Hola, quiero que revisen si mi deuda tributaria ya prescribió. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para revisar tu prescripción',
    intro:
      'Con estos antecedentes podemos fechar tu deuda y detectar qué prescribió. Si no los tienes todos, escríbenos igual: parte los obtenemos nosotros.',
    items: [
      'Cartola o certificado de deuda de la Tesorería (tgr.cl).',
      'Notificaciones, giros o liquidaciones recibidas del SII.',
      'Tu RUT y, si es empresa, el RUT de la sociedad.',
      'Fecha aproximada en que se habría originado la deuda.',
      'Cualquier carta de cobranza o demanda ejecutiva recibida.',
      'Resoluciones de embargo o retención de devolución, si las hay.',
    ],
    fallbackNote:
      'Si no cuentas con todos los documentos, no te detengas: con tu RUT podemos obtener la cartola de deuda y reconstruir las fechas que importan.',
  },

  lawyer: {
    h2: 'Quién revisa · tu prescripción tributaria',
    lead: {
      name: 'Iván Sáez Fernandoy',
      role: 'Abogado · Derecho Tributario y Penal Económico',
      image: '/equipo/ivan-saez.webp',
      bio: 'Abogado especializado en Derecho Tributario y Penal Económico, con práctica habitual ante el Servicio de Impuestos Internos, la Tesorería General de la República y el Tribunal Tributario y Aduanero de Atacama. Lleva casos de prescripción, liquidaciones, citaciones y cobranza coactiva de contribuyentes y empresas de Copiapó y la Región de Atacama.',
      emblematic:
        'Ha logrado que se declare la prescripción de deudas de IVA y renta arrastradas por años, alzando embargos de la Tesorería sobre sueldos y cuentas bancarias de contribuyentes de la Región de Atacama.',
      credentials: [
        'Derecho Tributario',
        'Penal Económico',
        'Litigación ante el TTA',
      ],
      waDirect:
        'Hola Iván, vengo de la página de prescripción tributaria. Mi situación es:',
    },
    supportNote:
      'El estudio trabaja con contadores y auditores que reconstruyen la contabilidad y fechan cada período cuando el caso lo requiere — clave para probar con precisión qué deuda ya prescribió.',
  },

  resolvedCases: {
    h2: 'Deudas que dejaron · de poder cobrarse',
    intro:
      'Selección anonimizada de casos de prescripción tributaria asumidos por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Ene 2025',
        type: 'Deuda de IVA arrastrada más de 3 años',
        venue: 'Tribunal Tributario y Aduanero de Atacama',
        outcome: 'Prescripción acogida · deuda extinguida',
        placeholder: true,
      },
      {
        date: 'Nov 2024',
        type: 'Cobranza coactiva con embargo de cuenta bancaria',
        venue: 'Tesorería General · Copiapó',
        outcome: 'Excepción de prescripción acogida · embargo alzado',
        placeholder: true,
      },
      {
        date: 'Sep 2024',
        type: 'Retención de devolución de renta por deuda antigua',
        venue: 'Servicio de Impuestos Internos · Atacama',
        outcome: 'Devolución liberada al contribuyente',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Impuesto territorial impago de varios años',
        venue: 'Tesorería General · Copiapó',
        outcome: 'Períodos prescritos descontados de la deuda',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre prescripción tributaria',
    intro:
      'Si tienes una deuda antigua con el SII o la Tesorería, conviene revisarla antes de pagar. Escríbenos por WhatsApp y te orientamos.',
    items: [
      {
        q: '¿Cuándo prescribe una deuda con el SII?',
        a: 'Como regla general, el SII tiene 3 años para revisar, liquidar y girar impuestos, contados desde que vencía el plazo legal para pagarlos (Art. 200 del Código Tributario). El plazo sube a 6 años cuando se trata de impuestos sujetos a declaración y esta no se presentó, o se presentó de forma maliciosamente falsa. Cumplido el plazo sin una actuación válida del SII, la deuda no puede exigirse.',
      },
      {
        q: '¿La deuda prescrita se borra sola del sistema?',
        a: 'No. La prescripción no opera automáticamente: hay que alegarla. Mientras nadie la haga valer, la deuda sigue apareciendo en la Tesorería, genera intereses y permite embargos. Por eso, aunque el plazo se haya cumplido, es necesario presentar formalmente la prescripción ante el SII, la Tesorería o el Tribunal Tributario.',
      },
      {
        q: '¿Qué interrumpe o suspende el plazo de prescripción?',
        a: 'El plazo puede aumentarse o interrumpirse por actuaciones del SII: una citación notificada válidamente lo aumenta en 3 meses; una liquidación o un giro notificados también producen efectos. Por eso revisamos no solo las fechas, sino si esas notificaciones se hicieron correctamente. Una notificación mal practicada no interrumpe el plazo.',
      },
      {
        q: 'La Tesorería me embargó por una deuda vieja, ¿puedo defenderme?',
        a: 'Sí. En el juicio de cobranza, la prescripción de la acción de cobro (Art. 201 del Código Tributario) se opone como excepción. Si el plazo se cumplió, pedimos que se acoja la excepción, se alce el embargo y se deje sin efecto el cobro. Es una de las defensas más frecuentes frente a la cobranza coactiva.',
      },
      {
        q: '¿Conviene pagar una deuda antigua o revisarla primero?',
        a: 'Siempre conviene revisarla antes de pagar. Pagar una deuda prescrita significa entregar dinero que la ley ya no obliga a pagar, y una vez pagado es muy difícil recuperarlo. Una revisión de prescripción es rápida y puede ahorrarte el monto completo.',
      },
      {
        q: '¿Atienden a personas y a empresas?',
        a: 'Sí. Revisamos prescripción de personas naturales (deudas de renta, boletas, contribuciones) y de empresas (IVA, renta, multas del SII). En casos de empresa coordinamos con tu contador para fechar correctamente cada período.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Revisa hoy · si tu deuda ya prescribió',
    intro:
      'Una revisión de prescripción puede extinguir por completo una deuda que arrastras hace años. Cuéntanos tu caso y te decimos si la ley ya está de tu lado.',
    waMessage:
      'Hola, quiero que revisen si mi deuda con el SII o la Tesorería ya prescribió. Mi situación es:',
    guarantees: [
      'Diagnóstico inicial sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad tributaria absoluta',
    ],
    mantra: { line1: 'El tiempo corre.', line2: 'A veces, a tu favor.' },
    relatedServices: [
      {
        href: '/derecho-tributario/citaciones-sii',
        title: 'Citaciones del SII',
        body: 'Si te llegó una citación, tienes 1 mes para responder. Una mala respuesta termina en liquidación.',
      },
      {
        href: '/derecho-tributario/defensa-ante-sii',
        title: 'Defensa ante el SII',
        body: 'Representación ante el Tribunal Tributario y Aduanero de Atacama en reclamos de liquidaciones y giros.',
      },
      {
        href: '/derecho-tributario/fiscalizacion-sii',
        title: 'Fiscalización del SII',
        body: 'Acompañamiento en todo el proceso de fiscalización, desde la notificación hasta el giro.',
      },
    ],
  },
};
