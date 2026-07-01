'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Magnetic } from '@/components/ui/motion/MagneticButton';

type NavChild = { name: string; href: string };
type NavArea = { name: string; href: string; children?: NavChild[] };

/** Subpáginas del área Laboral — orden de la navegación del sitio. */
const laboralChildren: NavChild[] = [
  { name: 'Nulidad del despido', href: '/derecho-laboral/nulidad-del-despido/' },
  {
    name: 'Despido por necesidades de la empresa',
    href: '/derecho-laboral/despidos-por-necesidades-de-la-empresa/',
  },
  {
    name: 'Despido injustificado',
    href: '/derecho-laboral/despidos-injustificados/',
  },
  { name: 'Autodespido', href: '/derecho-laboral/autodespidos/' },
  { name: 'Acoso sexual laboral', href: '/derecho-laboral/acoso-sexual/' },
  {
    name: 'Acoso laboral y Ley Karin',
    href: '/derecho-laboral/acoso-laboral/',
  },
  {
    name: 'Trabajadores a honorarios',
    href: '/derecho-laboral/defensa-de-trabajadores-a-honorarios/',
  },
  {
    name: 'Juicios de tutela laboral',
    href: '/derecho-laboral/juicios-de-tutela-laboral/',
  },
];

/** Subpáginas del área Penal — orden: enfoque/etapa primero, luego delitos. */
const penalChildren: NavChild[] = [
  { name: 'Defensa activa', href: '/derecho-penal/defensa-activa/' },
  { name: 'Resguardo de derechos', href: '/derecho-penal/resguardo-de-derechos/' },
  { name: 'Control de detención', href: '/derecho-penal/control-de-detencion/' },
  { name: 'Querellas y víctimas', href: '/derecho-penal/querellas/' },
  {
    name: 'Delitos contra la propiedad',
    href: '/derecho-penal/delitos-contra-la-propiedad/',
  },
  {
    name: 'Delitos contra las personas',
    href: '/derecho-penal/delitos-contra-las-personas/',
  },
  { name: 'Delitos sexuales', href: '/derecho-penal/delitos-sexuales/' },
  {
    name: 'Delitos de la Ley de Tránsito',
    href: '/derecho-penal/delitos-de-la-ley-de-transito/',
  },
  {
    name: 'Manejo en estado de ebriedad',
    href: '/derecho-penal/manejo-en-estado-de-ebriedad/',
  },
  { name: 'Ley 20.000 — drogas', href: '/derecho-penal/ley-20-000-drogas/' },
  {
    name: 'Delitos contra la función pública',
    href: '/derecho-penal/delitos-contra-la-funcion-publica/',
  },
];

/** Subpáginas del área Tributaria — orden: clúster SII, luego societario y laboral. */
const tributarioChildren: NavChild[] = [
  { name: 'Citaciones del SII', href: '/derecho-tributario/citaciones-sii/' },
  {
    name: 'Liquidaciones mal calculadas',
    href: '/derecho-tributario/liquidaciones-sii-mal-calculadas/',
  },
  {
    name: 'Procesos de fiscalización del SII',
    href: '/derecho-tributario/fiscalizacion-sii/',
  },
  {
    name: 'Prescripción tributaria',
    href: '/derecho-tributario/prescripcion-tributaria/',
  },
  {
    name: 'Defensa de casos ante el SII',
    href: '/derecho-tributario/defensa-ante-sii/',
  },
  {
    name: 'Estatutos societarios defectuosos',
    href: '/derecho-tributario/estatutos-societarios-defectuosos/',
  },
  {
    name: 'Fiscalizaciones de la Inspección del Trabajo',
    href: '/derecho-tributario/fiscalizaciones-inspeccion-del-trabajo/',
  },
];

