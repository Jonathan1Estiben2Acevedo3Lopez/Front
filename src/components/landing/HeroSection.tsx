import { ArrowRight, ShieldCheck } from 'lucide-react';

import type { LandingContent } from '@/content/types';

import { ButtonLink } from '../ui/ButtonLink';
import { SurfaceCard } from '../ui/SurfaceCard';

type HeroSectionProps = {
  hero: LandingContent['hero'];
};

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pb-20 pt-3 sm:pb-24 sm:pt-5 lg:pb-28 lg:pt-6">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_top_left,_rgba(108,211,247,0.16),_transparent_42%),radial-gradient(circle_at_88%_14%,_rgba(0,100,124,0.08),_transparent_34%)]"
      />
      <div className="mx-auto grid max-w-layout gap-16 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 xl:items-center">
        <div className="space-y-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-bold uppercase tracking-[0.38em] text-primary">
                Docqee
              </p>
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/80 px-4 py-2 text-sm font-semibold text-secondary-ink shadow-ambient">
                <ShieldCheck className="h-4 w-4" />
                <span>{hero.badge}</span>
              </div>
            </div>
            <h1 className="max-w-3xl font-headline text-4xl font-extrabold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {hero.titleStart}{' '}
              <span className="text-primary">{hero.titleAccent}</span> {hero.titleEnd}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-ink-muted sm:text-lg">
              {hero.description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink cta={hero.primaryCta} variant="primary">
              <span className="inline-flex items-center gap-2">
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </span>
            </ButtonLink>
            <ButtonLink cta={hero.secondaryCta} variant="secondary" />
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[28rem] sm:max-w-[31rem] lg:ml-auto lg:mr-0 lg:max-w-[33rem] xl:max-w-[35rem]">
          <div
            aria-hidden="true"
            className="absolute -right-6 top-8 hidden h-44 w-44 rounded-full bg-glow/45 blur-3xl sm:block"
          />
          <div className="relative py-3 sm:py-4">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-[2.5%] right-[2.5%] rounded-[2.2rem] bg-surface-card shadow-float"
            />
            <div className="relative z-10 mx-auto w-[88%] rounded-[1.85rem] bg-surface-low p-3 sm:w-[86%] sm:p-5">
              <img
                alt={hero.image.alt}
                className="aspect-[9/10] w-full rounded-[1.45rem] object-cover"
                decoding="async"
                height={hero.image.height}
                loading="eager"
                sizes="(min-width: 1024px) 42rem, 100vw"
                src={hero.image.src}
                width={hero.image.width}
              />
            </div>
            {hero.highlights.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {hero.highlights.map((item) => (
                  <SurfaceCard
                    key={item.title}
                    className="h-full bg-surface px-5 py-5 shadow-none"
                  >
                    <p className="font-headline text-base font-extrabold text-ink">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">
                      {item.description}
                    </p>
                  </SurfaceCard>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
