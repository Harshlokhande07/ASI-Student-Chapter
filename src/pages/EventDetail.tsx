import { ArrowLeft, Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { eventsData } from '@/data/events';
import { siteConfig } from '@/data/site';
import { CategoryBadge, StatusBadge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function EventDetail() {
  const { slug } = useParams<{ slug: string }>();
  const event = eventsData.find((e) => e.slug === slug);

  useDocumentTitle(
    event ? `${event.title} | ${siteConfig.shortName}` : `Event Not Found | ${siteConfig.shortName}`,
    event?.shortDescription
  );

  if (!event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent">404 // EVENT</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink-primary">Event Not Found</h1>
        <p className="mt-3 text-base text-ink-secondary">
          The requested event could not be found in the chapter schedule.
        </p>
        <div className="mt-8">
          <Button to="/events" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Events
          </Button>
        </div>
      </div>
    );
  }

  const isRegistrationOpen = event.status === 'open' && Boolean(event.registrationUrl);

  return (
    <article className="py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/events"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-brand-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Events
        </Link>

        {/* Header & Banner */}
        <header className="mt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge status={event.status} />
            <CategoryBadge label={event.category} />
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            {event.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {event.shortDescription}
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border-subtle bg-surface-dark shadow-sm">
            <img
              src={event.bannerImage}
              alt={event.bannerAlt}
              width={800}
              height={450}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </header>

        {/* Key Metadata Grid */}
        <div className="mt-8 grid gap-4 rounded-xl border border-border-subtle bg-surface-card p-6 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">Date</p>
              <p className="mt-0.5 text-sm font-semibold text-ink-primary">{event.date}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">Time</p>
              <p className="mt-0.5 text-sm font-semibold text-ink-primary">{event.time}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">Venue</p>
              <p className="mt-0.5 text-sm font-semibold text-ink-primary">{event.venue}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Main Content */}
          <div className="space-y-10 lg:col-span-8">
            <section>
              <h2 className="font-display text-2xl font-bold text-ink-primary">Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">{event.overview}</p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink-primary">
                Learning Objectives
              </h2>
              <ul className="mt-4 space-y-3">
                {event.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-ink-secondary sm:text-base">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Vertical Stage Timeline / Agenda */}
            {event.agenda.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold text-ink-primary">
                  Agenda &amp; Schedule
                </h2>
                <ol className="relative mt-6 space-y-6 border-l-2 border-border-subtle pl-6">
                  {event.agenda.map((item, idx) => (
                    <li key={idx} className="relative">
                      <span
                        className="absolute -left-[31px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-brand-primary bg-surface-light"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-primary">
                        {item.time}
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-ink-primary">
                        {item.title}
                      </h3>
                      {item.speaker && (
                        <p className="mt-0.5 text-xs font-medium text-ink-muted">
                          Speaker: {item.speaker}
                        </p>
                      )}
                      {item.description && (
                        <p className="mt-1 text-sm text-ink-secondary">{item.description}</p>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Related Photos */}
            {event.relatedPhotos && event.relatedPhotos.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold text-ink-primary">
                  Event Photos
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {event.relatedPhotos.map((photo, idx) => (
                    <figure
                      key={idx}
                      className="overflow-hidden rounded-xl border border-border-subtle bg-surface-card"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={600}
                        height={400}
                        loading="lazy"
                        className="aspect-[3/2] w-full object-cover"
                      />
                      <figcaption className="p-3 text-xs text-ink-secondary">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-border-subtle bg-surface-card p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-ink-primary">
                Registration Information
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {event.registrationInstructions}
              </p>

              <div className="mt-6">
                {event.isPast ? (
                  <Button
                    to={
                      event.galleryCategory
                        ? `/gallery?category=${encodeURIComponent(event.galleryCategory)}`
                        : '/gallery'
                    }
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    View Event Gallery
                  </Button>
                ) : isRegistrationOpen ? (
                  <Button
                    href={event.registrationUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    Register Now
                  </Button>
                ) : (
                  <Button variant="primary" size="md" disabled className="w-full">
                    {event.status === 'closed'
                      ? 'Registration Closed'
                      : 'Registration Link Pending'}
                  </Button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
