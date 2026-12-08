import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/types';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      closeBtnRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;

  const item = items[currentIndex];
  const handlePrev = () => onChangeIndex((currentIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((currentIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.caption}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/95 p-4 backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (deltaX > 50) handlePrev();
        if (deltaX < -50) handleNext();
        setTouchStartX(null);
      }}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between text-ink-inverse">
          <span className="font-mono text-xs uppercase tracking-wider text-ink-inverse-muted">
            {currentIndex + 1} / {items.length} • {item.category}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-dark bg-surface-dark-elevated text-ink-inverse transition-colors hover:border-ink-inverse-muted"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-border-dark bg-surface-dark-elevated">
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            className="max-h-[70vh] w-auto object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-dark bg-surface-dark/80 text-ink-inverse transition-colors hover:bg-surface-dark"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-dark bg-surface-dark/80 text-ink-inverse transition-colors hover:bg-surface-dark"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="mt-3 w-full text-center">
          <p className="text-sm font-medium text-ink-inverse">{item.caption}</p>
          <p className="mt-0.5 font-mono text-xs text-ink-inverse-muted">{item.date}</p>
        </div>
      </div>
    </div>
  );
}
