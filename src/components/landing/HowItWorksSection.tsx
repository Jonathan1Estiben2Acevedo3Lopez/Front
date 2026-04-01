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
    <section className="bg-surface-low py-20 sm:py-24" id="how-it-works">
      <div className="mx-auto max-w-layout px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          description="Un recorrido claro para iniciar la vinculación, encontrar acompañamiento académico y avanzar con tranquilidad."
          title="¿Cómo funciona Docqee?"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = iconMap[step.icon];

            return (
              <SurfaceCard key={step.title} className="flex h-full flex-col" interactive>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/6 text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-headline text-3xl font-extrabold text-primary/18">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-8 font-headline text-2xl font-extrabold leading-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-ink-muted">{step.description}</p>
              </SurfaceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
