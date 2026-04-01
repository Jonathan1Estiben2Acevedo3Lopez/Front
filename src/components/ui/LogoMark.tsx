import logoPlatform from '@/assets/images/Logo_plataforma.webp';
import { classNames } from '@/lib/classNames';

type LogoMarkProps = {
  className?: string;
  compact?: boolean;
};

export function LogoMark({ className, compact = false }: LogoMarkProps) {
  return (
    <div className={classNames('flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-ambient ring-1 ring-slate-200/70"
      >
        <img
          src={logoPlatform}
          alt=""
          className="h-full w-full object-cover"
          decoding="async"
          loading="eager"
        />
      </span>
      {!compact ? (
        <span className="font-headline text-lg font-extrabold tracking-tight text-ink">
          Docqee
        </span>
      ) : null}
    </div>
  );
}
