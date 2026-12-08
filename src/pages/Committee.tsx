import { committeeGroupOrder, committeeMembers } from '@/data/committee';
import { siteConfig } from '@/data/site';
import { SectionHeading } from '@/components/SectionHeading';
import { CommitteeCard } from '@/components/CommitteeCard';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function Committee() {
  useDocumentTitle(
    `Committee | ${siteConfig.shortName}`,
    'Meet the faculty coordinator, chapter advisor, office bearers, and student coordinators of the ASI Student Chapter.'
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="LEADERSHIP &amp; TEAM"
          title="Executive Committee"
          description="The faculty mentors and student office bearers coordinating chapter operations, technical tracks, and events. Entries below use placeholder labels until official names are confirmed."
        />

        <div className="mt-12 space-y-16">
          {committeeGroupOrder.map((group) => {
            const members = committeeMembers.filter((m) => m.group === group.key);
            if (members.length === 0) return null;

            return (
              <section key={group.key} aria-labelledby={`heading-${group.key}`}>
                <div className="border-b border-border-subtle pb-4">
                  <h2
                    id={`heading-${group.key}`}
                    className="font-display text-2xl font-bold text-ink-primary"
                  >
                    {group.title}
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">{group.subtitle}</p>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {members.map((member) => (
                    <CommitteeCard key={member.id} member={member} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
