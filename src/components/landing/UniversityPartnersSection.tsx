import {
  BookOpenCheck,
  GraduationCap,
  Landmark,
  ShieldCheck,
} from 'lucide-react';

import type { LandingContent } from '@/content/types';

import { SectionHeading } from '../ui/SectionHeading';
import { SurfaceCard } from '../ui/SurfaceCard';

type UniversityPartnersSectionProps = {
  universities: LandingContent['universities'];
};

const iconMap = {
  book: BookOpenCheck,
  graduation: GraduationCap,
  landmark: Landmark,
  shield: ShieldCheck,
} as const;

export function UniversityPartnersSection({
  universities,
}: UniversityPartnersSectionProps) {
  return (
    <section
      className="py-20 [scroll-margin-top:1.25rem] sm:[scroll-margin-top:0] sm:pt-24 sm:pb-16 lg:pb-12"
      id="universities"
    >
      <div className="mx-auto max-w-layout px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          description="Docqee cuenta con alianzas con diversas universidades, permitiéndote acceder a servicios odontológicos brindados por estudiantes en formación y profesionales calificados."
          title="Universidades aliadas"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {universities.map((university) => {
            const Icon = iconMap[university.icon];

            return (
              <SurfaceCard
                key={university.label}
                className="h-full bg-surface-low px-6 py-7 shadow-none"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-card text-primary shadow-ambient">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-headline text-xl font-extrabold text-ink">
                  {university.label}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">
                  {university.supportText}
                </p>
              </SurfaceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
