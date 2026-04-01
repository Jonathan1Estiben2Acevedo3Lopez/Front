import { ButtonLink } from '@/components/ui/ButtonLink';
import { Seo } from '@/components/ui/Seo';
import { authContent } from '@/content/authContent';

import { AuthCard } from '@/components/auth/AuthCard';
import { AuthShell } from '@/components/auth/AuthShell';

export function ForgotPasswordPage() {
  const content = authContent.forgotPassword;

  return (
    <AuthShell>
      <Seo
        description={content.meta.description}
        noIndex
        title={content.meta.title}
      />
      <AuthCard className="max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
          {content.eyebrow}
        </p>
        <h1 className="mt-4 font-headline text-4xl font-extrabold tracking-tight text-ink">
          {content.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-ink-muted">{content.description}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink cta={content.secondaryCta} variant="secondary" />
          <ButtonLink cta={content.primaryCta} variant="primary" />
        </div>
      </AuthCard>
    </AuthShell>
  );
}
