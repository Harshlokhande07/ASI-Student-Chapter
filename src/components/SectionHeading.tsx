interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  inverse?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  inverse = false,
  className = '',
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  const titleColor = inverse ? 'text-ink-inverse' : 'text-ink-primary';
  const descColor = inverse ? 'text-ink-inverse-muted' : 'text-ink-secondary';

  return (
    <div className={`${alignClasses} ${className}`}>
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
        {eyebrow}
      </p>
      <h2 className={`font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-base leading-relaxed sm:text-lg ${descColor}`}>{description}</p>
      )}
    </div>
  );
}
