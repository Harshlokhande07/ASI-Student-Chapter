import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/Button';
import { siteConfig } from '@/data/site';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFound() {
  useDocumentTitle(`Page Not Found | ${siteConfig.shortName}`);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
        ERROR 404 // ROUTE NOT FOUND
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-primary sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-ink-secondary">
        The page you requested does not exist or may have been moved.
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary" size="lg">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Home
        </Button>
      </div>
    </div>
  );
}
