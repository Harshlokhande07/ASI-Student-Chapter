import type { PartnerLogo } from '@/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MarqueeProps {
  items: PartnerLogo[];
}

export function Marquee({ items }: MarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (items.length === 0) return null;

  const renderItem = (partner: PartnerLogo, idx: number) => {
    const content = (
      <div className="flex h-16 min-w-[160px] items-center justify-center rounded-lg border border-border-subtle bg-surface-card px-6 py-3 shadow-sm">
        <img
          src={partner.logoSrc}
          alt={partner.name}
          width={120}
          height={40}
          loading="lazy"
          className="max-h-9 w-auto object-contain grayscale transition hover:grayscale-0"
        />
      </div>
    );

    if (partner.url) {
      return (
        <a
          key={`${partner.name}-${idx}`}
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0"
          aria-label={partner.name}
        >
          {content}
        </a>
      );
    }

    return (
      <div key={`${partner.name}-${idx}`} className="shrink-0">
        {content}
      </div>
    );
  };

  if (prefersReducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4">
        {items.map((partner, idx) => renderItem(partner, idx))}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden py-2">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface-light to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface-light to-transparent" />
      <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
        {items.map((partner, idx) => renderItem(partner, idx))}
        {items.map((partner, idx) => renderItem(partner, idx + items.length))}
      </div>
    </div>
  );
}
