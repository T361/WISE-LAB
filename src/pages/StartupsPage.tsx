import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Rocket,
  Search,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react'
import { Footer } from '@/sections/Footer'
import { Reveal, RevealGroup, RevealItem } from '@/components/Reveal'
import { useDocumentMeta } from '@/lib/useDocumentMeta'
import { breadcrumbSchema } from '@/lib/structuredData'
import { COHORT_1_STARTUPS, type CohortStartup } from '@/lib/data/startupsData'
import { cn } from '@/lib/utils'

const HIGHLIGHT_PILLS = [
  {
    title: `${COHORT_1_STARTUPS.length} Ventures`,
    subtitle: 'Women-founded Cohort 1 startups',
    Icon: Rocket,
    iconWrap: 'border border-[#5EEAD4]/30 bg-[#2C7A70]/30 text-[#99F6E4]',
  },
  {
    title: 'Founder-Led',
    subtitle: 'Building across Pakistan & beyond',
    Icon: Users,
    iconWrap: 'border border-[#FFAB91]/30 bg-[#FF8A65]/25 text-[#FFD7C8]',
  },
  {
    title: 'Diverse Sectors',
    subtitle: 'AI, ClimateTech, FinTech, Health & more',
    Icon: Sparkles,
    iconWrap: 'border border-white/25 bg-white/15 text-white',
  },
] as const

const GLASS_SURFACE =
  'border border-white/25 bg-white/[0.09] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.32)]'

interface StartupDetailModalProps {
  startup: CohortStartup | null
  onClose: () => void
  onSelect: (startup: CohortStartup) => void
}

