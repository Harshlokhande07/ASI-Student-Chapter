import {
  Building2,
  Cpu,
  GraduationCap,
  Lightbulb,
  Network,
  Wrench,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { siteConfig } from '@/data/site';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const iconMap = {
  cpu: Cpu,
  building: Building2,
  network: Network,
  wrench: Wrench,
  lightbulb: Lightbulb,
  graduation: GraduationCap,
};

export function About() {
  useDocumentTitle(
    `About | ${siteConfig.shortName}`,
    `Learn about ${siteConfig.asiFullForm}, the ASI Student Chapter at ${siteConfig.institutionName}, our vision, mission, and core objectives.`
  );

  const { about } = siteConfig;

  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-surface-dark py-16 text-ink-inverse sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            ABOUT THE CHAPTER
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Advancing Student Engineering at {siteConfig.institutionName}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-inverse-muted sm:text-lg">
            {about.whatIsChapter}
          </p>
        </div>
      </section>

      {/* About ASI & Chapter */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-surface-card p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-primary">
                PARENT ORGANIZATION
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink-primary">
                About {siteConfig.asiFullForm}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {about.whatIsAsi}
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-card p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-accent">
                CAMPUS CHAPTER
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink-primary">
                About the Student Chapter
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {about.whatIsChapter}
              </p>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-surface-muted/60 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-ink-primary">Vision</h2>
              <p className="mt-2 text-base leading-relaxed text-ink-secondary">{about.vision}</p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-muted/60 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-ink-primary">Mission</h2>
              <p className="mt-2 text-base leading-relaxed text-ink-secondary">{about.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="border-y border-border-subtle bg-surface-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="CORE PILLARS"
            title="Chapter Objectives"
            description="Six foundational focus areas guiding our technical calendar and student initiatives."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.objectives.map((obj) => {
              const Icon = iconMap[obj.icon];
              return (
                <div
                  key={obj.title}
                  className="rounded-xl border border-border-subtle bg-surface-light p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                    {obj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {obj.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Join & Optional Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="STUDENT VALUE"
                title="Why Join ASI Student Chapter?"
                description={about.studentBenefits}
              />
              <ul className="mt-6 space-y-3">
                {about.whyJoin.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-ink-secondary sm:text-base">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button to="/join" variant="primary" size="lg">
                  Apply for Membership
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {about.timeline && about.timeline.length > 0 && (
              <div className="lg:col-span-6">
                <SectionHeading eyebrow="ROADMAP" title="Chapter Timeline" />
                <ol className="relative mt-6 space-y-6 border-l-2 border-border-subtle pl-6">
                  {about.timeline.map((item, idx) => (
                    <li key={idx} className="relative">
                      <span
                        className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-brand-primary bg-surface-light"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent">
                        {item.year}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-ink-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
