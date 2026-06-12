'use client';

import * as React from 'react';
import type { SVGProps } from 'react';
import { LiquidMetal } from '@paper-design/shaders-react';
import { cn } from '@/lib/utils';

const MemoizedLiquidMetal = React.memo(LiquidMetal);

type LiquidMetalProps = React.ComponentProps<typeof LiquidMetal>;

export interface HeroLiquidMetalTechItem {
  name: string;
  version?: string;
  icon?: React.ComponentType<SVGProps<SVGSVGElement>>;
}

export interface HeroLiquidMetalCTAProps {
  label: React.ReactNode;
  href: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  buttonClassName?: string;
}

export type HeroLiquidMetalShaderOverrides = Partial<
  Pick<
    LiquidMetalProps,
    | 'width'
    | 'height'
    | 'image'
    | 'colorBack'
    | 'colorTint'
    | 'shape'
    | 'repetition'
    | 'softness'
    | 'shiftRed'
    | 'shiftBlue'
    | 'distortion'
    | 'contour'
    | 'angle'
    | 'speed'
    | 'frame'
    | 'scale'
    | 'rotation'
    | 'offsetX'
    | 'offsetY'
    | 'fit'
    | 'originX'
    | 'originY'
    | 'minPixelRatio'
    | 'maxPixelCount'
  >
>;

export interface HeroLiquidMetalProps
  extends Omit<React.ComponentPropsWithoutRef<'section'>, 'title'>,
    HeroLiquidMetalShaderOverrides {
  srTitle?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  showCta?: boolean;
  ctaProps?: Partial<HeroLiquidMetalCTAProps>;
  showBadges?: boolean;
  techStack?: HeroLiquidMetalTechItem[];
  desktopShaderProps?: Partial<LiquidMetalProps>;
  mobileShaderProps?: Partial<LiquidMetalProps>;
}

const defaultDesktopShaderProps: Partial<LiquidMetalProps> = {
  width: 1280,
  height: 720,
  image: '/cult-icon.svg',
  colorBack: '#ffffff00',
  colorTint: '#f3af3d',
  shape: undefined,
  repetition: 6,
  softness: 0.8,
  shiftRed: 1,
  shiftBlue: -1,
  distortion: 0.4,
  contour: 0.4,
  angle: 0,
  speed: 1,
  scale: 0.6,
  fit: 'contain',
};

const defaultMobileShaderProps: Partial<LiquidMetalProps> = {
  image: '/cult-icon.svg',
  colorBack: '#ffffff00',
  colorTint: '#f3af3d',
  shape: undefined,
  repetition: 6,
  softness: 0.8,
  shiftRed: 1,
  shiftBlue: -1,
  distortion: 0.4,
  contour: 0.4,
  angle: 0,
  speed: 1,
  scale: 0.68,
  fit: 'contain',
  style: { height: '100%', width: '100%' },
};

const defaultCtaProps: HeroLiquidMetalCTAProps = {
  label: 'Hablar con un abogado',
  href: '#contact',
};

export function HeroLiquidMetal({
  className,
  srTitle = 'A Justicia',
  title = 'Abogados en Copiapó',
  subtitle = 'que resuelven tu problema legal',
  description = 'Más de 1000 casos resueltos. Derecho laboral, penal, tributario, civil y familiar.',
  showCta = true,
  ctaProps,
  showBadges = false,
  techStack = [],
  desktopShaderProps,
  mobileShaderProps,
  colorTint = defaultDesktopShaderProps.colorTint,
  ...props
}: HeroLiquidMetalProps) {
  const mergedCtaProps = React.useMemo(
    () => ({
      ...defaultCtaProps,
      ...ctaProps,
    }),
    [ctaProps]
  );

  const mergedDesktopShaderProps = React.useMemo(
    () => ({
      ...defaultDesktopShaderProps,
      colorTint,
      ...desktopShaderProps,
    }),
    [colorTint, desktopShaderProps]
  );

  const mergedMobileShaderProps = React.useMemo(
    () => ({
      ...defaultMobileShaderProps,
      colorTint,
      ...mobileShaderProps,
      style: {
        ...(defaultMobileShaderProps.style as React.CSSProperties),
        ...(mobileShaderProps?.style as React.CSSProperties | undefined),
      },
    }),
    [colorTint, mobileShaderProps]
  );

  return (
    <section
      className={cn('relative h-full w-full overflow-hidden bg-white py-20', className)}
      data-slot="hero-liquid-metal-root"
      {...props}
    >
      <h1 className="sr-only">{srTitle}</h1>

      <div className="container-main relative z-10 grid gap-6 pb-16 sm:gap-8 sm:pb-20 lg:grid-cols-[1fr_minmax(300px,500px)] lg:items-center lg:gap-12 lg:pb-24 xl:grid-cols-[1fr_1fr]">
        {/* Content */}
        <div className="flex flex-col justify-center gap-4 text-balance sm:gap-5 sm:px-4 md:px-8 lg:gap-6 lg:pr-0 lg:pl-4 xl:pl-8 2xl:pl-0">
          {/* Heading */}
          <div className="pt-4 text-center sm:pt-6 lg:pt-0 lg:text-left">
            <div className="relative">
              <h2 className="relative mb-0 text-balance font-display font-bold text-3xl tracking-tight sm:text-4xl md:text-5xl lg:tracking-tight xl:text-6xl 2xl:text-7xl text-navy-900">
                {title}
                <br />
                <span className="text-amber-500">{subtitle}</span>
              </h2>
            </div>
          </div>

          {/* Description */}
          <div className="mx-auto max-w-xl pb-2 text-center sm:pb-4 lg:mx-0 lg:max-w-none lg:pb-0 lg:text-left">
            <p className="mt-0 mb-0 font-sans text-charcoal/70 text-sm sm:text-base md:text-charcoal/80 lg:text-lg xl:text-xl">
              {description}
            </p>
          </div>

          {/* CTA */}
          {showCta && (
            <div className="flex justify-center lg:justify-start">
              <a
                href={mergedCtaProps.href}
                onClick={mergedCtaProps.onClick}
                rel={mergedCtaProps.rel}
                target={mergedCtaProps.target}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
              >
                {mergedCtaProps.label}
                <span>→</span>
              </a>
            </div>
          )}
        </div>

        {/* Visual - Desktop */}
        <div className="relative hidden h-[350px] lg:block lg:h-[400px] xl:h-[500px]">
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full">
            <MemoizedLiquidMetal
              {...mergedDesktopShaderProps}
              image={
                mergedDesktopShaderProps.image ?? (defaultDesktopShaderProps.image as string)
              }
            />
          </div>
        </div>
      </div>

      {/* Visual - Mobile */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-24 -z-10 h-[360px] overflow-hidden lg:hidden">
        <div className="absolute inset-x-0 top-0 z-10 h-56 bg-gradient-to-b from-white via-white/95 to-transparent" />
        <MemoizedLiquidMetal
          {...mergedMobileShaderProps}
          image={
            mergedMobileShaderProps.image ?? (defaultMobileShaderProps.image as string)
          }
        />
      </div>
    </section>
  );
}

export default HeroLiquidMetal;
