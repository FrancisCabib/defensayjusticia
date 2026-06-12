import { Clock, Shield, FileCheck, MessageSquare } from 'lucide-react';

const guarantees = [
  {
    icon: Clock,
    title: 'Respuesta en 24 horas',
    body: 'Su solicitud llega a un abogado del área correspondiente el mismo día hábil. Nunca queda esperando.',
  },
  {
    icon: Shield,
    title: 'Honorarios definidos antes de empezar',
    body: 'Te informamos el costo de la consulta antes de agendar. Si tomamos el caso, firmamos honorarios cerrados y por escrito.',
  },
  {
    icon: FileCheck,
    title: 'Honorarios y plazos por escrito',
    body: 'Antes de iniciar, firmamos un mandato con etapas, tiempos y montos definidos. Sin sorpresas.',
  },
  {
    icon: MessageSquare,
    title: 'Comunicación directa',
    body: 'Habla siempre con el abogado a cargo de su caso, no con asistentes ni intermediarios.',
  },
];

export function WhyUs() {
  return (
    <section className="section-padding bg-cloud">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="eyebrow is-blue mb-4">Por qué elegirnos</div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              Cuatro garantías que firmamos{' '}
              <span className="accent-italic text-accent-600 font-normal">antes</span>{' '}
              de empezar.
            </h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              Sabemos lo que se siente confiar un problema legal a un desconocido. Por eso fijamos
              reglas claras desde la primera reunión.
            </p>
            <a
              href="#contacto"
              className="btn-primary mt-8 inline-flex"
            >
              Hablar con un abogado
              <span aria-hidden>→</span>
            </a>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {guarantees.map(({ icon: Icon, title, body }) => (
              <div key={title} className="card p-6">
                <div className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-lg text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
