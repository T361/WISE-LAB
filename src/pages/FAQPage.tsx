import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Sparkles,
  HelpCircle,
  Layers,
  Search,
  X,
  ArrowUpRight,
  Globe,
  Mail,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Footer } from '@/sections/Footer'
import { Reveal } from '@/components/Reveal'
import { useDocumentMeta } from '@/lib/useDocumentMeta'
import { breadcrumbSchema, faqPageSchema } from '@/lib/structuredData'
import { InstagramIcon, FacebookIcon } from '@/components/BrandIcons'
import { SOCIAL_LINKS } from '@/lib/social'
import { BootcampFAQSection } from '@/components/BootcampFAQSection'
import { GeneralFAQSection } from '@/components/GeneralFAQSection'
import { BOOTCAMP_FAQ_DATA } from '@/lib/data/bootcampFaqData'
import { GENERAL_FAQ_DATA } from '@/lib/data/generalFaqData'
import { cn } from '@/lib/utils'

const GLASS_SURFACE =
  'border border-white/20 bg-white/[0.08] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_60px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.28)]'

export function FAQPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const trackParam = searchParams.get('track')
  const [activeTrack, setActiveTrack] = useState<'all' | 'bootcamp' | 'general'>(() => {
    if (trackParam === 'bootcamp') return 'bootcamp'
    if (trackParam === 'general') return 'general'
    if (typeof window !== 'undefined' && window.location.hash.includes('bootcamp')) return 'bootcamp'
    if (typeof window !== 'undefined' && window.location.hash.includes('general')) return 'general'
    return 'all'
  })

  const [globalQuery, setGlobalQuery] = useState('')
  const [langMode, setLangMode] = useState<'both' | 'en' | 'ur'>('both')

  useEffect(() => {
    if (trackParam === 'bootcamp') {
      setActiveTrack('bootcamp')
    } else if (trackParam === 'general') {
      setActiveTrack('general')
    }
  }, [trackParam])

  const handleTrackChange = (track: 'all' | 'bootcamp' | 'general') => {
    setActiveTrack(track)
    if (track === 'bootcamp') {
      setSearchParams({ track: 'bootcamp' })
    } else if (track === 'general') {
      setSearchParams({ track: 'general' })
    } else {
      setSearchParams({})
    }
  }

  // Compute filtered match counts per track for global search UX & aria-live announcements
  const { bootcampMatches, generalMatches, filteredCount } = useMemo(() => {
    const q = globalQuery.trim().toLowerCase()
    if (!q) {
      return { bootcampMatches: -1, generalMatches: -1, filteredCount: 0 }
    }

    let bCount = 0
    if (activeTrack === 'all' || activeTrack === 'bootcamp') {
      BOOTCAMP_FAQ_DATA.forEach((cat) => {
        cat.items.forEach((item) => {
          const idMatch = item.id.toString() === q || `q${item.id}` === q || `q ${item.id}` === q
          if (
            idMatch ||
            item.qEn?.toLowerCase().includes(q) ||
            item.aEn?.toLowerCase().includes(q) ||
            item.qUr?.toLowerCase().includes(q) ||
            item.aUr?.toLowerCase().includes(q)
          ) {
            bCount++
          }
        })
      })
    }

    let gCount = 0
    if (activeTrack === 'all' || activeTrack === 'general') {
      GENERAL_FAQ_DATA.forEach((cat) => {
        cat.items.forEach((item) => {
          const idMatch = item.id.toString() === q || `q${item.id}` === q || `q ${item.id}` === q
          if (
            idMatch ||
            item.qEn?.toLowerCase().includes(q) ||
            item.aEn?.toLowerCase().includes(q) ||
            item.qUr?.toLowerCase().includes(q) ||
            item.aUr?.toLowerCase().includes(q)
          ) {
            gCount++
          }
        })
      })
    }

    return {
      bootcampMatches: bCount,
      generalMatches: gCount,
      filteredCount: bCount + gCount,
    }
  }, [globalQuery, activeTrack])

  const hasQuery = Boolean(globalQuery.trim())
  const showBootcamp =
    (activeTrack === 'bootcamp' || activeTrack === 'all') &&
    (!hasQuery || bootcampMatches > 0)
  const showGeneral =
    (activeTrack === 'general' || activeTrack === 'all') &&
    (!hasQuery || generalMatches > 0)

  useDocumentMeta({
    title: 'FAQs – Frequently Asked Questions',
    description:
      'Answers to common questions about WISE Lab eligibility, programme support, grants, applications, and the Micro-Entrepreneurship Bootcamp.',
    path: '/faqs',
    structuredData: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'FAQs', path: '/faqs' },
      ]),
      faqPageSchema([
        ...GENERAL_FAQ_DATA.flatMap((cat) =>
          cat.items.map((item) => ({ q: item.qEn, a: item.aEn }))
        ),
        ...BOOTCAMP_FAQ_DATA.flatMap((cat) =>
          cat.items.map((item) => ({ q: item.qEn, a: item.aEn }))
        ),
      ]),
    ],
  })

  return (
    <>
      <main className="relative min-h-screen pb-16 pt-6 text-white md:pb-24 md:pt-8">
        <div className="container-wise relative max-w-5xl">
          {/* Back link */}
          <Reveal>
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/15 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back to WISE Lab
            </Link>
          </Reveal>

          {/* Editorial Hero */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal delay={0.04} className="lg:col-span-7">
              <span className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/30 bg-[#2C7A70]/30 px-3.5 py-1 text-[#99F6E4] backdrop-blur-md">
                <HelpCircle className="h-3.5 w-3.5" />
                Knowledge Base
              </span>
              <h1 className="mt-4 font-display text-[clamp(2.35rem,5vw,3.75rem)] font-bold leading-[1.03] text-white">
                Frequently Asked{' '}
                <span className="bg-gradient-to-r from-[#5EEAD4] via-[#99F6E4] to-[#FFAB91] bg-clip-text text-transparent">
                  Questions
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className={cn('relative overflow-hidden rounded-2xl p-5', GLASS_SURFACE)}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-[#2C7A70]/[0.08]"
                />
                <p className="relative text-pretty text-[15px] leading-relaxed text-white/80">
                  Clear answers on eligibility, applications, financing, and incubation — available
                  in both <span className="font-semibold text-white">English</span> and{' '}
                  <span className="font-urdu text-base text-[#99F6E4]" dir="rtl" lang="ur">
                    اردو
                  </span>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          {/* Unified Glass Control Dock */}
          <Reveal delay={0.12}>
            <div
              className={cn(
                'relative mt-8 overflow-hidden rounded-3xl p-4 sm:p-5 md:p-6',
                GLASS_SURFACE
              )}
            >
              {/* Subtle specular highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-transparent"
              />

              <div className="relative space-y-4">
                {/* Top row: Global Search + Language Switcher */}
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  {/* Search input */}
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
                    <input
                      type="search"
                      value={globalQuery}
                      onChange={(e) => setGlobalQuery(e.target.value)}
                      placeholder={
                        langMode === 'ur'
                          ? 'سوالات تلاش کریں...'
                          : 'Search questions in English or اردو (e.g. loan, age, stipend, قرض)...'
                      }
                      aria-label="Search all frequently asked questions"
                      dir={langMode === 'ur' ? 'rtl' : 'ltr'}
                      className={cn(
                        'w-full rounded-2xl border border-white/20 bg-white/[0.08] py-3 text-sm text-white placeholder:text-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all focus:border-[#5EEAD4]/60 focus:bg-white/[0.13] focus:outline-none',
                        langMode === 'ur' ? 'pr-4 pl-11 font-urdu' : 'pl-11 pr-24'
                      )}
                    />
                    <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
                      {hasQuery && (
                        <span
                          aria-live="polite"
                          className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#99F6E4]"
                        >
                          {filteredCount} {filteredCount === 1 ? 'match' : 'matches'}
                        </span>
                      )}
                      {globalQuery && (
                        <button
                          type="button"
                          onClick={() => setGlobalQuery('')}
                          aria-label="Clear search"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Language Switcher */}
                  <div className="flex items-center gap-2 self-start md:self-auto">
                    <span className="hidden items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 lg:inline-flex">
                      <Globe className="h-3.5 w-3.5" />
                    </span>
                    <div
                      role="group"
                      aria-label="FAQ display language"
                      className="inline-flex items-center rounded-2xl border border-white/15 bg-black/20 p-1 backdrop-blur-md"
                    >
                      {(['both', 'en', 'ur'] as const).map((mode) => {
                        const active = langMode === mode
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setLangMode(mode)}
                            aria-pressed={active}
                            className={cn(
                              'rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                              mode === 'ur' && 'font-urdu text-sm leading-none py-1',
                              active
                                ? 'border border-white/30 bg-white/20 text-white shadow-[0_4px_16px_-4px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.3)]'
                                : 'border border-transparent text-white/65 hover:text-white'
                            )}
                          >
                            {mode === 'both' ? 'Both / دونوں' : mode === 'en' ? 'English' : 'اردو'}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom row: Track Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="FAQ Category"
                  className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTrack === 'all'}
                    onClick={() => handleTrackChange('all')}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm',
                      activeTrack === 'all'
                        ? 'border-white/35 bg-white/20 text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)]'
                        : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-white/25 hover:bg-white/[0.09] hover:text-white'
                    )}
                  >
                    <Layers className="h-4 w-4 shrink-0" />
                    <span>All FAQs</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTrack === 'bootcamp'}
                    onClick={() => handleTrackChange('bootcamp')}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm',
                      activeTrack === 'bootcamp'
                        ? 'border-[#FFAB91]/55 bg-[#FF8A65]/25 text-white shadow-[0_8px_24px_-8px_rgba(255,138,101,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-[#FFAB91]/30 hover:bg-[#FF8A65]/[0.09] hover:text-white'
                    )}
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-[#FFAB91]" />
                    <span>Micro-Entrepreneurship Bootcamp</span>
                    {langMode !== 'en' && (
                      <span
                        className="font-urdu hidden text-sm leading-none opacity-85 sm:inline"
                        dir="rtl"
                        lang="ur"
                      >
                        بوٹ کیمپ
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTrack === 'general'}
                    onClick={() => handleTrackChange('general')}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm',
                      activeTrack === 'general'
                        ? 'border-[#5EEAD4]/55 bg-[#2C7A70]/45 text-white shadow-[0_8px_24px_-8px_rgba(94,234,212,0.35),inset_0_1px_0_rgba(255,255,255,0.3)]'
                        : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-[#5EEAD4]/30 hover:bg-[#2C7A70]/20 hover:text-white'
                    )}
                  >
                    <HelpCircle className="h-4 w-4 shrink-0 text-[#5EEAD4]" />
                    <span>General &amp; Incubation</span>
                    {langMode !== 'en' && (
                      <span
                        className="font-urdu hidden text-sm leading-none opacity-85 sm:inline"
                        dir="rtl"
                        lang="ur"
                      >
                        انکیوبیشن
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Unified Global Empty Search State */}
          {hasQuery && filteredCount === 0 ? (
            <div className={cn('mt-10 rounded-3xl p-12 text-center', GLASS_SURFACE)}>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white/70">
                <Search className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-white">
                No matching questions found
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-white/70">
                We couldn&apos;t find any FAQ matching &ldquo;{globalQuery}&rdquo;. Try a broader
                keyword or switch to another track.
              </p>
              <button
                type="button"
                onClick={() => {
                  setGlobalQuery('')
                  if (activeTrack !== 'all') handleTrackChange('all')
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/40 bg-[#2C7A70]/70 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#2C7A70]"
              >
                Clear search &amp; show all FAQs
              </button>
            </div>
          ) : (
            /* FAQ Sections with animated track transitions */
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                {showBootcamp && (
                  <BootcampFAQSection
                    langMode={langMode}
                    onLangModeChange={setLangMode}
                    externalQuery={globalQuery}
                    hideSearch
                    hideHeader
                  />
                )}

                {showGeneral && (
                  <GeneralFAQSection
                    langMode={langMode}
                    externalQuery={globalQuery}
                    hideSearch
                    hideHeader
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Bottom Contact CTA */}
          <Reveal delay={0.1}>
            <div
              className={cn(
                'relative mt-20 overflow-hidden rounded-3xl p-8 md:p-12',
                GLASS_SURFACE
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2C7A70]/25 via-transparent to-[#FF8A65]/15"
              />
              <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <span className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/30 bg-[#2C7A70]/30 px-3 py-1 text-[#99F6E4]">
                    Still have questions?
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                    We&apos;re here to help
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-white/75">
                    Can&apos;t find the answer you&apos;re looking for? Reach out to the WISE Lab
                    team directly and we&apos;ll guide you through your next step.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 md:justify-end">
                  <a
                    href="mailto:info@wiselab.org.pk"
                    id="faq-contact-email"
                    className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/40 bg-[#2C7A70]/85 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(44,122,112,0.7)] backdrop-blur-md transition-all hover:bg-[#2C7A70] hover:shadow-[0_12px_32px_-6px_rgba(94,234,212,0.45)]"
                  >
                    <Mail className="h-4 w-4" />
                    <span className="sm:hidden">Email Us</span>
                    <span className="hidden sm:inline">info@wiselab.org.pk</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={
                      SOCIAL_LINKS.find((s) => s.label === 'Instagram')?.href ??
                      'https://www.instagram.com/wiselabpk'
                    }
                    id="faq-contact-instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.16] hover:text-white"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    @wiselabpk
                  </a>
                  <a
                    href={
                      SOCIAL_LINKS.find((s) => s.label === 'Facebook')?.href ??
                      'https://www.facebook.com/wiselabpk'
                    }
                    id="faq-contact-facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.16] hover:text-white"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  )
}
