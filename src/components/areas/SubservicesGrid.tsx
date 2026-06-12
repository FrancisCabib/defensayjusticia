'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef, useState } from 'react';
import { Reveal } from '@/components/ui/motion/Reveal';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import { InertiaGrid } from '@/components/ui/motion/InertiaGrid';
import type { AreaConfig, SubserviceItem } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

interface CardProps {
  item: SubserviceItem;
  index: number;
  hoveredIdx: number | null;
  setHoveredIdx: (idx: number | null) => void;
}

function SubserviceCard({ item, index, hoveredIdx, setHoveredIdx }: CardProps) {
  const Icon = item.icon;
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isOther = hoveredIdx !== null && hoveredIdx !== index;
  const isHovered = hoveredIdx === index;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 220, damping: 24, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 220, damping: 24, mass: 0.4 });

  const rotateX = useTransform(sy, [0, 1], [3, -3]);
  const rotateY = useTransform(sx, [0, 1], [-3, 3]);
  const glowX = useTransform(sx, [0, 1], ['0%', '100%']);
  const glowY = useTransform(sy, [0, 1], ['0%', '100%']);
  const glow = useTransform(
    [glowX, glowY] as never,
    ([gx, gy]: [string, string]) =>
      `radial-gradient(360px circle at ${gx} ${gy}, rgba(44,102,156,0.16), transparent 55%)`
  );

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setHoveredIdx(null);
  };

  return (
    <motion.article
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseEnter={() => setHoveredIdx(index)}
      onMouseLeave={onLeave}
      animate={{
        opacity: isOther ? 0.45 : 1,
        scale: isOther ? 0.97 : isHovered ? 1.012 : 1,
      }}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              transformPerspective: 1200,
            }
      }
      className="card p-6 flex flex-col relative overflow-hidden group/sub h-full"
    >
      <BorderDraw radius={16} delay={0.2} duration={1.2} opacity={0.3} />

      {/* Faded watermark of this subservice */}
      <Icon
        aria-hidden
        className="absolute -bottom-6 -right-6 w-28 h-28 text-slate-100 pointer-events-none -z-0"
        strokeWidth={1}
      />

      {/* Cursor glow */}
      <motion.span
        aria-hidden
        style={reduced ? undefined : { background: glow }}
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/sub:opacity-100 transition-opacity duration-500"
      />

      <div className="flex items-start gap-4 mb-4 relative z-10">
        <motion.div
          whileHover={
            reduced ? undefined : { rotate: 6, scale: 1.05 }
          }
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center flex-none"
        >
          <Icon className="w-5 h-5" />
        </motion.div>
        <h3 className="text-lg font-semibold text-slate-900 leading-snug pt-1.5">
          {item.title}
        </h3>
      </div>

      <p className="text-sm text-slate-600 leading-relaxed mb-6 relative z-10 flex-1">
        {item.oneliner}
      </p>

      <div className="pt-4 border-t border-slate-100 relative z-10">
        <Link
          href={item.href}
          className="text-sm font-semibold inline-flex items-center gap-1.5 text-slate-900 hover:text-accent-600 group/cta transition-colors"
        >
          Ver detalle del caso
          <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.article>
  );
}

export function SubservicesGrid({ area }: Props) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <Reveal from="up" className="max-w-3xl mb-12 md:mb-16">
          <div className="eyebrow is-blue mb-4">{area.subservices.eyebrow}</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
            {area.subservices.title}{' '}
            <span className="accent-italic text-accent-600 font-normal relative inline-block">
              {area.subservices.titleAccent}
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-20% 0px' }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
                style={{ originX: 0 }}
                className="absolute left-0 right-0 -bottom-1 h-[2px] bg-accent-500/60 rounded-full"
              />
            </span>{' '}
            {area.subservices.titleEnd}
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            {area.subservices.intro}
          </p>
        </Reveal>

        <InertiaGrid
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          liftMax={6}
          influence={280}
        >
          {area.subservices.items.map((item, i) => (
            <SubserviceCard
              key={item.slug}
              item={item}
              index={i}
              hoveredIdx={hoveredIdx}
              setHoveredIdx={setHoveredIdx}
            />
          ))}
        </InertiaGrid>
      </div>
    </section>
  );
}
