import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { Button } from './Button';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/committee', label: 'Committee' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Focus trap & Esc to close for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;

    const drawerEl = drawerRef.current;
    const focusable = drawerEl?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const firstEl = focusable?.[0];
    const lastEl = focusable?.[focusable.length - 1];
    firstEl?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      } else if (e.key === 'Tab' && firstEl && lastEl) {
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-border-subtle bg-surface-card/95 shadow-sm backdrop-blur-md'
          : 'border-b border-border-dark bg-surface-dark text-ink-inverse'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="flex min-h-[44px] items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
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
          <div className="flex flex-col">
            <span
              className={`font-display text-base font-bold leading-none ${
                scrolled ? 'text-ink-primary' : 'text-ink-inverse'
              }`}
            >
              {siteConfig.shortName}
            </span>
            <span
              className={`mt-0.5 font-mono text-[10px] uppercase tracking-wider ${
                scrolled ? 'text-ink-muted' : 'text-ink-inverse-muted'
              }`}
            >
              {siteConfig.institutionName}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative inline-flex min-h-[44px] items-center px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? scrolled
                      ? 'text-brand-primary'
                      : 'text-white'
                    : scrolled
                      ? 'text-ink-secondary hover:text-ink-primary'
                      : 'text-ink-inverse-muted hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-1.5 left-3.5 right-3.5 h-0.5 rounded-full bg-brand-primary"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <Button to="/join" variant="primary" size="sm">
            Join Now
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border md:hidden ${
            scrolled
              ? 'border-border-subtle text-ink-primary hover:bg-surface-muted'
              : 'border-border-dark text-ink-inverse hover:bg-surface-dark-elevated'
          }`}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-surface-dark/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col border-l border-border-subtle bg-surface-card p-6 text-ink-primary shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <span className="font-display text-base font-bold text-ink-primary">
                {siteConfig.shortName}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuBtnRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle text-ink-secondary hover:bg-surface-muted"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-1 flex-col gap-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-primary/10 text-brand-primary'
                        : 'text-ink-secondary hover:bg-surface-muted hover:text-ink-primary'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="border-t border-border-subtle pt-4">
              <Button
                to="/join"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Join Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
