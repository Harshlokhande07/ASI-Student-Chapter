import { Link } from 'react-router-dom';
import { Mail, Linkedin, Instagram, Github, Globe } from 'lucide-react';
import { siteConfig } from '@/data/site';

export function Footer() {
  const { socialLinks } = siteConfig;
  const hasSocials = Boolean(
    socialLinks.linkedin || socialLinks.instagram || socialLinks.github || socialLinks.website
  );

  return (
    <footer className="border-t border-border-dark bg-surface-dark text-ink-inverse">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Intro */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              {siteConfig.logoSrc ? (
                <img
                  src={siteConfig.logoSrc}
                  alt={`${siteConfig.shortName} Logo`}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-lg object-contain"
                />
              ) : (
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-primary/40 bg-brand-primary font-display text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  ASI
                </span>
              )}
              <div>
                <div className="font-display text-base font-bold text-ink-inverse">
                  {siteConfig.shortName}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-inverse-muted">
                  {siteConfig.institutionName}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-inverse-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 text-xs text-ink-inverse-muted">
              {siteConfig.institutionName} • {siteConfig.city}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-accent">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-ink-inverse-muted transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-ink-inverse-muted transition-colors hover:text-white">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-ink-inverse-muted transition-colors hover:text-white">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Important Pages */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-accent">
              Chapter Portal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-ink-inverse-muted transition-colors hover:text-white">
                  About ASI &amp; Chapter
                </Link>
              </li>
              <li>
                <Link
                  to="/committee"
                  className="text-ink-inverse-muted transition-colors hover:text-white"
                >
                  Executive Committee
                </Link>
              </li>
              <li>
                <Link to="/join" className="text-ink-inverse-muted transition-colors hover:text-white">
                  Membership &amp; Join Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-accent">
              Official Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              {siteConfig.officialEmail && (
                <a
                  href={`mailto:${siteConfig.officialEmail}`}
                  className="inline-flex items-center gap-2 text-ink-inverse-muted transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  <span>{siteConfig.officialEmail}</span>
                </a>
              )}

              {hasSocials && (
                <div className="flex items-center gap-2 pt-1">
                  {socialLinks.linkedin && (
                    <a
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chapter LinkedIn"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-dark text-ink-inverse-muted transition-colors hover:border-brand-primary hover:text-white"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {socialLinks.instagram && (
                    <a
                      href={socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chapter Instagram"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-dark text-ink-inverse-muted transition-colors hover:border-brand-primary hover:text-white"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {socialLinks.github && (
                    <a
                      href={socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chapter GitHub"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-dark text-ink-inverse-muted transition-colors hover:border-brand-primary hover:text-white"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {socialLinks.website && (
                    <a
                      href={socialLinks.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Parent ASI Website"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-dark text-ink-inverse-muted transition-colors hover:border-brand-primary hover:text-white"
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-dark pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-inverse-muted">
            © {new Date().getFullYear()} {siteConfig.chapterName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-inverse-muted">
            {siteConfig.systemStatusLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
