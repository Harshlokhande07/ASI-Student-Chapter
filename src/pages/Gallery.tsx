import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { galleryData } from '@/data/gallery';
import { siteConfig } from '@/data/site';
import type { GalleryCategory } from '@/types';
import { SectionHeading } from '@/components/SectionHeading';
import { GalleryGrid } from '@/components/GalleryGrid';
import { Lightbox } from '@/components/Lightbox';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const galleryCategories: GalleryCategory[] = [
  'All',
  'Events',
  'Workshops',
  'Seminars',
  'Technical Activities',
  'Competitions',
  'Celebrations',
];

export function Gallery() {
  useDocumentTitle(
    `Gallery | ${siteConfig.shortName}`,
    'Visual archive of workshops, seminars, technical activities, and chapter milestones.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category') as GalleryCategory | null;
  const initialCategory: GalleryCategory =
    initialParam && galleryCategories.includes(initialParam) ? initialParam : 'All';

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryData;
    return galleryData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="VISUAL ARCHIVE"
          title="Chapter Gallery"
          description="Explore moments from our technical workshops, seminars, competitions, and chapter gatherings. Placeholder tiles are marked until official chapter photos are added."
        />

        {/* Category Filter Bar */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter gallery by category"
        >
          {galleryCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-brand-primary bg-brand-primary text-white'
                    : 'border-border-subtle bg-surface-card text-ink-secondary hover:border-ink-muted hover:text-ink-primary'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <GalleryGrid items={filteredItems} onSelect={setLightboxIndex} />
        </div>

        <Lightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </div>
  );
}
