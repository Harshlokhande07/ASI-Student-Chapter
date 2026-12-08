import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { Button } from './Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.45, ease: 'easeOut' as const },
    },
  };

  return (
    <section className="relative overflow-hidden bg-surface-dark text-ink-inverse">
      <div className="bg-tech-grid absolute inset-0 opacity-80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-primary/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-border-dark bg-surface-dark-elevated px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-brand-accent"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{siteConfig.chapterName}</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-6 font-display text-4xl font-bold tracking-tight text-ink-inverse sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              {siteConfig.heroHeadline}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-ink-inverse-muted sm:text-lg"
            >
              {siteConfig.heroDescription}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/events" variant="primary" size="lg">
                Explore Events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/join" variant="outline-dark" size="lg">
                Become a Member
              </Button>
            </motion.div>
          </motion.div>

          {/* Engineering / Electronics Vector Composition */}
          <motion.div
            className="lg:col-span-5"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: 0.15 }}
          >
            <div className="rounded-2xl border border-border-dark bg-surface-dark-elevated p-5 shadow-2xl">
              <div className="mb-3 flex items-center justify-between border-b border-border-dark pb-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-inverse-muted">
                  CHAPTER.SYS // TELEMETRY
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  ONLINE
                </span>
              </div>

              <svg
                viewBox="0 0 420 280"
                className="h-auto w-full"
                role="img"
                aria-label="Placeholder engineering schematic and waveform illustration"
              >
                <rect width="420" height="280" rx="10" fill="#0B1120" />
                <path
                  d="M0 70H420M0 140H420M0 210H420M105 0V280M210 0V280M315 0V280"
                  stroke="#1E293B"
                  strokeWidth="1"
                />
                {/* Microcontroller block */}
                <rect
                  x="130"
                  y="65"
                  width="160"
                  height="130"
                  rx="10"
                  fill="#111827"
                  stroke="#2563EB"
                  strokeWidth="2"
                />
                {/* Pins */}
                <path
                  d="M100 95H130M100 130H130M100 165H130M290 95H320M290 130H320M290 165H320"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Signal waveform inside chip */}
                <path
                  d="M152 130H178L192 102L210 158L228 114L242 130H268"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="152" cy="86" r="4" fill="#F59E0B" />
                <text
                  x="210"
                  y="245"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontFamily="monospace"
                  fontSize="11"
                  letterSpacing="1.5"
                >
                  [PLACEHOLDER // HARDWARE &amp; SYSTEMS LAB]
                </text>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
