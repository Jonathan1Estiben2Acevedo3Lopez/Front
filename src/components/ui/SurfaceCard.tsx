import type { PropsWithChildren } from 'react';

import { classNames } from '@/lib/classNames';

type SurfaceCardProps = PropsWithChildren<{
  className?: string;
  interactive?: boolean;
}>;

export function SurfaceCard({
  children,
  className,
  interactive = false,
}: SurfaceCardProps) {
  return (
    <div
      className={classNames(
        'rounded-[1.75rem] bg-surface-card p-7 shadow-ambient',
        interactive && 'transition-transform duration-300 hover:-translate-y-1 hover:shadow-float',
        className,
      )}
    >
      {children}
    </div>
  );
}
