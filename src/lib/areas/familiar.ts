import {
  Users,
  Heart,
  Baby,
  Shield,
  HeartCrack,
  Calendar,
  HeartHandshake,
  Award,
  Clock,
} from 'lucide-react';
import type { AreaConfig } from './types';

export const familiarArea: AreaConfig = {
  slug: 'familiar',
  url: '/derecho-familiar',
  identityIcon: Users,

  meta: {
    title: 'Abogado de Familia en Copiapó | Defensa y Justicia',
    description:
      'Derecho de familia en Copiapó: pensión de alimentos, divorcio, cuidado personal, régimen de visitas, VIF y adopción. Audiencias en menos de 30 días.',
  },

  hero: {
    eyebrow: 'Derecho Familiar',
    titlePlain: 'Acompañamiento en',
    titleAccent: 'tu familia',
    titleEnd: 'sin perder tiempo',
    valueProp:
      '¿Necesitas demandar pensión de alimentos, tramitar un divorcio o denunciar violencia intrafamiliar? Te acompañamos en cada audiencia del Tribunal de Familia de Copiapó con trato cercano y plazos cortos.',
    statChip: 'Audiencias <30 días',
    contactHint: 'Reserva total · datos protegidos',
  },

  subservices: {
    eyebrow: 'Cómo te ayudamos',
    title: 'Casos de familia',
    titleAccent: 'que llevamos',
    titleEnd: 'cada semana',
    intro:
      'En familia los plazos importan: protección, alimentos y medidas cautelares no esperan. Estos son los procedimientos más frecuentes.',
    items: [
      {
        slug: 'pension-de-alimentos',
        icon: HeartHandshake,
        title: 'Pensión de alimentos',
        oneliner: 'Demanda, aumento, rebaja o cese. Tribunal en menos de 30 días.',
        href: '/derecho-familiar/pension-de-alimentos',
      },
      {
        slug: 'divorcio',
        icon: HeartCrack,
        title: 'Divorcio',
        oneliner: 'De común acuerdo, unilateral o por culpa. Bienes, alimentos, hijos en un solo proceso.',
        href: '/derecho-familiar/divorcio',
      },
      {
        slug: 'cuidado-personal-tuicion',
        icon: Baby,
        title: 'Cuidado personal (tuición)',
        oneliner: 'Quién cuida a los hijos. Demanda, modificación y entrega inmediata.',
        href: '/derecho-familiar/cuidado-personal-tuicion',
      },
      {
        slug: 'regimen-de-visitas',
        icon: Calendar,
        title: 'Régimen de visitas',
        oneliner: 'Fijación, ampliación o restricción de visitas. Acuerdos antes de juicio.',
        href: '/derecho-familiar/regimen-de-visitas',
      },
      {
        slug: 'violencia-intrafamiliar',
        icon: Shield,
        title: 'Violencia intrafamiliar (VIF)',
        oneliner: 'Medidas de protección urgentes y demanda de cesación.',
        href: '/derecho-familiar/violencia-intrafamiliar',
      },
      {
        slug: 'adopcion-y-medidas-de-proteccion',
        icon: Heart,
        title: 'Adopción y medidas de protección',
        oneliner: 'Adopción nacional, susceptibilidad y representación de menores vulnerados.',
        href: '/derecho-familiar/adopcion-y-medidas-de-proteccion',
      },
    ],
  },

  why: {
    eyebrow: 'Por qué con nosotros',
    title: 'Familia con',
    titleAccent: 'cercanía',
    titleEnd: 'y plazos cortos',
    intro:
      'En familia, el tiempo es daño. Trabajamos para llegar a la primera audiencia antes de los 30 días y resolver con acuerdos siempre que sea posible.',
    reasons: [
      {
        icon: Clock,
        title: 'Audiencias rápidas',
        body:
          'Presentamos demandas con todos los anexos al primer intento para evitar rechazos. La primera audiencia se agenda en 25-35 días.',
      },
      {
        icon: HeartHandshake,
        title: 'Acuerdos cuando se puede',
        body:
          'En 60% de los casos llegamos a transacciones antes del juicio: protege a los hijos, ahorra tiempo y baja el costo emocional.',
      },
      {
        icon: Award,
        title: 'Trato confidencial',
        body:
          'Reuniones privadas, comunicación reservada y discreción total. Tu situación familiar no sale de nuestras manos.',
      },
    ],
    metrics: [
      { num: '<30 días', label: 'Primera audiencia' },
      { num: '60%', label: 'Acuerdos sin juicio' },
      { num: '24 h', label: 'Medidas de protección VIF' },
      { num: '100%', label: 'Confidencialidad' },
    ],
  },

  team: {
    eyebrow: 'Equipo especializado',
    title: 'La abogada que llevará',
    titleAccent: 'tu caso de familia',
    intro:
      'Atención diaria en el Tribunal de Familia de Copiapó, con trato cercano y reservado en cada etapa del proceso.',
    members: [
      {
        name: 'Marcela Iriarte Arias',
        role: 'Abogada · Derecho de Familia',
        image: '/equipo/marcela-iriarte.webp',
      },
    ],
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que nos preguntan',
    titleAccent: 'sobre familia',
    intro:
      'Todas las consultas familiares se atienden con reserva total. Si tu duda no aparece aquí, escríbenos por WhatsApp.',
    items: [
      {
        q: '¿Cuánto demora una demanda de pensión de alimentos?',
        a: 'La primera audiencia preparatoria se agenda en 25 a 35 días desde la demanda. En esa misma audiencia se fija pensión provisoria (de inmediato) y, si no hay acuerdo, se cita a juicio en otros 30-60 días. En total: 2 a 4 meses para sentencia definitiva.',
      },
      {
        q: '¿Cómo se calcula el monto de la pensión de alimentos?',
        a: 'Se considera la capacidad económica del alimentante y las necesidades del alimentario (educación, salud, vivienda). Mínimo legal: 40% del ingreso mínimo por un hijo, 30% por cada uno si son varios. Pero se pueden pedir montos mayores con prueba de gastos reales.',
      },
      {
        q: '¿Puedo divorciarme sin acuerdo con mi cónyuge?',
        a: 'Sí. Divorcio unilateral por cese efectivo de convivencia (3 años) o por culpa (causales específicas como infidelidad, violencia). El acuerdo agiliza el proceso, pero no es requisito.',
      },
      {
        q: 'Sufro violencia, ¿qué hago hoy?',
        a: 'Si hay riesgo actual, denuncia en Carabineros o PDI (24/7) o directamente en el Tribunal de Familia. Solicitamos medidas de protección urgentes (salida del agresor, prohibición de acercamiento, retención del agresor) que se otorgan dentro de 24 horas.',
      },
      {
        q: '¿Quién se queda con los hijos en una separación?',
        a: 'Por regla general, el cuidado personal es compartido por ambos padres. Si hay desacuerdo, decide el Tribunal de Familia considerando el interés superior del niño: edad, vínculo, condiciones del hogar, opinión del menor según madurez.',
      },
      {
        q: '¿Cobran por consultas iniciales de familia?',
        a: 'La primera consulta tiene un costo cerrado que te comunicamos antes de agendar. En esa reunión te entregamos opinión jurídica completa y plan de acción con honorarios fijos por etapa. Si decides no contratarnos, igual te llevas claridad.',
      },
    ],
  },

  relatedBlog: {
    eyebrow: 'Guías de familia',
    title: 'Aprende sobre',
    titleAccent: 'tus derechos familiares',
    intro:
      'Guías escritas por nuestras abogadas explicando procedimientos familiares sin tecnicismos.',
    posts: [
      {
        id: 1,
        title: 'Pensión de alimentos en Copiapó: guía 2025',
        excerpt:
          'Cómo se demanda, cómo se calcula, qué pasa si el alimentante no paga y cómo activar el embargo automático.',
        date: '2025-11-07T00:00:00',
        slug: 'pension-de-alimentos-copiapo',
        readTime: '7 min',
        cover:
          'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 2,
        title: 'Divorcio en Chile: tipos, plazos y costos',
        excerpt:
          'Divorcio de común acuerdo, unilateral y por culpa. Cuál conviene según tu situación.',
        date: '2025-09-15T00:00:00',
        slug: 'divorcio-chile-tipos-plazos',
        readTime: '6 min',
        cover:
          'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900&auto=format&fit=crop&q=70',
      },
      {
        id: 3,
        title: 'Cuidado personal compartido: cómo funciona en la práctica',
        excerpt:
          'La regla general en Chile, cómo se acuerda, cómo se modifica y qué pasa si una parte incumple.',
        date: '2025-08-22T00:00:00',
        slug: 'cuidado-personal-compartido',
        readTime: '8 min',
        cover:
          'https://images.unsplash.com/photo-1607582901835-840bd9a01c69?w=900&auto=format&fit=crop&q=70',
      },
    ],
  },
};
