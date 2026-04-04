import type { CredentialDeliveryStatus, UniversityStatus } from '@/content/types';
import { adminContent } from '@/content/adminContent';
import { classNames } from '@/lib/classNames';

type AdminStatusBadgeProps =
  | {
      entity: 'credential';
      status: CredentialDeliveryStatus;
    }
  | {
      entity: 'university';
      status: UniversityStatus;
    };

const badgeStyles = {
  credential: {
    generated: 'bg-sky-50 text-sky-700 ring-sky-200',
    sent: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  },
  university: {
    active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    inactive: 'bg-slate-100 text-slate-700 ring-slate-200',
    pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  },
} as const;

export function AdminStatusBadge(props: AdminStatusBadgeProps) {
  const label =
    props.entity === 'credential'
      ? adminContent.statusLabels.credential[props.status]
      : adminContent.statusLabels.university[props.status];

  const tone =
    props.entity === 'credential'
      ? badgeStyles.credential[props.status]
      : badgeStyles.university[props.status];

  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset',
        tone,
      )}
    >
      {label}
    </span>
  );
}
