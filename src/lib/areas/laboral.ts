import {
  Briefcase,
  Scale,
  Shield,
  AlertTriangle,
  Gavel,
  Building2,
  ClipboardCheck,
  Users,
  HeartHandshake,
  Award,
  Clock,
  Target,
} from 'lucide-react';
import type { AreaConfig } from './types';

export const laboralArea: AreaConfig = {
  slug: 'laboral',
  url: '/derecho-laboral',
  identityIcon: Briefcase,

  meta: {
    title: 'Abogado Laboral en Copiapó | Defensa y Justicia',
    description:
      'Defendemos trabajadores en Copiapó: despidos injustificados, nulidad del despido, tutela laboral, acoso y finiquitos mal liquidados. Más de 180 casos en 2024.',
  },

  hero: {
    eyebrow: 'Derecho Laboral',
    titlePlain: 'Defensa para',
    titleAccent: 'trabajadores',
    titleEnd: 'en Atacama',
    valueProp:
      '¿Te despidieron sin causa, no te pagaron tu finiquito o sufres acoso laboral? Llevamos tu caso al Juzgado de Letras del Trabajo de Copiapó con honorarios cerrados desde la primera reunión.',
    statChip: '180+ casos · 2024',
    contactHint: 'Respondemos en menos de 24 h',
  },

  subservices: {
    eyebrow: 'Cómo te ayudamos',
    title: 'Casos laborales',
    titleAccent: 'que resolvemos',
    titleEnd: 'cada semana',
    intro:
      'Cada situación tiene un procedimiento, un plazo y una indemnización distinta. Estos son los más frecuentes en los tribunales del trabajo de Atacama.',
    items: [
      {
        slug: 'despidos-injustificados',
        icon: AlertTriangle,
        title: 'Despido injustificado',
        oneliner: 'Te echaron sin causa real o sin carta de aviso. Tienes 60 días para demandar.',
        href: '/derecho-laboral/despidos-injustificados',
      },
      {
        slug: 'nulidad-del-despido',
        icon: Shield,
        title: 'Nulidad del despido (Ley Bustos)',
        oneliner: 'Te despidieron sin cotizaciones al día. El sueldo sigue corriendo hasta pagarte todo.',
        href: '/derecho-laboral/nulidad-del-despido',
      },
      {
        slug: 'juicios-de-tutela-laboral',
        icon: Scale,
        title: 'Tutela laboral',
        oneliner: 'Vulneración de derechos fundamentales en el trabajo. Indemnización agravada.',
        href: '/derecho-laboral/juicios-de-tutela-laboral',
      },
      {
        slug: 'acoso-laboral',
        icon: Gavel,
        title: 'Acoso laboral y Ley Karin',
        oneliner: 'Denuncia, investigación interna y demanda. Plazos urgentes desde la conducta.',
        href: '/derecho-laboral/acoso-laboral',
      },
      {
        slug: 'autodespidos',
        icon: ClipboardCheck,
        title: 'Autodespido',
        oneliner: 'Cuando el empleador incumple, eres tú quien pone fin con derecho a indemnización.',
        href: '/derecho-laboral/autodespidos',
      },
      {
        slug: 'despidos-por-necesidades-de-la-empresa',
        icon: Building2,
        title: 'Despido por necesidades de la empresa',
        oneliner: 'Si invocaron esta causal, revisamos si es real y si te pagaron el recargo del 30%.',
        href: '/derecho-laboral/despidos-por-necesidades-de-la-empresa',
      },
      {
        slug: 'defensa-de-trabajadores-a-honorarios',
        icon: Users,
        title: 'Trabajadores a honorarios',
        oneliner: 'Si emites boletas pero trabajas como dependiente, te corresponden los derechos laborales.',
        href: '/derecho-laboral/defensa-de-trabajadores-a-honorarios',
      },
      {
        slug: 'acoso-sexual',
        icon: Shield,
        title: 'Acoso sexual en el trabajo',
        oneliner: 'Procedimiento Ley Karin, denuncia ante la Inspección y demanda judicial.',
        href: '/derecho-laboral/acoso-sexual',
      },
    ],
  },

  why: {
    eyebrow: 'Por qué con nosotros',
    title: 'Litigamos en el',
    titleAccent: 'Juzgado del Trabajo',
    titleEnd: 'de Copiapó',
    intro:
      'No somos un call center que deriva tu caso. Conocemos a los jueces, a los inspectores y a las empresas demandadas habitualmente en Atacama.',
    reasons: [
      {
        icon: Award,
        title: 'Honorarios cerrados',
        body:
          'Cuota fija o cuota litis pactada por escrito antes de empezar. Sin sorpresas en el camino, sin cobros por etapa que no acordamos.',
      },
      {
        icon: Clock,
        title: 'Plazos reales',
        body:
          'Te decimos en la primera reunión cuánto demora cada etapa: conciliación, audiencia preparatoria y de juicio. Sin promesas vacías.',
      },
      {
        icon: Target,
        title: 'Estrategia probatoria',
        body:
          'Reunimos prueba documental, testimonial y pericial desde el día 1. El 70% de los juicios laborales se ganan o pierden por la prueba que se logró fijar.',
      },
    ],
    metrics: [
      { num: '180+', label: 'Casos laborales en 2024' },
      { num: '92%', label: 'Conciliaciones favorables' },
      { num: '60 días', label: 'Plazo para demandar el despido' },
      { num: '<24 h', label: 'Tiempo de respuesta inicial' },
    ],
  },

  team: {
    eyebrow: 'Equipo especializado',
    title: 'Los abogados que llevarán',
    titleAccent: 'tu caso laboral',
    intro:
      'Tu caso lo trabaja un abogado senior con apoyo procesal. No te derivamos a estudiantes en práctica.',
    members: [
      {
        name: 'Alfonso Araya Campusano',
        role: 'Abogado · Derecho laboral',
        image: '/equipo/alfonso-araya.webp',
      },
      {
        name: 'Diego Cortés Morales',
        role: 'Abogado · Derecho laboral',
        image: '/equipo/diego-cortes.webp',
      },
    ],
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que más nos',
    titleAccent: 'preguntan los trabajadores',
    intro:
      'Si tu caso no aparece aquí, escríbenos por WhatsApp y te respondemos hoy.',
    items: [
      {
        q: '¿Cuánto tiempo tengo para demandar un despido?',
        a: 'Tienes 60 días hábiles desde la fecha del despido para demandar despido injustificado, indebido o improcedente. Si pasas ese plazo, pierdes la acción y no hay vuelta atrás. Por eso si te despidieron, conviene asesorarse antes de los primeros 30 días.',
      },
      {
        q: '¿Qué pasa si no me pagaron las cotizaciones?',
        a: 'Aplica la "nulidad del despido" (Ley Bustos). Tu remuneración sigue corriendo desde el despido hasta que el empleador acredite el pago íntegro de las cotizaciones. En la práctica, suele significar varios meses de sueldo adicionales.',
      },
      {
        q: '¿Cuánto cobran por llevar un juicio laboral?',
        a: 'Trabajamos con dos modalidades: cuota fija (un monto cerrado pactado por escrito al inicio) o cuota litis (un porcentaje sobre lo que efectivamente recuperes). En la primera reunión te explicamos cuál conviene en tu caso.',
      },
      {
        q: '¿Sirve la denuncia en la Inspección del Trabajo?',
        a: 'Sirve como antecedente, pero no reemplaza la demanda judicial. La Inspección sólo puede multar al empleador y mediar; las indemnizaciones las ordena el Juzgado de Letras del Trabajo. Si tu caso amerita demanda, lo ideal es ir en paralelo.',
      },
      {
        q: '¿Atienden si vivo en otra comuna de Atacama?',
        a: 'Sí. Litigamos en todo el Juzgado de Letras del Trabajo de Copiapó, que tiene competencia regional. Las reuniones pueden ser por videollamada o presenciales en Mackenna #254, Copiapó.',
      },
      {
        q: '¿Cuánto demora un juicio laboral?',
        a: 'En promedio entre 4 y 8 meses desde la demanda hasta la sentencia. La conciliación, que ocurre en la primera audiencia (~60 días desde notificación), resuelve el 60% de los casos.',
      },
    ],
  },

  relatedBlog: {
    eyebrow: 'Guías laborales',
    title: 'Aprende sobre',
    titleAccent: 'tus derechos laborales',
    intro:
      'Guías escritas por nuestros abogados explicando situaciones reales sin tecnicismos.',
    posts: [
      {
        id: 1,
        title: 'Calculadora de Finiquito 2026: actualizada al Código del Trabajo',
        excerpt:
          'Estima tu finiquito en 2 minutos según el Código del Trabajo chileno vigente, incluyendo indemnización por años de servicio.',
        date: '2026-05-03T00:00:00',
        slug: 'calculadora-finiquito-chile',
        readTime: '5 min',
        cover:
          'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 2,
        title: 'Ley 40 horas: lo que cambia para trabajadores en 2026',
        excerpt:
          'Desde el 26 de abril entra en vigencia una nueva etapa de reducción de la jornada laboral. Lo que debes saber.',
        date: '2026-03-20T00:00:00',
        slug: 'ley-40-horas-2026-jornada-42-horas',
        readTime: '6 min',
        cover:
          'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 3,
        title: 'Orientación jurídica para TENS del Hospital de Copiapó',
        excerpt:
          'Derechos laborales del personal de la salud en Atacama: turnos, viáticos, asignaciones y términos contractuales.',
        date: '2025-10-24T00:00:00',
        slug: 'orientacion-juridica-tens-hospital-copiapo',
        readTime: '7 min',
        cover:
          'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&auto=format&fit=crop&q=70',
      },
    ],
  },
};
