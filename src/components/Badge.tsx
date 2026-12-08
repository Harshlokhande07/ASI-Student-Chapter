import type { EventStatus } from '@/types';

interface StatusBadgeProps {
  status: EventStatus;
  className?: string;
}

const statusConfig: Record<EventStatus, { label: string; classes: string; dot: string }> = {
  open: {
    label: 'Open',
    classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  upcoming: {
    label: 'Upcoming',
    classes: 'bg-blue-50 text-blue-800 border-blue-200',
    dot: 'bg-brand-primary',
  },
  closed: {
    label: 'Closed',
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-brand-accent',
  },
  completed: {
    label: 'Completed',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-500',
  },
};

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const cfg = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium uppercase tracking-wider ${cfg.classes} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}

interface CategoryBadgeProps {
  label: string;
  className?: string;
}

export function CategoryBadge({ label, className = '' }: CategoryBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-secondary ${className}`}
    >
      {label}
    </span>
  );
}
