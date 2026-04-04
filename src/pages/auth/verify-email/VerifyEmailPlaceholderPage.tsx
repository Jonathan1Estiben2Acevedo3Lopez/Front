import { useLocation } from 'react-router-dom';

import { AuthCard } from '@/components/auth/AuthCard';
import { AuthShell } from '@/components/auth/AuthShell';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Seo } from '@/components/ui/Seo';
import { authContent } from '@/content/authContent';

type VerifyEmailLocationState = {
  email?: string;
};

export function VerifyEmailPlaceholderPage() {
  const content = authContent.verifyEmail;
  const location = useLocation();
  const state = location.state as VerifyEmailLocationState | null;
  const email = typeof state?.email === 'string' && state.email.length > 0
    ? state.email
    : content.emailFallback;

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
        <p className="mt-5 rounded-2xl bg-surface-high px-4 py-4 text-sm font-semibold text-ink sm:text-base">
          {content.emailPrefix}{' '}
          <span className="text-primary-strong">{email}</span>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink cta={content.secondaryCta} variant="secondary" />
          <ButtonLink cta={content.primaryCta} variant="primary" />
        </div>
      </AuthCard>
    </AuthShell>
  );
}
