import { Linkedin, Instagram } from 'lucide-react';
import type { CommitteeMember } from '@/types';

interface CommitteeCardProps {
  member: CommitteeMember;
}

function getInitials(name: string): string {
  const cleaned = name.replace(/[[\]]/g, '').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'AS';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function CommitteeCard({ member }: CommitteeCardProps) {
  const initials = getInitials(member.name);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-dark">
        {member.photo ? (
          <img
            src={member.photo}
            alt={`${member.name} — ${member.designation}`}
            width={400}
            height={500}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="bg-tech-grid flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-brand-primary/40 bg-surface-dark-elevated font-display text-2xl font-bold tracking-tight text-ink-inverse shadow-inner">
              {initials}
            </div>
            <span className="mt-4 font-mono text-[11px] uppercase tracking-widest text-ink-inverse-muted">
              [Photo Pending]
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-primary">
          {member.designation}
        </p>
        <h3 className="mt-1 font-display text-lg font-bold text-ink-primary">{member.name}</h3>
        <p className="mt-0.5 text-xs font-medium text-ink-muted">{member.departmentAndYear}</p>

        {member.bio && (
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{member.bio}</p>
        )}

        {(member.linkedinUrl || member.instagramUrl) && (
          <div className="mt-auto flex items-center gap-2 pt-4">
            {member.linkedinUrl && (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-ink-secondary transition-colors hover:border-brand-primary hover:text-brand-primary"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {member.instagramUrl && (
              <a
                href={member.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on Instagram`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-ink-secondary transition-colors hover:border-brand-primary hover:text-brand-primary"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
