import type { HighlightStat } from '@/types';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';

interface StatCounterProps {
  stat: HighlightStat;
}

export function StatCounter({ stat }: StatCounterProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.3, once: true });
  const value = useCountUp({ target: stat.value, start: isInView });

  return (
    <div
      ref={ref}
      className="rounded-xl border border-border-subtle bg-surface-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="font-display text-3xl font-bold tracking-tight text-brand-primary sm:text-4xl">
        {value}
        {stat.suffix && <span className="text-brand-accent">{stat.suffix}</span>}
      </div>
      <div className="mt-2 font-display text-base font-semibold text-ink-primary">
        {stat.label}
      </div>
      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{stat.description}</p>
    </div>
  );
}
