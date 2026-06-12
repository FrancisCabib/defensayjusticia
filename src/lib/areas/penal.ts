import {
  Scale,
  AlertOctagon,
  Shield,
  Gavel,
  Car,
  Pill,
  Eye,
  Building2,
  Clock,
  Target,
  Siren,
  FileWarning,
  EyeOff,
  TrendingDown,
  MessageCircle,
  CalendarCheck,
  FileSearch,
  Microscope,
  ScrollText,
  Award,
  Lock,
} from 'lucide-react';
import type { AreaConfig } from './types';

export const penalArea: AreaConfig = {
  slug: 'penal',
  url: '/derecho-penal',
  identityIcon: Scale,

  meta: {
    title: 'Abogado Penalista en Copiapó 24/7 | Defensa y Justicia',
    description:
      'Defensa penal urgente en Copiapó: control de detención, ebriedad, Ley 20.000, querellas y delitos contra la propiedad. Atención 24/7 por WhatsApp.',
  },

  // ─────────────────────────── V2 — Variants (PENAL: urgency + confidencialidad)

  variants: {
    urgency24x7: true,
    confidentialityFirst: true,
    deadlineCountdown: null,
    consequenceWeight: 'med',
    priceTransparency: 'support',
  },

  hero: {
    eyebrow: 'Derecho Penal',
    titlePlain: 'Abogado Penalista en Copiapó',
    titleAccent: 'que llega al control',
    titleEnd: 'de detención',
    valueProp:
      '¿Detuvieron a un familiar, eres imputado o fuiste víctima de un delito? Nos hacemos cargo desde la audiencia de control de detención ante el Juzgado de Garantía de Copiapó. Apoyo investigativo de un ex detective de la PDI con más de 20 años.',
    statChip: '94% defensas favorables',
    contactHint: 'Turno por WhatsApp también en horarios no hábiles',
    waMessage:
      'URGENTE. Necesito un abogado penalista en Copiapó. La situación es:',
    trustChips: [
      '94% defensas favorables',
      'Atención 24/7 detenciones',
      'Juzgado de Garantía Copiapó',
    ],
  },

  subservices: {
    eyebrow: 'Cómo te ayudamos',
    title: 'Delitos en los que',
    titleAccent: 'litigamos',
    titleEnd: 'habitualmente',
    intro:
      'Cada delito tiene su procedimiento, sus plazos y sus penas asociadas. Estos son los más frecuentes en el Juzgado de Garantía de Copiapó.',
    items: [
      {
        slug: 'delitos-contra-la-propiedad',
        icon: Building2,
        title: 'Delitos contra la propiedad',
        oneliner:
          'Robos, hurtos, receptación y apropiación indebida. Defensa desde el control de detención.',
        href: '/derecho-penal/delitos-contra-la-propiedad',
      },
      {
        slug: 'delitos-contra-las-personas',
        icon: AlertOctagon,
        title: 'Delitos contra las personas',
        oneliner:
          'Lesiones, amenazas, homicidio. Defensa técnica y peritajes desde el día 1.',
        href: '/derecho-penal/delitos-contra-las-personas',
      },
      {
        slug: 'delitos-sexuales',
        icon: Lock,
        title: 'Delitos sexuales',
        oneliner:
          'Causas sensibles. Defensa de imputados y representación de víctimas, con reserva total.',
        href: '/derecho-penal/delitos-sexuales',
      },
      {
        slug: 'manejo-en-estado-de-ebriedad',
        icon: Car,
        title: 'Manejo en estado de ebriedad',
        oneliner:
          'Suspensiones, pruebas mal tomadas y procedimientos abreviados. Negociamos la pena.',
        href: '/derecho-penal/manejo-en-estado-de-ebriedad',
      },
      {
        slug: 'ley-20-000-drogas',
        icon: Pill,
        title: 'Ley 20.000 — drogas',
        oneliner:
          'Microtráfico, tráfico y consumo. La calificación del delito cambia la pena por años.',
        href: '/derecho-penal/ley-20-000-drogas',
      },
      {
        slug: 'delitos-de-la-ley-de-transito',
        icon: Siren,
        title: 'Delitos de la Ley de Tránsito',
        oneliner:
          'Cuasidelitos, atropellos, fuga del lugar. Pericias mecánicas y declaraciones.',
        href: '/derecho-penal/delitos-de-la-ley-de-transito',
      },
      {
        slug: 'delitos-contra-la-funcion-publica',
        icon: Shield,
        title: 'Delitos contra la función pública',
        oneliner:
          'Cohecho, malversación, fraude al fisco. Defensa de funcionarios y particulares imputados.',
        href: '/derecho-penal/delitos-contra-la-funcion-publica',
      },
      {
        slug: 'defensa-activa',
        icon: Shield,
        title: 'Defensa penal activa',
        oneliner:
          'Estrategia de defensa desde la detención: investigación propia y salidas alternativas.',
        href: '/derecho-penal/defensa-activa',
      },
      {
        slug: 'resguardo-de-derechos',
        icon: ScrollText,
        title: 'Resguardo de derechos',
        oneliner:
          'Tus garantías como imputado: derecho a defensa, a guardar silencio y debido proceso.',
        href: '/derecho-penal/resguardo-de-derechos',
      },
      {
        slug: 'querellas-y-victimas',
        icon: Gavel,
        title: 'Querellas y víctimas',
        oneliner:
          'Si fuiste víctima de un delito, te representamos como querellante particular.',
        href: '/derecho-penal/querellas',
      },
      {
        slug: 'control-de-detencion',
        icon: Eye,
        title: 'Control de detención',
        oneliner:
          'La primera audiencia define mucho. Te acompañamos en las 24 h posteriores a la detención.',
        href: '/derecho-penal/control-de-detencion',
      },
    ],
  },

  // ─────────────────────────── V2 — Bloque 3: Consequence

  consequence: {
    eyebrow: 'El costo de esperar',
    title: 'Las primeras horas de una detención son',
    titleAccent: 'decisivas',
    subhead:
      'Lo que se hace —o se deja de hacer— en las primeras 24 horas marca el rumbo de toda la defensa. Por eso atendemos detenciones a cualquier hora.',
    items: [
      {
        icon: EyeOff,
        title: 'Declaraciones sin defensor',
        body:
          'Lo que digas en la unidad policial o en la audiencia sin abogado puede usarse en tu contra. Hay derechos que se renuncian si nadie los hace valer en el momento.',
      },
      {
        icon: FileWarning,
        title: 'Medidas cautelares más estrictas',
        body:
          'Sin defensa técnica, la Fiscalía tiende a pedir prisión preventiva. Llegar al control con abogado cambia el resultado en la mayoría de los casos.',
      },
      {
        icon: TrendingDown,
        title: 'Daño reputacional digital',
        body:
          'Las primeras noticias quedan en Google para siempre. Una defensa temprana ayuda a evitar formalizaciones públicas innecesarias y a controlar el relato.',
      },
    ],
    waMessage:
      'Necesito defensa penal urgente. Soy/un familiar fue (detenido / imputado / víctima).',
  },

  // ─────────────────────────── V2 — Bloque 4: Process

  process: {
    eyebrow: 'Cómo trabajamos contigo',
    title: 'Defensa penal',
    titleAccent: 'paso a paso',
    titleEnd: 'en Copiapó',
    intro:
      'Desde la detención hasta el cierre del caso. Sabes qué pasa en cada etapa, qué necesitamos de ti y qué esperar.',
    steps: [
      {
        when: 'Hoy · cualquier hora',
        title: 'Llamada urgente o WhatsApp',
        description:
          'Contestamos 24/7 para detenciones. Te decimos qué hacer en los próximos minutos y coordinamos audiencia.',
        icon: MessageCircle,
      },
      {
        when: 'Día 1 · primeras 24 h',
        title: 'Acudimos al control de detención',
        description:
          'Comparecemos en el Juzgado de Garantía de Copiapó. Discutimos legalidad de la detención y medidas cautelares.',
        icon: Siren,
      },
      {
        when: 'Día 7-30',
        title: 'Investigación paralela',
        description:
          'Nuestro ex detective de la PDI levanta prueba propia. Detectamos vicios en cadena de custodia y diligencias.',
        icon: Microscope,
      },
      {
        when: 'Mes 1-6',
        title: 'Audiencias intermedias y salidas',
        description:
          'Negociamos suspensión condicional, acuerdos reparatorios o procedimiento abreviado cuando conviene. Vamos a juicio cuando hay defensa.',
        icon: Scale,
      },
      {
        when: 'Mes 6-12',
        title: 'Juicio oral y sentencia',
        description:
          'Si llega a juicio, te preparamos para declarar. Examinamos peritos y testigos. La sentencia se dicta en plazos legales.',
        icon: Gavel,
      },
      {
        when: 'Al cierre',
        title: 'Recursos y cumplimiento',
        description:
          'Evaluamos recursos de nulidad o apelación. Te explicamos pasos para cumplimiento o reinserción.',
        icon: Award,
      },
    ],
    waMessage:
      'Hola, quiero empezar mi defensa penal en Copiapó. ¿Cómo procedemos?',
  },

  why: {
    eyebrow: 'Por qué con nosotros',
    title: 'Defensa penal con',
    titleAccent: 'experiencia investigativa',
    titleEnd: 'real',
    intro:
      'Contamos con un ex detective de la PDI con más de 20 años en investigación criminal. Eso nos permite anticipar la prueba que va a presentar la Fiscalía.',
    reasons: [
      {
        icon: Siren,
        title: 'Atención 24/7',
        body:
          'Las detenciones no avisan. Tenemos turno por WhatsApp en horarios no hábiles para acudir al control de detención dentro de las 24 horas.',
      },
      {
        icon: Shield,
        title: 'Investigación paralela',
        body:
          'Con nuestro ex detective de la PDI reconstruimos los hechos desde el lado de la defensa. Detectamos cadenas de custodia rotas y diligencias mal tomadas.',
      },
      {
        icon: Target,
        title: 'Salidas alternativas cuando conviene',
        body:
          'Suspensión condicional, acuerdo reparatorio o procedimiento abreviado. Negociamos cuando es la mejor salida y vamos a juicio cuando hay defensa.',
      },
    ],
    metrics: [
      { num: '94%', label: 'Resultados favorables' },
      { num: '24/7', label: 'Disponibilidad detenciones' },
      { num: '20+', label: 'Años de experiencia PDI' },
      { num: '0', label: 'Casos derivados a terceros' },
    ],
  },

  team: {
    eyebrow: 'Equipo especializado',
    title: 'Los abogados que llevarán',
    titleAccent: 'tu defensa penal',
    intro:
      'Tu defensa la lleva un abogado penalista con apoyo investigativo de un ex PDI. Acompañamiento en cada audiencia.',
    // Equipo penal real del estudio
    lead: {
      name: 'Raúl Peña Navarrete',
      role: 'Abogado · Defensa penal',
      image: '/equipo/raul-pena.webp',
      bio: 'Abogado penalista con práctica habitual en el Juzgado de Garantía y el Tribunal Oral en lo Penal de Copiapó. Defiende a imputados y acusados en delitos contra las personas y la propiedad, Ley 20.000 y delitos de la Ley de Tránsito, y representa a víctimas como querellante. Une rigor técnico-procesal con disponibilidad real cuando el tiempo apremia.',
      emblematic:
        'Su defensa empieza por revisar el procedimiento policial —detención, cadena de custodia, pericias—, donde suelen estar los vicios que hacen caer la prueba de la Fiscalía. La estrategia se define contigo en la primera reunión, no sobre la marcha.',
      waDirect:
        'Hola Raúl, vengo de la página de derecho penal. Mi situación es:',
    },
    support: [
      {
        name: 'Verardo Rojas Olivares',
        role: 'Abogado · Defensa penal',
        image: '/equipo/verardo-rojas.webp',
      },
    ],
    // Fallback V1 (no se usa porque `lead` está presente)
    members: [
      {
        name: 'Raúl Peña Navarrete',
        role: 'Abogado · Defensa penal',
        image: '/equipo/raul-pena.webp',
      },
      {
        name: 'Verardo Rojas Olivares',
        role: 'Abogado · Defensa penal',
        image: '/equipo/verardo-rojas.webp',
      },
    ],
  },

  // ─────────────────────────── V2 — Bloque 7: Resolved cases

  resolvedCases: {
    eyebrow: 'Casos resueltos',
    title: 'Resultados reales en',
    titleAccent: 'Copiapó',
    titleEnd: 'y Atacama',
    intro:
      'Selección de casos cerrados en los últimos 24 meses. Datos modificados para proteger la confidencialidad de cada cliente.',
    cases: [
      {
        date: 'Ago 2024',
        type: 'Defensa Ley 20.000 microtráfico',
        venue: 'Juzgado de Garantía de Copiapó',
        outcome: 'Suspensión condicional sin antecedentes previos',
        placeholder: true,
      },
      {
        date: 'Jun 2024',
        type: 'Manejo en ebriedad con resultado leve',
        venue: 'Procedimiento abreviado',
        outcome: 'Pena efectiva evitada',
        placeholder: true,
      },
      {
        date: 'Mar 2024',
        type: 'Defensa por delito contra la propiedad',
        venue: 'Tribunal Oral en lo Penal de Copiapó',
        outcome: 'Absolución',
        placeholder: true,
      },
      {
        date: 'Ene 2024',
        type: 'Querella víctima de estafa',
        venue: 'Recuperación judicial vía Fiscalía',
        outcome: '$9,2M reintegrados al cliente',
        placeholder: true,
      },
      {
        date: 'Oct 2023',
        type: 'Cuasidelito de lesiones — accidente vial',
        venue: 'Salida alternativa · acuerdo reparatorio',
        outcome: 'Sin antecedentes, sin pena privativa',
        placeholder: true,
      },
      {
        date: 'Jul 2023',
        type: 'Defensa Ley de Tránsito · alcoholemia',
        venue: 'Impugnación de cadena de custodia',
        outcome: 'Absolución por prueba ilícita',
        placeholder: true,
      },
    ],
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que nos preguntan',
    titleAccent: 'sobre defensa penal',
    intro:
      'Si tu situación es urgente, escríbenos por WhatsApp y respondemos en minutos a cualquier hora.',
    items: [
      {
        q: 'Detuvieron a un familiar, ¿qué hago en las primeras horas?',
        a: 'Lo primero: no firmes ninguna declaración sin abogado presente. Llámanos por WhatsApp (atendemos 24/7) y vamos al control de detención que se hace dentro de las 24 horas siguientes en el Juzgado de Garantía. Ahí se define si queda detenido o con medida cautelar.',
        category: 'proceso',
      },
      {
        q: '¿Qué pasa si me tomaron mal la alcoholemia?',
        a: 'Si el procedimiento de pesquisa no cumplió los protocolos (testigos, cadena de custodia, equipo certificado), la prueba puede impugnarse. Hemos logrado absoluciones y condenas mínimas por errores en la toma de muestra. Conviene revisar el parte policial con detalle.',
        category: 'proceso',
      },
      {
        q: '¿Sirve la suspensión condicional o conviene ir a juicio?',
        a: 'Depende del caso. La suspensión condicional evita el juicio y la condena pero exige condiciones por 1-3 años. Si la prueba de la Fiscalía es débil o hay vicios, puede convenir más ir a juicio oral. Lo evaluamos contigo en la primera reunión.',
        category: 'proceso',
      },
      {
        q: '¿Cuánto cobran por una defensa penal?',
        a: 'Pactamos honorario fijo por etapa: investigación, preparación de juicio y juicio oral. Te entregamos el detalle por escrito antes de empezar. No cobramos por audiencia ni por hora.',
        category: 'precio',
      },
      {
        q: 'Soy víctima de un delito, ¿necesito abogado si la Fiscalía ya investiga?',
        a: 'Sí. El Ministerio Público representa al Estado, no a ti como víctima. Si quieres asegurar reparación, ejercer querellante particular y presionar la investigación, necesitas un abogado de tu parte. Es gratuito en algunos casos por la CAVI.',
        category: 'proceso',
      },
      {
        q: '¿La Defensoría Penal Pública no me sirve?',
        a: 'Para muchos casos sí. Si tu caso es complejo, si quieres defensor de tu elección, si la DPP está sobrecargada o si necesitas peritos privados (mecánicos, psicológicos, contables), la defensa particular marca diferencia.',
        category: 'alternativa',
      },
      {
        q: '¿Atienden de noche y fines de semana?',
        a: 'Sí. Hay turno permanente por WhatsApp para detenciones. Si tu caso no es urgente, agendamos al día hábil siguiente.',
        category: 'proceso',
      },
      {
        q: '¿Mi conversación queda 100% reservada?',
        a: 'Sí. Todo lo conversado queda amparado por secreto profesional. Puedes consultar inicialmente por WhatsApp sin entregar nombre completo si prefieres.',
        category: 'otros',
      },
    ],
  },

  // ─────────────────────────── V2 — Bloque 9: Resources

  resources: {
    eyebrow: 'Guías penales',
    title: 'Aprende sobre',
    titleAccent: 'derecho penal',
    intro:
      'Guías escritas por nuestros abogados explicando procedimientos penales sin tecnicismos.',
    blogCategorySlug: 'derecho-penal',
    posts: [
      {
        id: 1,
        title: 'Riñas en fondas: cuándo se transforman en delito',
        excerpt:
          'Lesiones, daños y desórdenes públicos en fiestas patrias. Qué hace Carabineros y qué puedes alegar.',
        date: '2025-09-18T00:00:00',
        slug: 'rinas-en-fondas',
        readTime: '5 min',
        cover:
          'https://images.unsplash.com/photo-1485872299712-c89c4a4d7be9?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 2,
        title: 'Accidente en Fiestas Patrias en Copiapó',
        excerpt:
          'Qué hacer si chocaste o atropellaste durante el 18. Manejo en ebriedad, fuga y cuasidelito.',
        date: '2025-09-05T00:00:00',
        slug: 'accidente-fiestas-patrias-copiapo',
        readTime: '6 min',
        cover:
          'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 3,
        title: 'Guía rápida: qué hacer en un control de detención',
        excerpt:
          'Tus derechos en las primeras 24 horas, qué firmar y qué no, cómo prepararte para la audiencia.',
        date: '2025-08-12T00:00:00',
        slug: 'control-de-detencion-guia',
        readTime: '7 min',
        cover:
          'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=900&auto=format&fit=crop&q=70',
      },
    ],
    tools: [
      {
        type: 'pdf',
        title: 'Las primeras 24 horas de una detención',
        description:
          'Checklist descargable: qué hacer, qué firmar, qué no firmar, a quién llamar.',
        href: '#',
        placeholder: true,
      },
      {
        type: 'external-tool',
        title: 'Reservas reservadas vía WhatsApp',
        description:
          'Atención 24/7 en horarios no hábiles para detenciones urgentes.',
        href: 'https://wa.me/56955391302',
      },
    ],
  },

  // ─────────────────────────── V2 — Bloque 10: CTA final

  ctaFinal: {
    eyebrow: 'Hablemos ahora',
    title: 'Agenda una consulta',
    titleAccent: 'penal urgente',
    titleEnd: 'en Copiapó',
    intro:
      'Atención 24/7 por WhatsApp para detenciones. Para consultas no urgentes, agendamos dentro de 48 horas hábiles. 100% confidencial.',
    waMessage:
      'Hola, necesito agendar una consulta urgente con un abogado penalista en Copiapó.',
    guarantees: [
      'Consulta inicial sin compromiso',
      'Atención 24/7 para detenciones',
      'Honorarios fijos por etapa',
      'Reserva total bajo secreto profesional',
    ],
  },

  // ─────────────────────────── V1 legacy (compatibilidad — no se renderiza si `resources` existe)

  relatedBlog: {
    eyebrow: 'Guías penales',
    title: 'Aprende sobre',
    titleAccent: 'derecho penal',
    intro:
      'Guías escritas por nuestros abogados explicando procedimientos penales sin tecnicismos.',
    posts: [
      {
        id: 1,
        title: 'Riñas en fondas: cuándo se transforman en delito',
        excerpt:
          'Lesiones, daños y desórdenes públicos en fiestas patrias. Qué hace Carabineros y qué puedes alegar.',
        date: '2025-09-18T00:00:00',
        slug: 'rinas-en-fondas',
        readTime: '5 min',
        cover:
          'https://images.unsplash.com/photo-1485872299712-c89c4a4d7be9?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 2,
        title: 'Accidente en Fiestas Patrias en Copiapó',
        excerpt:
          'Qué hacer si chocaste o atropellaste durante el 18. Manejo en ebriedad, fuga y cuasidelito.',
        date: '2025-09-05T00:00:00',
        slug: 'accidente-fiestas-patrias-copiapo',
        readTime: '6 min',
        cover:
          'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 3,
        title: 'Guía rápida: qué hacer en un control de detención',
        excerpt:
          'Tus derechos en las primeras 24 horas, qué firmar y qué no, cómo prepararte para la audiencia.',
        date: '2025-08-12T00:00:00',
        slug: 'control-de-detencion-guia',
        readTime: '7 min',
        cover:
          'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=900&auto=format&fit=crop&q=70',
      },
    ],
  },
};