/** Subpáginas del área Familiar — orden del menú del sitio. */
const familiarChildren: NavChild[] = [
  {
    name: 'Pensión de alimentos',
    href: '/derecho-familiar/pension-de-alimentos/',
  },
  { name: 'Divorcio', href: '/derecho-familiar/divorcio/' },
  {
    name: 'Cuidado personal (tuición)',
    href: '/derecho-familiar/cuidado-personal-tuicion/',
  },
  {
    name: 'Régimen de visitas',
    href: '/derecho-familiar/regimen-de-visitas/',
  },
  {
    name: 'Adopción y medidas de protección',
    href: '/derecho-familiar/adopcion-y-medidas-de-proteccion/',
  },
  {
    name: 'Violencia intrafamiliar',
    href: '/derecho-familiar/violencia-intrafamiliar/',
  },
];

/** Subpáginas del área Civil — orden del menú del sitio. */
const civilChildren: NavChild[] = [
  {
    name: 'Herencias y posesión efectiva',
    href: '/derecho-civil/herencias-y-posesion-efectiva/',
  },
  { name: 'Juicios de arriendo', href: '/derecho-civil/juicios-de-arriendo/' },
  {
    name: 'Juicios ejecutivos (cobranza)',
    href: '/derecho-civil/juicios-ejecutivos/',
  },
  { name: 'Contratos civiles', href: '/derecho-civil/contratos/' },
  { name: 'Responsabilidad civil', href: '/derecho-civil/responsabilidad-civil/' },
  {
    name: 'Recursos administrativos',
    href: '/derecho-civil/recursos-administrativos-y-reclamaciones/',
  },
];

