import { useEffect, useMemo, useState } from 'react';
import { Search, CalendarX2 } from 'lucide-react';
import { eventsData } from '@/data/events';
import { siteConfig } from '@/data/site';
import type { EventCategory } from '@/types';
import { EventCard } from '@/components/EventCard';
import { SectionHeading } from '@/components/SectionHeading';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const categories: ('All' | EventCategory)[] = [
  'All',
  'Workshop',
  'Seminar',
  'Technical Activity',
  'Competition',
  'Industry Visit',
];

export function Events() {
  useDocumentTitle(
    `Events | ${siteConfig.shortName}`,
    'Explore upcoming workshops, seminars, and past technical events hosted by the ASI Student Chapter.'
  );

  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 180);
    return () => window.clearTimeout(timer);
  }, [tab, selectedCategory]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return eventsData.filter((event) => {
      const matchesTab = tab === 'past' ? event.isPast : !event.isPast;
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;
      const matchesSearch =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.shortDescription.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q);
      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [tab, selectedCategory, searchQuery]);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CHAPTER CALENDAR"
          title="Events, Workshops & Seminars"
          description="Browse upcoming technical sessions open for student participation, or review highlights from past chapter programs."
        />

        {/* Controls Bar */}
        <div className="mt-10 flex flex-col gap-5 rounded-xl border border-border-subtle bg-surface-card p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Event timeframe"
              className="inline-flex rounded-lg border border-border-subtle bg-surface-muted p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'upcoming'}
                onClick={() => setTab('upcoming')}
                className={`min-h-[40px] rounded-md px-4 text-sm font-medium transition-colors ${
                  tab === 'upcoming'
                    ? 'bg-surface-card text-ink-primary shadow-sm'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                Upcoming
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'past'}
                onClick={() => setTab('past')}
                className={`min-h-[40px] rounded-md px-4 text-sm font-medium transition-colors ${
                  tab === 'past'
                    ? 'bg-surface-card text-ink-primary shadow-sm'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                Past Events
              </button>
            </div>

            {/* Search */}
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <label htmlFor="event-search" className="sr-only">
                Search events
              </label>
              <input
                id="event-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or venue..."
                className="min-h-[44px] w-full rounded-lg border border-border-subtle bg-surface-light pl-9 pr-3 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-brand-primary bg-brand-primary text-white'
                      : 'border-border-subtle bg-surface-light text-ink-secondary hover:border-ink-muted hover:text-ink-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Grid / Skeleton / Empty State */}
        <div className="mt-8">
          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading events">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="animate-pulse overflow-hidden rounded-xl border border-border-subtle bg-surface-card"
                >
                  <div className="aspect-[16/9] bg-surface-muted" />
                  <div className="space-y-3 p-6">
                    <div className="h-4 w-24 rounded bg-surface-muted" />
                    <div className="h-6 w-3/4 rounded bg-surface-muted" />
                    <div className="h-4 w-full rounded bg-surface-muted" />
                    <div className="h-4 w-2/3 rounded bg-surface-muted" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border-subtle bg-surface-card p-12 text-center">
              <CalendarX2 className="h-10 w-10 text-ink-muted" aria-hidden="true" />
              <h2 className="mt-4 font-display text-lg font-bold text-ink-primary">
                No events match
              </h2>
              <p className="mt-1 max-w-md text-sm text-ink-secondary">
                Try clearing your search query or switching to a different category or timeframe tab.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-lg border border-border-subtle bg-surface-light px-4 py-2 text-sm font-medium text-ink-primary hover:bg-surface-muted"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
