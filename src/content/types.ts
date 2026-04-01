export type CtaTarget =
  | {
      kind: 'internal';
      label: string;
      to: `/${string}` | '#top' | `#${string}`;
    }
  | {
      href: string;
      kind: 'external';
      label: string;
      newTab?: boolean;
    };

export type NavigationItem = {
  href: '#top' | `#${string}`;
  label: string;
};

export type HeroHighlight = {
  description: string;
  title: string;
};

export type HeroImage = {
  alt: string;
  height: number;
  src: string;
  width: number;
};

export type StepItem = {
  ctaLabel: string;
  description: string;
  icon: 'account' | 'clipboard' | 'search';
  title: string;
};

export type UniversityItem = {
  icon: 'book' | 'graduation' | 'landmark' | 'shield';
  label: string;
  supportText: string;
};

export type LandingContent = {
  footer: {
    blurb: string;
    links: NavigationItem[];
    legalNote: string;
  };
  hero: {
    badge: string;
    description: string;
    highlights: HeroHighlight[];
    image: HeroImage;
    primaryCta: CtaTarget;
    secondaryCta: CtaTarget;
    titleAccent: string;
    titleEnd: string;
    titleStart: string;
  };
  meta: {
    description: string;
    imagePath: string;
    title: string;
  };
  navigation: {
    items: NavigationItem[];
    login: CtaTarget;
    register: CtaTarget;
  };
  steps: StepItem[];
  universities: UniversityItem[];
};

export type AuthMeta = {
  description: string;
  title: string;
};

export type LoginFieldCopy = {
  label: string;
  placeholder: string;
};

export type LoginContent = {
  email: LoginFieldCopy & {
    invalidMessage: string;
    requiredMessage: string;
  };
  forgotPasswordCta: CtaTarget;
  generalErrorMessage: string;
  meta: AuthMeta;
  password: LoginFieldCopy & {
    hidePasswordLabel: string;
    requiredMessage: string;
    showPasswordLabel: string;
  };
  registerCta: CtaTarget;
  registerPrompt: string;
  submitLabel: string;
  subtitle: string;
  title: string;
};

export type AuthPlaceholderContent = {
  description: string;
  eyebrow: string;
  meta: AuthMeta;
  primaryCta: CtaTarget;
  secondaryCta: CtaTarget;
  title: string;
};

export type AuthContent = {
  forgotPassword: AuthPlaceholderContent;
  login: LoginContent;
};

export type LoginFormValues = {
  email: string;
  password: string;
};

export type LoginFormErrors = Partial<Record<'email' | 'password', string>>;

export type LoginFormState = {
  errors: LoginFormErrors;
  generalError: string | null;
  values: LoginFormValues;
};