function StartupDetailModal({ startup, onClose, onSelect }: StartupDetailModalProps) {
  useEffect(() => {
    if (!startup) return
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      root.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [startup, onClose])

  const currentIndex = startup
    ? COHORT_1_STARTUPS.findIndex((s) => s.id === startup.id)
    : -1
  const prevStartup =
    currentIndex > 0 ? COHORT_1_STARTUPS[currentIndex - 1] : null
  const nextStartup =
    currentIndex >= 0 && currentIndex < COHORT_1_STARTUPS.length - 1
      ? COHORT_1_STARTUPS[currentIndex + 1]
      : null

  return (
    <AnimatePresence>
      {startup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#120A14]/70 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="startup-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/25 bg-[#1B1320]/80 text-white backdrop-blur-2xl backdrop-saturate-150 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.35)]"
          >
            {/* Subtle glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.14] via-transparent to-[#2C7A70]/[0.12]"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close startup details"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white/85 backdrop-blur-md transition-colors hover:bg-white/25 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Top banner */}
            <div className="relative z-10 border-b border-white/15 bg-white/[0.06] px-6 pb-6 pt-8 backdrop-blur-md sm:px-8">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div
                  className={cn(
                    'flex h-24 w-32 shrink-0 items-center justify-center rounded-2xl border p-3 backdrop-blur-md',
                    startup.logoTone === 'dark'
                      ? 'border-white/25 bg-[#120A16]/80 shadow-[0_8px_24px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.2)]'
                      : 'border-white/70 bg-white/85 shadow-[0_8px_24px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,1)]'
                  )}
                >
                  <img
                    src={startup.logo}
                    alt={`${startup.name} logo`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1 pr-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#5EEAD4]/35 bg-[#2C7A70]/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CCFBF1] backdrop-blur-md">
                      {startup.cohort}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#FFAB91]/35 bg-[#FF8A65]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFE4D6] backdrop-blur-md">
                      {startup.sector}
                    </span>
                  </div>
                  <h2
                    id="startup-modal-title"
                    className="mt-2.5 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {startup.name}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-white/80">
                    <User className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    Founded by <span className="font-semibold text-white">{startup.founder}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="relative z-10 flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {startup.tagline && (
                <p className="mb-4 rounded-2xl border border-[#5EEAD4]/25 bg-[#2C7A70]/20 px-4 py-3 text-sm font-medium italic text-[#CCFBF1] backdrop-blur-md">
                  {startup.tagline}
                </p>
              )}

              <div className="space-y-4 text-[15px] leading-relaxed text-white/85">
                {startup.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {startup.website && (
                <div className="mt-6 pt-2">
                  <a
                    href={startup.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#FFAB91]/40 bg-[#FF8A65]/90 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#FF8A65]/25 backdrop-blur-md transition-all hover:bg-[#FF8A65]"
                  >
                    Visit {startup.websiteLabel ?? startup.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Footer navigation between startups */}
            <div className="relative z-10 flex items-center justify-between border-t border-white/15 bg-white/[0.06] px-6 py-3.5 backdrop-blur-md sm:px-8">
              <button
                type="button"
                disabled={!prevStartup}
                onClick={() => prevStartup && onSelect(prevStartup)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                  prevStartup
                    ? 'text-white/90 hover:bg-white/10 hover:text-white'
                    : 'cursor-not-allowed text-white/30'
                )}
              >
                <ChevronLeft className="h-4 w-4" />
                {prevStartup ? prevStartup.name : 'Previous'}
              </button>

              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                {currentIndex + 1} / {COHORT_1_STARTUPS.length}
              </span>

              <button
                type="button"
                disabled={!nextStartup}
                onClick={() => nextStartup && onSelect(nextStartup)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                  nextStartup
                    ? 'text-white/90 hover:bg-white/10 hover:text-white'
                    : 'cursor-not-allowed text-white/30'
                )}
              >
                {nextStartup ? nextStartup.name : 'Next'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export function StartupsPage() {
  const [query, setQuery] = useState('')
  const [selectedStartup, setSelectedStartup] = useState<CohortStartup | null>(null)

  useDocumentMeta({
    title: 'Startups — Cohort 1',
    description:
      'Meet the 14 women-led startups of WISE Lab Cohort 1 building impactful ventures across AI, ClimateTech, FinTech, HealthTech, EdTech, and sustainable manufacturing in Pakistan.',
    path: '/startups',
    structuredData: breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Startups', path: '/startups' },
    ]),
  })

  const filteredStartups = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return COHORT_1_STARTUPS
    return COHORT_1_STARTUPS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.founder.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q) ||
        s.paragraphs.some((p) => p.toLowerCase().includes(q))
    )
  }, [query])

  return (
    <>
      <main className="relative min-h-screen pb-14 text-white md:pb-20">

        {/* Editorial hero glass band */}
        <div className="relative pt-6 pb-8 md:pt-8 md:pb-10">
          <div className="container-wise relative">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/15 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back to WISE Lab
            </Link>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <span className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/30 bg-[#2C7A70]/30 px-3.5 py-1 text-[#99F6E4] backdrop-blur-md">
                  <Rocket className="h-3.5 w-3.5" />
                  WISE Cohort 1
                </span>
                <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.03] text-white">
                  Startups taking flight
                </h1>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-5">
                <div className={cn('rounded-2xl p-5', GLASS_SURFACE)}>
                  <p className="text-pretty text-base leading-relaxed text-white/85 md:text-[17px]">
                    Meet the 14 women-led ventures from WISE Lab Cohort 1 building scalable, impact-driven solutions from Islamabad to Gilgit-Baltistan and across Pakistan.
                  </p>
                </div>
              </Reveal>
            </div>

            <RevealGroup
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
              stagger={0.06}
            >
              {HIGHLIGHT_PILLS.map(({ title, subtitle, Icon, iconWrap }) => (
                <RevealItem key={title}>
                  <div className={cn('relative overflow-hidden rounded-2xl px-5 py-4', GLASS_SURFACE)}>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.15] via-transparent to-transparent"
                    />
                    <div className="relative flex items-center gap-3.5">
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl backdrop-blur-md',
                          iconWrap
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-sm font-bold text-white">{title}</div>
                        <div className="text-xs leading-snug text-white/75">{subtitle}</div>
                      </div>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>

        {/* Search & Cohort Grid */}
        <section className="container-wise relative mt-2">
          <div
            className={cn(
              'flex flex-col justify-between gap-4 rounded-3xl px-6 py-5 sm:flex-row sm:items-center',
              GLASS_SURFACE
            )}
          >
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white md:text-[28px]">
                Cohort 1 Directory
              </h2>
              <p className="mt-1 text-sm text-white/75">
                Showing {filteredStartups.length} of {COHORT_1_STARTUPS.length} startups
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search startup, founder, or sector..."
                aria-label="Search Cohort 1 startups"
                className="w-full rounded-full border border-white/25 bg-white/10 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/55 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-all focus:border-[#5EEAD4]/60 focus:bg-white/15 focus:outline-none"
              />
            </div>
          </div>

          {filteredStartups.length === 0 ? (
            <div className={cn('mt-10 rounded-3xl p-12 text-center', GLASS_SURFACE)}>
              <p className="font-display text-lg font-bold text-white">
                No startups matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-white/75">
                Try searching by startup name, founder name, or industry keyword.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-5 inline-flex items-center rounded-full border border-[#FFAB91]/40 bg-[#FF8A65]/90 px-5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#FF8A65]"
              >
                Show all startups
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStartups.map((startup, idx) => (
                <Reveal key={startup.id} delay={Math.min(idx * 0.04, 0.3)} className="h-full">
                  <motion.article
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className={cn(
                      'group relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-all duration-300 hover:border-white/45 hover:bg-white/[0.14] hover:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.45)] md:p-6',
                      GLASS_SURFACE
                    )}
                  >
                    {/* Specular glass reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.18] via-white/[0.02] to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <button
                      type="button"
                      onClick={() => setSelectedStartup(startup)}
                      aria-label={`View details for ${startup.name}`}
                      className={cn(
                        'relative z-10 flex h-40 w-full items-center justify-center rounded-2xl border p-5 backdrop-blur-md transition-all duration-300',
                        startup.logoTone === 'dark'
                          ? 'border-white/25 bg-[#120A16]/75 shadow-[0_8px_24px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.2)] group-hover:border-white/40 group-hover:bg-[#120A16]/85'
                          : 'border-white/75 bg-white/85 shadow-[0_8px_24px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,1)] group-hover:bg-white/95'
                      )}
                    >
                      <img
                        src={startup.logo}
                        alt={`${startup.name} logo`}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </button>

                    <div className="relative z-10 flex flex-1 flex-col pt-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full border border-[#FFAB91]/35 bg-[#FF8A65]/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FFE4D6] backdrop-blur-md">
                          {startup.sector}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                        {startup.name}
                      </h3>

                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-white/75">
                        <User className="h-3.5 w-3.5 text-[#5EEAD4]" />
                        <span>{startup.founder}</span>
                      </p>

                      <p className="mt-3 line-clamp-4 text-[14.5px] leading-relaxed text-white/80">
                        {startup.paragraphs.join(' ')}
                      </p>

                      <div className="mt-auto pt-5">
                        <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-4">
                          <button
                            type="button"
                            onClick={() => setSelectedStartup(startup)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#99F6E4] transition-colors hover:text-white"
                          >
                            <span>Read full story</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </button>

                          {startup.website && (
                            <a
                              href={startup.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/90 backdrop-blur-md transition-colors hover:border-[#FFAB91]/50 hover:bg-[#FF8A65]/80 hover:text-white"
                            >
                              <span>{startup.websiteLabel ?? 'Website'}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </main>

      <StartupDetailModal
        startup={selectedStartup}
        onClose={() => setSelectedStartup(null)}
        onSelect={setSelectedStartup}
      />

      <Footer />
    </>
  )
}
