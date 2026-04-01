export { HowItWorksSection } from './HowItWorksSection.clean';

/*

import { ClipboardPlus, LogIn, Search } from 'lucide-react';

import type { LandingContent } from '@/content/types';

import { SectionHeading } from '../ui/SectionHeading';
import { SurfaceCard } from '../ui/SurfaceCard';

type HowItWorksSectionProps = {
  steps: LandingContent['steps'];
};

const iconMap = {
  account: LogIn,
  clipboard: ClipboardPlus,
  search: Search,
} as const;

export function HowItWorksSection({ steps }: HowItWorksSectionProps) {
  return (
    <section
      className="scroll-mt-20 bg-surface-low pb-20 pt-8 sm:scroll-mt-24 lg:scroll-mt-8 sm:py-24"
      id="how-it-works"
    >
      <div className="mx-auto max-w-layout px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          description="Sigue estos pasos para comenzar tu proceso en Docqee"
          titleClassName="whitespace-nowrap text-[clamp(1.2rem,7vw,2.25rem)] sm:text-4xl"
          title="¿Cómo funciona Docqee?"
          {...{ title: '¿Cómo funciona Docqee?' }}
        />
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon];

            return (
              <SurfaceCard key={step.title} className="flex h-full flex-col p-4 sm:p-6 lg:p-7" interactive>
                <div className="flex items-start gap-3 lg:hidden">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    0{index + 1}
                  </span>
                  <h3 className="pt-1 font-headline text-base font-extrabold leading-snug text-ink sm:text-lg">
                    {step.title}
                  </h3>
                </div>
                <div className="hidden items-center justify-between gap-4 lg:flex">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/6 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-headline text-3xl font-extrabold text-primary/18">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-8 hidden font-headline text-2xl font-extrabold leading-tight text-ink lg:block">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-6 text-ink-muted sm:mt-4 sm:text-base sm:leading-7 lg:mt-4">
                  {step.description}
                </p>
              </SurfaceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

*/
