import type { GalleryItem } from '@/types';
import { Expand } from 'lucide-react';

interface GalleryGridProps {
  items: GalleryItem[];
  onSelect: (index: number) => void;
}

export function GalleryGrid({ items, onSelect }: GalleryGridProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border-subtle bg-surface-card p-12 text-center">
        <p className="font-display text-lg font-semibold text-ink-primary">
          No gallery items in this category
        </p>
        <p className="mt-1 text-sm text-ink-muted">
          Select another category filter to view available chapter photos.
        </p>
      </div>
    );
  }

  return (
    <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
      {items.map((item, idx) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(idx)}
          className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-border-subtle bg-surface-dark text-left shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
          aria-label={`Open image: ${item.caption}`}
        >
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-surface-dark/90 via-surface-dark/20 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-surface-dark/80 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-inverse">
                {item.category}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-dark/80 text-ink-inverse">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-ink-inverse">{item.caption}</p>
              <p className="mt-0.5 font-mono text-xs text-ink-inverse-muted">{item.date}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
