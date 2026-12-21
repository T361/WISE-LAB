import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Plus,
  Phone,
  MessageSquare,
  Mail,
  Sparkles,
  Filter,
  ChevronDown,
  ChevronUp,
  X,
  Lightbulb,
  Users,
  FileText,
  HelpCircle,
  GraduationCap,
  Wallet,
  Target,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import {
  BOOTCAMP_FAQ_DATA,
  type BootcampFAQCategory,
  type BootcampFAQItem,
} from '@/lib/data/bootcampFaqData'
import { cn } from '@/lib/utils'

const BOOTCAMP_CATEGORY_ICONS: Record<string, LucideIcon> = {
  about: Lightbulb,
  eligibility: Users,
  filling: FileText,
  'form-questions': HelpCircle,
  training: GraduationCap,
  financing: Wallet,
  selection: Target,
  privacy: ShieldCheck,
}

type LanguageMode = 'both' | 'en' | 'ur'

const GLASS_CARD =
  'border border-white/20 bg-white/[0.07] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_60px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)]'

export function BootcampFAQSection({
  langMode: externalLangMode,
  onLangModeChange,
  externalQuery = '',
  hideSearch = false,
  hideHeader = false,
}: {
  langMode?: 'both' | 'en' | 'ur'
  onLangModeChange?: (mode: 'both' | 'en' | 'ur') => void
  externalQuery?: string
  hideSearch?: boolean
  hideHeader?: boolean
} = {}) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [internalLangMode, setInternalLangMode] = useState<LanguageMode>('both')
  const [openItems, setOpenItems] = useState<Record<number, boolean>>(() => {
    // Open the first 3 questions by default
    return { 1: true, 2: true, 3: true }
  })

  // Resolved lang mode: external takes precedence
  const langMode = externalLangMode ?? internalLangMode

  // On mount: auto-open the question matching the URL hash (e.g. #q5)
  useEffect(() => {
    const hash = window.location.hash
    if (hash && hash.startsWith('#q')) {
      const id = parseInt(hash.slice(2), 10)
      if (!isNaN(id)) {
        setOpenItems((prev) => ({ ...prev, [id]: true }))
      }
    }
  }, [])

  const setLangMode = (mode: LanguageMode) => {
    setInternalLangMode(mode)
    onLangModeChange?.(mode)
  }

  const toggleItem = (id: number) => {
    setOpenItems((prev) => {
      const wasOpen = prev[id] ?? false
      if (!wasOpen) {
        window.history.replaceState(null, '', `#q${id}`)
      }
      return { ...prev, [id]: !wasOpen }
    })
  }

  const expandAll = () => {
    const allOpen: Record<number, boolean> = {}
    BOOTCAMP_FAQ_DATA.forEach((cat) => {
      cat.items.forEach((item) => {
        allOpen[item.id] = true
      })
    })
    setOpenItems(allOpen)
  }

  const collapseAll = () => {
    setOpenItems({})
  }

  // Effective search query: external takes priority over local
  const effectiveQuery = externalQuery || searchQuery

  // Filter categories and questions based on active category and search query
  const filteredCategories = useMemo(() => {
    const query = effectiveQuery.trim().toLowerCase()

    return BOOTCAMP_FAQ_DATA.map((cat) => {
      if (activeCategoryId !== 'all' && cat.id !== activeCategoryId) {
        return null
      }

      if (!query) {
        return cat
      }

      const matchingItems = cat.items.filter((item) => {
        const idMatch =
          item.id.toString() === query || `q${item.id}` === query || `q ${item.id}` === query
        const enMatch =
          item.qEn.toLowerCase().includes(query) || item.aEn.toLowerCase().includes(query)
        const urMatch = item.qUr.includes(query) || item.aUr.includes(query)
        return idMatch || enMatch || urMatch
      })

      if (matchingItems.length === 0) return null

      return {
        ...cat,
        items: matchingItems,
      }
    }).filter(Boolean) as BootcampFAQCategory[]
  }, [activeCategoryId, effectiveQuery])

  const totalMatches = useMemo(() => {
    return filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0)
  }, [filteredCategories])

  return (
    <section id="bootcamp-faq" className={cn(hideHeader ? 'mt-10' : 'mt-12', 'scroll-mt-24 text-white')}>
      {/* Section Header Card */}
      {!hideHeader && (
      <div className={cn('relative overflow-hidden rounded-3xl p-6 sm:p-8', GLASS_CARD)}>
        {/* Warm coral ambient sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FF8A65]/[0.14] via-transparent to-[#2C7A70]/[0.08]"
        />

        <div className="relative">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFAB91]/35 bg-[#FF8A65]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFE4D6] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#FFAB91]" />
                <span>Micro-Entrepreneurship Bootcamp</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Bootcamp FAQs
              </h2>
              {langMode !== 'en' && (
                <p
                  className="mt-1.5 font-urdu text-base text-white/75 sm:text-lg"
                  dir="rtl"
                  lang="ur"
                >
                  بوٹ کیمپ درخواست فارم: اکثر پوچھے جانے والے سوالات
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Standalone Language Switcher (e.g., on MicroEntrepreneurshipPage) */}
              {!externalLangMode && (
                <div className="inline-flex items-center rounded-xl border border-white/15 bg-black/20 p-1 text-xs font-medium backdrop-blur-md">
                  {(['both', 'en', 'ur'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setLangMode(mode)}
                      className={cn(
                        'rounded-lg px-2.5 py-1.5 transition-all',
                        mode === 'ur' && 'font-urdu text-sm leading-none py-1',
                        langMode === mode
                          ? 'border border-white/25 bg-white/20 font-semibold text-white'
                          : 'text-white/65 hover:text-white'
                      )}
                    >
                      {mode === 'both' ? 'Both / دونوں' : mode === 'en' ? 'English' : 'اردو'}
                    </button>
                  ))}
                </div>
              )}

              {/* Expand / Collapse quick controls */}
              <button
                type="button"
                onClick={expandAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
              >
                <ChevronDown className="h-3.5 w-3.5" />
                Expand all
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
              >
                <ChevronUp className="h-3.5 w-3.5" />
                Collapse all
              </button>
            </div>
          </div>

          {/* Standalone Search Bar (hidden when embedded in FAQPage with global search) */}
          {!hideSearch && (
            <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by topic, number (e.g. Q28, 500,000, loan, قرض)..."
                  className="w-full rounded-2xl border border-white/20 bg-white/[0.08] py-2.5 pl-11 pr-10 text-sm text-white placeholder:text-white/50 backdrop-blur-xl transition-all focus:border-[#FFAB91]/60 focus:bg-white/[0.13] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              {effectiveQuery && (
                <span className="text-xs font-medium text-[#FFE4D6]">
                  Found {totalMatches} {totalMatches === 1 ? 'question' : 'questions'}
                </span>
              )}
            </div>
          )}

          {/* Category Filter Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategoryId('all')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all',
                activeCategoryId === 'all'
                  ? 'border-[#FFAB91]/60 bg-[#FF8A65]/25 text-white shadow-[0_6px_20px_-6px_rgba(255,138,101,0.55),inset_0_1px_0_rgba(255,255,255,0.3)]'
                  : 'border-white/15 bg-white/[0.05] text-white/75 hover:border-white/30 hover:bg-white/[0.10] hover:text-white'
              )}
            >
              <span>All Categories</span>
            </button>

            {BOOTCAMP_FAQ_DATA.map((cat) => {
              const isActive = activeCategoryId === cat.id
              const CategoryIcon = BOOTCAMP_CATEGORY_ICONS[cat.id] ?? Sparkles
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all',
                    isActive
                      ? 'border-[#FFAB91]/60 bg-[#FF8A65]/25 text-white shadow-[0_6px_20px_-6px_rgba(255,138,101,0.55),inset_0_1px_0_rgba(255,255,255,0.3)]'
                      : 'border-white/15 bg-white/[0.05] text-white/75 hover:border-white/30 hover:bg-white/[0.10] hover:text-white'
                  )}
                >
                  <CategoryIcon className="h-3.5 w-3.5 shrink-0 text-[#FFAB91]" aria-hidden="true" />
                  {langMode !== 'ur' && <span>{cat.titleEn}</span>}
                  {langMode !== 'en' && (
                    <span
                      className={cn(
                        'font-urdu leading-none',
                        langMode === 'both' ? 'text-[13px] opacity-80' : 'text-sm'
                      )}
                      dir="rtl"
                      lang="ur"
                    >
                      {cat.titleUr}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
      )}

      {/* Questions List */}
      <div className={cn(hideHeader ? 'mt-0' : 'mt-8', 'space-y-10')}>
        {filteredCategories.length === 0 ? (
          <div className={cn('rounded-3xl p-10 text-center', GLASS_CARD)}>
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white/70">
              <Filter className="h-5 w-5" />
            </div>
            <p className="mt-3 font-display text-lg font-bold text-white">
              No matching questions in this category
            </p>
            <p className="mt-1 text-sm text-white/65">
              Try switching back to All Categories or adjusting your search.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveCategoryId('all')
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FFAB91]/45 bg-[#FF8A65]/80 px-5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#FF8A65]"
            >
              Show All Categories
            </button>
          </div>
        ) : (
          filteredCategories.map((category) => {
            const CategoryIcon = BOOTCAMP_CATEGORY_ICONS[category.id] ?? Sparkles
            return (
              <div key={category.id} className="scroll-mt-24" id={`category-${category.id}`}>
                {/* Category Header */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFAB91]/30 bg-[#FF8A65]/15 text-[#FFAB91] backdrop-blur-md"
                    >
                      <CategoryIcon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    {langMode !== 'ur' && (
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {category.titleEn}
                      </h3>
                    )}
                    {langMode === 'both' && (
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                    )}
                    {langMode !== 'en' && (
                      <span
                        className="font-urdu text-lg font-bold text-[#FFAB91] sm:text-xl"
                        dir="rtl"
                        lang="ur"
                      >
                        {category.titleUr}
                      </span>
                    )}
                  </div>
                </div>

                {/* Items in this category */}
                <div className="space-y-3">
                  {category.items.map((item) => (
                    <FAQCard
                      key={item.id}
                      item={item}
                      isOpen={openItems[item.id] ?? false}
                      onToggle={() => toggleItem(item.id)}
                      langMode={langMode}
                    />
                  ))}
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Helpline Support Banner */}
      <div className="relative mt-12 overflow-hidden rounded-3xl border border-[#FFAB91]/30 bg-white/[0.07] p-6 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_60px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FF8A65]/20 via-transparent to-[#25D366]/[0.08]"
        />
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="inline-flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFAB91]">
              <span>Need Help With Your Application?</span>
              {langMode !== 'en' && (
                <span className="font-urdu text-sm normal-case tracking-normal" dir="rtl" lang="ur">
                  کیا آپ کو رہنمائی چاہیئے؟
                </span>
              )}
            </p>
            <h4 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
              Call or WhatsApp the Official Helpline
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-white/75">
              Monday to Friday, 10:00 am to 6:00 pm. Our team will guide you through the form or
              help you fill it over the phone.
            </p>
            {langMode !== 'en' && (
              <p className="mt-2 font-urdu text-sm text-white/80" dir="rtl" lang="ur">
                ہیلپ لائن: پیر سے جمعہ، صبح 10 بجے سے شام 6 بجے تک دستیاب ہے۔
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/923115999592"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/40 bg-[#16A34A]/85 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(22,163,74,0.65)] backdrop-blur-md transition-all hover:bg-[#16A34A]"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp: +92 311 5999592</span>
            </a>
            <a
              href="tel:+923115999592"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.10] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.18]"
            >
              <Phone className="h-4 w-4 text-[#FFAB91]" />
              <span>Call Helpline</span>
            </a>
            <a
              href="mailto:imran.jamil@changemechanics.pk"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.14] hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>Email Support</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQCard({
  item,
  isOpen,
  onToggle,
  langMode,
}: {
  item: BootcampFAQItem
  isOpen: boolean
  onToggle: () => void
  langMode: LanguageMode
}) {
  return (
    <div
      id={`q${item.id}`}
      className={cn(
        'group relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-300',
        isOpen
          ? 'border-[#FFAB91]/45 bg-white/[0.10] shadow-[0_18px_46px_-16px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.3)]'
          : 'border-white/[0.12] bg-white/[0.05] hover:border-white/25 hover:bg-white/[0.08]'
      )}
    >
      {/* Left accent glow bar when open */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#FFAB91] via-[#FF8A65] to-[#FFAB91]/40 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0'
        )}
      />

      {/* Clickable Card Header */}
      <button
        type="button"
        id={`bootcamp-btn-${item.id}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`bootcamp-panel-${item.id}`}
        className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFAB91]/60 sm:p-6"
      >
        <div className="flex-1 space-y-2.5">
          {/* English Question */}
          {(langMode === 'both' || langMode === 'en') && (
            <h4 className="font-display text-[16.5px] font-semibold leading-snug text-white sm:text-[18px]">
              {item.qEn}
            </h4>
          )}

          {/* Urdu Question */}
          {(langMode === 'both' || langMode === 'ur') && (
            <p
              className="font-urdu text-right text-[17px] font-bold leading-[1.9] text-[#FFAB91] sm:text-[18.5px]"
              dir="rtl"
              lang="ur"
            >
              {item.qUr}
            </p>
          )}
        </div>

        {/* Smooth Rotating Toggle Icon */}
        <span
          className={cn(
            'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
            isOpen
              ? 'rotate-45 border-[#FFAB91]/60 bg-[#FF8A65]/30 text-white shadow-[0_0_16px_-2px_rgba(255,138,101,0.55)]'
              : 'border-white/15 bg-white/[0.07] text-white/75 group-hover:border-white/30 group-hover:bg-white/[0.14] group-hover:text-white'
          )}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>

      {/* Answer Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`bootcamp-panel-${item.id}`}
            role="region"
            aria-labelledby={`bootcamp-btn-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-white/10 px-5 pb-6 pt-4 sm:px-6">
              {/* English Answer */}
              {(langMode === 'both' || langMode === 'en') && (
                <div className="text-left text-[15px] leading-[1.75] text-white/85 sm:text-[15.5px]">
                  <p>{item.aEn}</p>
                </div>
              )}

              {/* Subtle Bilingual Divider */}
              {langMode === 'both' && (
                <div className="flex items-center gap-3 py-1">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-white/15" />
                  <span
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-0.5 font-urdu text-xs text-white/60"
                    dir="rtl"
                    lang="ur"
                  >
                    اردو ترجمہ
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-white/15" />
                </div>
              )}

              {/* Urdu Answer */}
              {(langMode === 'both' || langMode === 'ur') && (
                <div
                  className="font-urdu text-right text-[16px] leading-[2.2] text-white/90 sm:text-[17.5px]"
                  dir="rtl"
                  lang="ur"
                >
                  <p>{item.aUr}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
