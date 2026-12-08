import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Layers, Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { eventsData } from '@/data/events';
import { galleryData } from '@/data/gallery';
import { membershipConfig } from '@/data/membership';
import { Hero } from '@/components/Hero';
import { SectionHeading } from '@/components/SectionHeading';
import { StatCounter } from '@/components/StatCounter';
import { EventCard } from '@/components/EventCard';
import { Button } from '@/components/Button';
import { Marquee } from '@/components/Marquee';
import { Lightbox } from '@/components/Lightbox';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function Home() {
  useDocumentTitle(
    `${siteConfig.shortName} | ${siteConfig.institutionName}`,
    siteConfig.heroDescription
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const upcomingEvents = eventsData.filter((e) => !e.isPast).slice(0, 3);
  const previewGallery = galleryData.slice(0, 7);

  return (
    <>
      <Hero />

      {/* Quick Facts Strip */}
      <section aria-label="Chapter quick facts" className="border-b border-border-subtle bg-surface-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-border-subtle sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {siteConfig.quickFacts.map((fact) => (
            <div key={fact.label} className="px-4 py-5 sm:px-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                {fact.label}
              </p>
              <p className="mt-1 font-display text-sm font-bold text-ink-primary sm:text-base">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="01 // OVERVIEW"
                title="Bridging Classroom Theory and Engineering Practice"
                description={siteConfig.about.whatIsAsi}
              />
              <div className="mt-6">
                <Button to="/about" variant="secondary" size="md">
                  About the Chapter
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border border-border-subtle bg-surface-card p-6 shadow-sm">
                <Layers className="h-6 w-6 text-brand-primary" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                  Our Campus Chapter
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {siteConfig.about.whatIsChapter}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-card p-6 shadow-sm">
                <Compass className="h-6 w-6 text-brand-accent" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                  Chapter Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {siteConfig.about.vision}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-card p-6 shadow-sm sm:col-span-2">
                <Sparkles className="h-6 w-6 text-brand-primary" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                  Value for Students
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {siteConfig.about.studentBenefits}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights / Animated Counters */}
      <section className="border-y border-border-subtle bg-surface-muted/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="02 // CHAPTER TELEMETRY"
            title="Key Highlights & Activity Metrics"
            description="Snapshot of student engagement, technical workshops, and industry sessions. Values marked as placeholders can be updated in site configuration."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.highlights.map((stat) => (
              <StatCounter key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="03 // UPCOMING SCHEDULE"
              title="Upcoming Events & Workshops"
              description="Hands-on technical labs, practitioner seminars, and collaborative engineering sprints."
            />
            <Button to="/events" variant="secondary" size="md">
              View All Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Membership Preview */}
      <section className="border-y border-border-subtle bg-surface-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="04 // MEMBERSHIP"
                title="Become Part of the Engineering Community"
                description={membershipConfig.intro}
              />
              <div className="mt-7 flex flex-wrap gap-4">
                <Button to="/join" variant="primary" size="lg">
                  Join Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/committee" variant="secondary" size="lg">
                  Meet the Committee
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ul className="grid gap-4 sm:grid-cols-2">
                {membershipConfig.benefits.slice(0, 4).map((benefit) => (
                  <li
                    key={benefit.title}
                    className="rounded-xl border border-border-subtle bg-surface-light p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-sm font-bold text-ink-primary">
                          {benefit.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="05 // VISUAL ARCHIVE"
              title="Chapter Gallery"
              description="Snapshots from workshops, seminars, and student technical builds."
            />
            <Button to="/gallery" variant="secondary" size="md">
              View Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-xl border border-border-subtle bg-surface-dark text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                  idx === 0 ? 'col-span-2 row-span-2 aspect-[4/3]' : 'aspect-[4/3]'
                }`}
                aria-label={`Open gallery image: ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-dark/90 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <p className="truncate text-xs font-medium text-ink-inverse">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Marquee (Rendered only if partner logos are configured) */}
      {siteConfig.partners.length > 0 && (
        <section className="border-t border-border-subtle bg-surface-muted/40 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="06 // PARTNERS &amp; SPONSORS"
              title="Supported By"
              align="center"
            />
            <div className="mt-8">
              <Marquee items={siteConfig.partners} />
            </div>
          </div>
        </section>
      )}

      {/* Final CTA Band */}
      <section className="bg-surface-dark py-16 text-ink-inverse sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            READY TO BUILD?
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Join the ASI Student Chapter Today
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-ink-inverse-muted">
            Get notified about upcoming workshops, lab sessions, and student engineering initiatives
            at {siteConfig.institutionName}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/join" variant="primary" size="lg">
              Join Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/events" variant="outline-dark" size="lg">
              Browse Events
            </Button>
          </div>
        </div>
      </section>

      <Lightbox
        items={previewGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
