import { Calendar, Clock, MapPin, ArrowRight, Images } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ChapterEvent } from '@/types';
import { StatusBadge, CategoryBadge } from './Badge';
import { Button } from './Button';

interface EventCardProps {
  event: ChapterEvent;
}

export function EventCard({ event }: EventCardProps) {
  const isRegistrationOpen = event.status === 'open' && Boolean(event.registrationUrl);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/events/${event.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-surface-dark">
        <img
          src={event.bannerImage}
          alt={event.bannerAlt}
          width={800}
          height={450}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <StatusBadge status={event.status} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <CategoryBadge label={event.category} />
          <span className="font-mono text-xs text-ink-muted">{event.date}</span>
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-ink-primary sm:text-xl">
          <Link to={`/events/${event.slug}`} className="hover:text-brand-primary transition-colors">
            {event.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
          {event.shortDescription}
        </p>

        <dl className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-xs text-ink-muted">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>{event.venue}</span>
          </div>
        </dl>

        {event.isPast && event.highlights && event.highlights.length > 0 && (
          <ul className="mt-3 space-y-1 rounded-lg bg-surface-muted p-3 text-xs text-ink-secondary">
            {event.highlights.slice(0, 2).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
          <Button to={`/events/${event.slug}`} variant="secondary" size="sm" className="flex-1">
            View Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          {event.isPast ? (
            <Button
              to={
                event.galleryCategory
                  ? `/gallery?category=${encodeURIComponent(event.galleryCategory)}`
                  : '/gallery'
              }
              variant="primary"
              size="sm"
              className="flex-1"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              View Gallery
            </Button>
          ) : isRegistrationOpen ? (
            <Button
              href={event.registrationUrl!}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              className="flex-1"
            >
              Register Now
            </Button>
          ) : (
            <Button variant="primary" size="sm" disabled className="flex-1">
              {event.status === 'closed' ? 'Registration Closed' : 'Link Pending'}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
