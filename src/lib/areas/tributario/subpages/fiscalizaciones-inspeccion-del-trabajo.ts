import {
  FileSearch,
  ClipboardCheck,
  GitBranch,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { TributarioSubpageConfig } from './types';

/**
 * Subpágina · Fiscalizaciones de la Inspección del Trabajo.
 *
 * Materia LABORAL (Dirección del Trabajo), no tributaria. Se mantiene bajo
 * `/derecho-tributario/` por decisión del cliente (así está en su menú), pero
 * cruza fuerte hacia Derecho Laboral en `relatedServices`.
 *
 * Reemplaza la página WP `/derecho-tributario/fiscalizaciones-de-la-inspeccion-
 * del-trabajo/` (slug → `fiscalizaciones-inspeccion-del-trabajo`, con 301).
 */
export const fiscalizacionesInspeccionDelTrabajo: TributarioSubpageConfig = {
  slug: 'fiscalizaciones-inspeccion-del-trabajo',
  url: '/derecho-tributario/fiscalizaciones-inspeccion-del-trabajo',
  oldUrl: '/derecho-tributario/fiscalizaciones-de-la-inspeccion-del-trabajo',

  variants: { criticalDeadline: null },

  meta: {
    title: 'Fiscalización de la Inspección del Trabajo | Copiapó',
    description:
      '¿Te fiscalizó o multó la Inspección del Trabajo? En Copiapó defendemos a la empresa: respondemos el acta, reconsideramos y reclamamos multas laborales.',
  },

  hero: {
    eyebrow: 'Defensa Laboral · Inspección del Trabajo',
    titlePlain: 'Abogado para la',
    titleAccent: 'fiscalización laboral',
    titleEnd: 'en Copiapó',
    subhead:
      'Una visita, una citación o un acta de la Inspección del Trabajo puede terminar en multas altas, órdenes de corrección y demandas que paralizan la operación de tu empresa. Muchas empresas responden sin asesoría y firman lo que no debían.',
    trustChips: [
      'Defensa de la empresa empleadora',
      'Reconsideración y reclamo de multas',
      'Dirección del Trabajo · Copiapó',
    ],
    stats: [
      { value: '30 días', label: 'Reconsideración\nadministrativa' },
      { value: '15 días', label: 'Hábiles para\nreclamo judicial' },
      { value: 'DT', label: 'Dirección\ndel Trabajo' },
    ],
    pullQuote:
      'No firmes ni respondas un acta de fiscalización sin saber qué estás reconociendo.',
    waMessage:
      'Hola, la Inspección del Trabajo fiscalizó o multó a mi empresa y necesito defensa. Mi situación es:',
  },

  quickDefinition: {
    h2: 'Qué es una fiscalización de la Inspección del Trabajo',
    body:
      'Una **fiscalización laboral** es la revisión que realiza la **Dirección del Trabajo (DT)** para verificar que una empresa cumple el **Código del Trabajo**: contratos, jornadas, remuneraciones, cotizaciones, higiene y seguridad. El fiscalizador puede visitar la empresa o citarla, levanta un **acta de fiscalización** y, si detecta infracciones, cursa **multas administrativas**. La empresa puede defenderse: pedir la reconsideración o sustitución de la multa ante la DT, o reclamarla ante el Juzgado de Letras del Trabajo.',
    sourceLink: {
      label: 'Dirección del Trabajo de Chile',
      href: 'https://www.dt.gob.cl',
    },
  },

  consequences: {
    eyebrow: 'Por qué no responder solo',
    h2: 'Una fiscalización mal manejada · multiplica la sanción',
    intro:
      'El acta de fiscalización es un documento con valor probatorio. Lo que la empresa declare, firme o entregue durante la visita pesa después en cada instancia.',
    alone: {
      title: 'Si enfrentas la fiscalización sin defensa',
      points: [
        'Firmas o reconoces infracciones que podían discutirse.',
        'Entregas documentación incompleta que agrava el acta.',
        'Dejas pasar el plazo para reconsiderar o reclamar la multa.',
        'Pagas multas calculadas sobre un tamaño de empresa equivocado.',
        'Las infracciones no corregidas reaparecen en la próxima fiscalización.',
      ],
    },
    withUs: {
      title: 'Con defensa laboral para tu empresa',
      points: [
        'Te decimos qué declarar, qué firmar y qué no durante la fiscalización.',
        'Revisamos el acta y detectamos errores de hecho y de calificación.',
        'Pedimos la reconsideración o la sustitución de la multa ante la DT.',
        'Reclamamos la multa ante el Juzgado de Letras del Trabajo si corresponde.',
        'Ordenamos contratos, jornadas y registros para cerrar el riesgo a futuro.',
      ],
    },
  },

  keyData: {
    eyebrow: 'Cómo se defiende la multa',
    h2: 'Las vías para · defender a tu empresa',
    intro:
      'Frente a una multa de la Inspección del Trabajo hay caminos concretos, cada uno con su plazo y su organismo. Elegir bien —y a tiempo— evita pagar de más.',
    head: ['Vía de defensa', 'Plazo', 'Ante quién', 'Qué hacemos'],
    rows: [
      {
        cells: [
          'Reconsideración',
          '30 días hábiles desde la notificación de la multa.',
          'Dirección del Trabajo (vía administrativa).',
          'Pedimos dejar sin efecto o rebajar la multa cursada.',
        ],
      },
      {
        cells: [
          'Sustitución de la multa',
          'Según resolución; micro y pequeña empresa.',
          'Dirección del Trabajo.',
          'Solicitamos cambiar la multa por capacitación o asistencia a programas.',
        ],
      },
      {
        cells: [
          'Reclamo judicial',
          '15 días hábiles desde la notificación.',
          'Juzgado de Letras del Trabajo de Copiapó.',
          'Reclamamos la multa ante el tribunal laboral.',
        ],
        critical: true,
      },
      {
        cells: [
          'Corrección de infracciones',
          'Plazo fijado en el acta de fiscalización.',
          'Dirección del Trabajo.',
          'Ordenamos contratos, jornadas y registros antes de la revisión.',
        ],
      },
    ],
    note:
      'Vías de defensa del Código del Trabajo. Los plazos, los montos de las multas y la procedencia de la sustitución dependen del tamaño de la empresa y de la infracción. Cada caso debe revisarse en concreto.',
  },

  process: {
    h2: 'Cómo defendemos · a tu empresa',
    intro:
      'Cinco pasos desde el acta de fiscalización hasta la multa resuelta. En cada etapa sabes qué hacemos y qué obtienes.',
    steps: [
      {
        num: '01',
        when: 'Al recibir el acta o la citación',
        what: 'Revisamos el acta de fiscalización: qué infracciones constata, sobre qué hechos y con qué multa.',
        receive: 'Un diagnóstico claro de lo que enfrenta tu empresa.',
        icon: FileSearch,
      },
      {
        num: '02',
        when: 'Primera semana',
        what: 'Ordenamos la documentación laboral y detectamos errores de hecho o de calificación en el acta.',
        receive: 'El listado de lo que se puede objetar y con qué respaldo.',
        icon: ClipboardCheck,
      },
      {
        num: '03',
        when: 'Semana 2',
        what: 'Definimos la vía: reconsideración, sustitución de la multa o reclamo judicial, con plazos y costos.',
        receive: 'La estrategia de defensa por escrito.',
        icon: GitBranch,
      },
      {
        num: '04',
        when: 'Dentro del plazo',
        what: 'Presentamos la reconsideración ante la DT o el reclamo ante el Juzgado de Letras del Trabajo.',
        receive: 'La defensa ingresada dentro de plazo, con respaldo.',
        icon: Send,
      },
      {
        num: '05',
        when: 'Al cierre',
        what: 'Hacemos seguimiento del resultado y dejamos a la empresa en regla para la próxima fiscalización.',
        receive: 'La multa resuelta y un plan de cumplimiento laboral.',
        icon: ShieldCheck,
      },
    ],
    waMessage:
      'Hola, la Inspección del Trabajo fiscalizó o multó a mi empresa en Copiapó. Mi situación es:',
  },

  documents: {
    h2: 'Qué necesitamos para defender tu empresa',
    intro:
      'Para revisar la fiscalización necesitamos el acta y la documentación laboral del período revisado. Si te falta algo, lo ordenamos contigo.',
    items: [
      'El acta de fiscalización o la resolución de multa de la Inspección del Trabajo.',
      'Contratos de trabajo del personal involucrado.',
      'Liquidaciones de sueldo y comprobantes de pago de remuneraciones.',
      'Registro de asistencia y control de jornada.',
      'Comprobantes de pago de cotizaciones previsionales.',
      'Reglamento interno y documentación de higiene y seguridad, si aplica.',
    ],
    fallbackNote:
      'Lo urgente es avisarnos apenas recibas el acta o la multa: los plazos para reconsiderar y reclamar son cortos. La documentación la ordenamos contigo en los días siguientes.',
  },

  lawyer: {
    h2: 'Quién coordina · la defensa de tu empresa',
    lead: {
      name: 'Iván Sáez Fernandoy',
      role: 'Abogado · Derecho Tributario y Penal Económico',
      image: '/equipo/ivan-saez.webp',
      bio: 'Abogado del estudio, coordina la defensa de empresas de Copiapó frente a la Inspección del Trabajo junto al área de Derecho Laboral de Defensa & Justicia. El estudio asume la respuesta al acta de fiscalización, la reconsideración de multas y el reclamo ante el Juzgado de Letras del Trabajo.',
      emblematic:
        'El equipo ha logrado dejar sin efecto y rebajar multas de la Dirección del Trabajo a empresas de la Región de Atacama, corrigiendo errores de calificación en el acta de fiscalización.',
      credentials: [
        'Defensa de empresas',
        'Derecho Laboral',
        'Inspección del Trabajo',
      ],
      waDirect:
        'Hola, vengo de la página de fiscalización de la Inspección del Trabajo. Mi empresa necesita defensa:',
    },
    supportNote:
      'La defensa se trabaja junto al área de Derecho Laboral del estudio, que ordena contratos, jornadas y cumplimiento — para que la empresa no solo resuelva la multa actual, sino que cierre el riesgo de la próxima fiscalización.',
  },

  resolvedCases: {
    h2: 'Multas laborales · que se revirtieron',
    intro:
      'Selección anonimizada de defensas ante la Inspección del Trabajo asumidas por el estudio. Datos modificados para proteger la confidencialidad.',
    cases: [
      {
        date: 'Mar 2025',
        type: 'Multa por infracciones de jornada y registro',
        venue: 'Dirección del Trabajo · Copiapó',
        outcome: 'Reconsideración acogida · multa dejada sin efecto',
        placeholder: true,
      },
      {
        date: 'Ene 2025',
        type: 'Multa calculada sobre tamaño de empresa erróneo',
        venue: 'Dirección del Trabajo · Copiapó',
        outcome: 'Multa recalculada y rebajada',
        placeholder: true,
      },
      {
        date: 'Oct 2024',
        type: 'Acta de fiscalización a pyme de comercio',
        venue: 'Juzgado de Letras del Trabajo · Copiapó',
        outcome: 'Reclamo judicial acogido en parte',
        placeholder: true,
      },
      {
        date: 'Jul 2024',
        type: 'Multa sustituida por capacitación (pequeña empresa)',
        venue: 'Dirección del Trabajo · Copiapó',
        outcome: 'Sustitución aprobada · sin pago de multa',
        placeholder: true,
      },
    ],
  },

  faq: {
    h2: 'Preguntas frecuentes · sobre la fiscalización laboral',
    intro:
      'Si la Inspección del Trabajo fiscalizó o multó a tu empresa, no respondas sin asesoría. Escríbenos por WhatsApp y te orientamos.',
    items: [
      {
        q: '¿Qué hago si la Inspección del Trabajo fiscalizó mi empresa?',
        a: 'Mantén la calma y no firmes ni declares nada sin entender qué estás reconociendo. El fiscalizador levanta un acta que tiene valor probatorio: lo que conste ahí pesa en cada instancia posterior. Reúne la documentación laboral, revisa el acta con asesoría y, si hay multa, evalúa de inmediato las vías para reconsiderarla o reclamarla.',
      },
      {
        q: '¿Cuánto tiempo tengo para reclamar una multa de la Inspección del Trabajo?',
        a: 'Por la vía administrativa, la reconsideración ante la propia Dirección del Trabajo tiene un plazo de 30 días hábiles. Por la vía judicial, el reclamo ante el Juzgado de Letras del Trabajo tiene un plazo de 15 días hábiles desde la notificación. Son plazos cortos: conviene actuar apenas recibes la multa.',
      },
      {
        q: '¿Se puede rebajar o anular una multa laboral?',
        a: 'Sí. Una multa puede dejarse sin efecto o rebajarse cuando hay errores de hecho, una calificación equivocada de la infracción o un cálculo basado en un tamaño de empresa incorrecto. Además, la micro y pequeña empresa puede solicitar sustituir la multa por la asistencia a un programa de capacitación, en los casos que la ley lo permite.',
      },
      {
        q: '¿Qué revisa la Inspección del Trabajo en una fiscalización?',
        a: 'Principalmente el cumplimiento del Código del Trabajo: contratos escritos y al día, jornada y registro de asistencia, pago de remuneraciones y horas extra, cotizaciones previsionales, feriados, y normas de higiene y seguridad. Una empresa con esa documentación ordenada enfrenta la fiscalización en una posición mucho más sólida.',
      },
      {
        q: '¿Esta materia es laboral o tributaria?',
        a: 'Es derecho laboral: la fiscalización la realiza la Dirección del Trabajo, no el SII. La mantenemos en esta sección porque así aparece en el menú del estudio, pero la defensa la lleva el área de Derecho Laboral de Defensa & Justicia. Si tu problema es con el SII, revisa las páginas de fiscalización y citaciones del SII.',
      },
      {
        q: '¿Defienden a la empresa o al trabajador?',
        a: 'En las fiscalizaciones de la Inspección del Trabajo asumimos la defensa de la empresa empleadora: respuesta al acta, reconsideración y reclamo de multas, y ordenamiento del cumplimiento laboral. Si eres trabajador y tu problema es un despido o una vulneración de derechos, revisa nuestra área de Derecho Laboral.',
      },
    ],
  },

  ctaFinal: {
    h2: 'Defiende a tu empresa · ante la Inspección del Trabajo',
    intro:
      'Cuéntanos qué fiscalizó o multó la Dirección del Trabajo y te decimos qué se puede reconsiderar, sustituir o reclamar, y en qué plazo.',
    waMessage:
      'Hola, la Inspección del Trabajo fiscalizó o multó a mi empresa en Copiapó. Mi situación es:',
    guarantees: [
      'Diagnóstico inicial sin compromiso',
      'Plazos y honorarios por escrito',
      'Te explicamos antes de cada paso',
      'Confidencialidad absoluta',
    ],
    mantra: { line1: 'La Inspección fiscaliza.', line2: 'Nosotros te defendemos.' },
    relatedServices: [
      {
        href: '/derecho-laboral',
        title: 'Derecho Laboral',
        body: 'Toda el área laboral del estudio: despidos, tutela, acoso y cumplimiento para empresas y trabajadores.',
      },
      {
        href: '/derecho-tributario/fiscalizacion-sii',
        title: 'Fiscalización del SII',
        body: 'Si además te fiscaliza el SII, revisamos el proceso tributario completo de tu empresa.',
      },
      {
        href: '/derecho-tributario/defensa-ante-sii',
        title: 'Defensa ante el SII',
        body: 'Representación ante el Tribunal Tributario y Aduanero de Atacama en casos con el SII.',
      },
    ],
  },
};
