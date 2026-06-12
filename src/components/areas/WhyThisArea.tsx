'use client';

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef } from 'react';
import { Reveal, RevealStagger, StaggerItem } from '@/components/ui/motion/Reveal';
import { SlotCounter } from '@/components/ui/motion/SlotCounter';
import { BorderDraw } from '@/components/ui/motion/BorderDraw';
import type { AreaConfig } from '@/lib/areas';

interface Props {
  area: AreaConfig;
}

export function WhyThisArea({ area }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const Identity = area.identityIcon;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const blob1Y = useTransform(scrollYProgress, [0, 1], [-60, 90]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [80, -70]);

  return (
    <section
      ref={ref}
      className="section-padding bg-slate-900 text-white relative overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blob1Y }}
        className="absolute -top-32 -right-32 w-[40rem] h-[40rem] bg-gold-500/10 rounded-full blur-3xl will-change-transform"
      />
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: blob2Y }}
        className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gold-500/5 rounded-full blur-3xl will-change-transform"
      />

      {/* Subtle grid pattern */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Identity watermark icon for the area */}
      <Identity
        aria-hidden
        strokeWidth={0.5}
        className="absolute -bottom-16 -left-16 w-[28rem] h-[28rem] text-gold-300/[0.05] pointer-events-none"
      />

      <div className="container-main relative z-10">
        <div className="max-w-3xl mb-16">
          <Reveal from="up">
            <div className="eyebrow !text-gold-300 mb-5">{area.why.eyebrow}</div>
          </Reveal>
          <Reveal from="up" delay={0.08}>
            <h2 className="text-white text-3xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              {area.why.title}{' '}
              <span className="accent-italic text-gold-300 font-normal relative inline-block">
                {area.why.titleAccent}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-20% 0px' }}
                  transition={{ duration: 0.8, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
                  style={{ originX: 0 }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gold-300/60 rounded-full"
                />
              </span>{' '}
              {area.why.titleEnd}
            </h2>
          </Reveal>
          <Reveal from="up" delay={0.18}>
            <p className="mt-6 text-slate-300 leading-relaxed text-base md:text-lg max-w-2xl">
              {area.why.intro}
            </p>
          </Reveal>
        </div>

        {/* Reasons grid */}
        <RevealStagger
          stagger={0.12}
          className="grid md:grid-cols-3 gap-5 mb-16 lg:mb-20"
        >
          {area.why.reasons.map((reason, i) => {
            const ReasonIcon = reason.icon;
            return (
              <StaggerItem
                as="article"
                key={reason.title}
                from="up"
                distance={24}
              >
                <motion.div
                  whileHover={reduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="relative bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl p-6 lg:p-7 h-full backdrop-blur-sm overflow-hidden group/why"
                >
                  <BorderDraw
                    radius={16}
                    color="rgba(227,199,133,0.45)"
                    delay={0.3 + i * 0.1}
                    duration={1.4}
                    opacity={0.6}
                  />

                  {/* Diagonal sheen on hover */}
                  {!reduced && (
                    <motion.span
                      aria-hidden
                      className="absolute -inset-px rounded-2xl pointer-events-none overflow-hidden opacity-0 group-hover/why:opacity-100 transition-opacity duration-500"
                    >
                      <motion.span
                        className="absolute top-0 -left-1/2 w-1/2 h-full"
                        style={{
                          background:
                            'linear-gradient(120deg, rgba(201,161,74,0) 0%, rgba(201,161,74,0.18) 50%, rgba(201,161,74,0) 100%)',
                        }}
                        animate={{ x: ['0%', '300%'] }}
                        transition={{
                          duration: 2.4,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />
                    </motion.span>
                  )}

                  <motion.div
                    whileHover={
                      reduced ? undefined : { rotate: 6, scale: 1.06 }
                    }
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="w-12 h-12 rounded-xl bg-gold-300/15 text-gold-300 flex items-center justify-center mb-5 relative z-10"
                  >
                    <ReasonIcon className="w-5 h-5" />
                  </motion.div>

                  <h3 className="text-lg font-semibold text-white mb-3 leading-snug relative z-10">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed relative z-10">
                    {reason.body}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </RevealStagger>

        {/* Metrics */}
        <RevealStagger
          stagger={0.1}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-10 border-t border-white/10"
        >
          {area.why.metrics.map((m) => (
            <StaggerItem key={m.label} className="group/metric">
              <div className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-none mb-3 tracking-tight tabular-nums">
                <SlotCounter value={m.num} duration={1.5} />
              </div>
              <div className="text-sm md:text-base text-slate-400 relative inline-block">
                {m.label}
                <span
                  aria-hidden
                  className="absolute left-0 -bottom-1 h-[1.5px] w-full bg-gold-400/0 group-hover/metric:bg-gold-400/80 scale-x-0 group-hover/metric:scale-x-100 origin-left transition-all duration-500"
                />
              </div>
            </StaggerItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
