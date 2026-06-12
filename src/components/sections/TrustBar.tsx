import { Star, Award, Users, Briefcase } from 'lucide-react';

const stats = [
  { icon: Briefcase, num: '1.000+', label: 'Casos resueltos' },
  { icon: Users, num: '12', label: 'Abogados expertos' },
  { icon: Award, num: '11', label: 'Años defendiendo' },
  { icon: Star, num: '4.9', label: '230+ reseñas Google' },
];

export function TrustBar() {
  return (
    <section className="py-10 md:py-12 bg-slate-900 text-white">
      <div className="container-main">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map(({ icon: Icon, num, label }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="flex-none w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-gold-300">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-semibold leading-none">{num}</div>
                <div className="text-xs md:text-sm text-slate-300 mt-1.5">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