const areas: NavArea[] = [
  { name: 'Laboral', href: '/derecho-laboral/', children: laboralChildren },
  { name: 'Penal', href: '/derecho-penal/', children: penalChildren },
  { name: 'Tributario', href: '/derecho-tributario/', children: tributarioChildren },
  { name: 'Familia', href: '/derecho-familiar/', children: familiarChildren },
  { name: 'Civil', href: '/derecho-civil/', children: civilChildren },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [openMobileArea, setOpenMobileArea] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 20);
        // Don't hide near the top or when the menu is open
        if (y > 140 && y - last > 6) setHidden(true);
        else if (last - y > 6 || y < 80) setHidden(false);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{
        y: '0%',
        backgroundColor: 'rgba(255,255,255,0)',
        borderBottomColor: 'rgba(226,232,240,0)',
        backdropFilter: 'blur(0px)',
      }}
      animate={{
        y: hidden && !open ? '-100%' : '0%',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.94)' : 'rgba(255,255,255,0)',
        borderBottomColor: scrolled ? 'rgba(226,232,240,0.8)' : 'rgba(226,232,240,0)',
        backdropFilter: scrolled ? 'blur(10px)' : 'blur(0px)',
      }}
      transition={{
        y: { type: 'spring', stiffness: 260, damping: 28 },
        backgroundColor: { duration: 0.3 },
        borderBottomColor: { duration: 0.3 },
        backdropFilter: { duration: 0.3 },
      }}
      style={{ borderBottomWidth: 1, borderBottomStyle: 'solid' }}
      className="fixed top-0 inset-x-0 z-50 will-change-transform"
    >
      <div className="container-main">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            href="/"
            className="group flex items-baseline gap-1.5 font-display"
            aria-label="Defensa y Justicia"
          >
            <motion.span
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-bold text-lg md:text-xl text-slate-900 leading-none"
            >
              Defensa
            </motion.span>
            <motion.span
              initial={reduced ? false : { opacity: 0, rotate: -25, y: -6 }}
              animate={{ opacity: 1, rotate: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="accent-italic text-accent-600 text-lg md:text-xl leading-none inline-block"
            >
              y
            </motion.span>
            <motion.span
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-bold text-lg md:text-xl text-slate-900 leading-none"
            >
              Justicia
            </motion.span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {areas.map((a, i) => (
              <motion.div
                key={a.name}
                initial={reduced ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.25 + i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={a.children ? 'relative group/area' : undefined}
              >
                {a.children ? (
                  <>
                    <Link
                      href={a.href}
                      className="relative flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
                    >
                      {a.name}
                      <ChevronDown
                        aria-hidden
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover/area:rotate-180 group-focus-within/area:rotate-180"
                      />
                      <span
                        aria-hidden
                        className="absolute left-0 right-[1.125rem] -bottom-1 h-[2px] bg-accent-500 origin-left scale-x-0 group-hover/area:scale-x-100 transition-transform duration-300"
                      />
                    </Link>
                    <div className="absolute top-full left-0 z-50 pt-3 opacity-0 invisible translate-y-1 transition-all duration-200 group-hover/area:opacity-100 group-hover/area:visible group-hover/area:translate-y-0 group-focus-within/area:opacity-100 group-focus-within/area:visible group-focus-within/area:translate-y-0">
                      <div className="w-[20rem] bg-white border border-slate-200 rounded-xl shadow-[0_24px_60px_-30px_rgba(15,23,42,0.28)] p-2">
                        <div className="px-3 py-2 text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                          Derecho {a.name}
                        </div>
                        <ul>
                          {a.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-slate-900 hover:bg-cloud transition-colors"
                              >
                                {c.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-1 border-t border-slate-100 pt-1">
                          <Link
                            href={a.href}
                            className="block px-3 py-2 rounded-lg text-sm font-semibold text-accent-700 hover:bg-cloud transition-colors"
                          >
                            Ver todo Derecho {a.name} →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={a.href}
                    className="relative text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors group/link"
                  >
                    {a.name}
                    <span
                      aria-hidden
                      className="absolute left-0 right-0 -bottom-1 h-[2px] bg-accent-500 origin-left scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300"
                    />
                  </Link>
                )}
              </motion.div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.a
              href="tel:+56955391302"
              initial={reduced ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors group/phone"
            >
              <motion.span
                whileHover={reduced ? undefined : { rotate: [0, -10, 10, -5, 0] }}
                transition={{ duration: 0.5 }}
                className="inline-flex"
              >
                <Phone className="w-4 h-4" />
              </motion.span>
              +56 9 5539 1302
            </motion.a>
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:inline-flex"
            >
              <Magnetic strength={0.25}>
                <Link href="#contacto" className="btn-primary !py-2.5 !px-5 text-sm">
                  Agenda tu consulta
                </Link>
              </Magnetic>
            </motion.div>
            <button
              onClick={() => setOpen((p) => !p)}
              className="lg:hidden p-2 -mr-2 text-slate-900"
              aria-label="Menú"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-slate-200"
            >
              <ul className="space-y-1 pt-2">
                {areas.map((a, i) => (
                  <motion.li
                    key={a.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.04 * i }}
                  >
                    {a.children ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <Link
                            href={a.href}
                            onClick={() => setOpen(false)}
                            className="block py-3 text-base font-medium text-slate-700"
                          >
                            {a.name}
                          </Link>
                          <button
                            onClick={() =>
                              setOpenMobileArea((p) =>
                                p === a.name ? null : a.name,
                              )
                            }
                            aria-label={`Ver subpáginas de Derecho ${a.name}`}
                            aria-expanded={openMobileArea === a.name}
                            className="p-2 -mr-2 text-slate-500"
                          >
                            <ChevronDown
                              className={`w-5 h-5 transition-transform duration-300 ${
                                openMobileArea === a.name ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                        <AnimatePresence>
                          {openMobileArea === a.name && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden ml-1 pl-4 border-l border-slate-200"
                            >
                              {a.children.map((c) => (
                                <li key={c.href}>
                                  <Link
                                    href={c.href}
                                    onClick={() => setOpen(false)}
                                    className="block py-2 text-sm text-slate-600"
                                  >
                                    {c.name}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={a.href}
                        onClick={() => setOpen(false)}
                        className="block py-3 text-base font-medium text-slate-700"
                      >
                        {a.name}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
              <Link
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-4 mb-6 btn-primary w-full"
              >
                Agenda tu consulta
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
