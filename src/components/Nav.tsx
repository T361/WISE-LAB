import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { NAV_LINKS, PROGRAMS_DROPDOWN, ABOUT_US_DROPDOWN, HAPPENINGS_DROPDOWN } from '@/lib/nav'
import { cn } from '@/lib/utils'

export function Nav() {
  const { pathname } = useLocation()
  const progressRef = useRef<HTMLDivElement>(null)

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [programsOpen, setProgramsOpen] = useState(false)
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false)
  const [aboutUsOpen, setAboutUsOpen] = useState(false)
  const [mobileAboutUsOpen, setMobileAboutUsOpen] = useState(false)
  const [happeningsOpen, setHappeningsOpen] = useState(false)
  const [mobileHappeningsOpen, setMobileHappeningsOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const programsRef = useRef<HTMLDivElement>(null)
  const aboutUsRef = useRef<HTMLDivElement>(null)
  const happeningsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.scrollingElement || document.documentElement
      const y = window.scrollY || doc.scrollTop || document.body.scrollTop
      const max = Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
      if (progressRef.current) progressRef.current.style.opacity = p > 0 ? '1' : '0'
      setScrolled(y > 72)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    document.addEventListener('scroll', schedule, { passive: true, capture: true })
    window.addEventListener('resize', schedule)
    const interval = window.setInterval(schedule, 200)
    const ro = new ResizeObserver(schedule)
    ro.observe(document.body)
    return () => {
      window.removeEventListener('scroll', schedule)
      document.removeEventListener('scroll', schedule, true)
      window.clearInterval(interval)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [pathname])

  // Close dropdowns and mobile drawer when navigating to a new route
  useEffect(() => {
    setProgramsOpen(false)
    setAboutUsOpen(false)
    setHappeningsOpen(false)
    setMenuOpen(false)
  }, [pathname])

  // Close programs dropdown on outside click
  useEffect(() => {
    if (!programsOpen) return
    const handler = (e: MouseEvent) => {
      if (programsRef.current && !programsRef.current.contains(e.target as Node)) {
        setProgramsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [programsOpen])

  // Close happenings dropdown on outside click
  useEffect(() => {
    if (!happeningsOpen) return
    const handler = (e: MouseEvent) => {
      if (happeningsRef.current && !happeningsRef.current.contains(e.target as Node)) {
        setHappeningsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [happeningsOpen])

  // Close About Us dropdown on outside click
  useEffect(() => {
    if (!aboutUsOpen) return
    const handler = (e: MouseEvent) => {
      if (aboutUsRef.current && !aboutUsRef.current.contains(e.target as Node)) {
        setAboutUsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [aboutUsOpen])

  // Drawer: lock page scroll, close on Escape, move focus into panel.
  useEffect(() => {
    if (!menuOpen) return
    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      root.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  const lightText = true

  /** True if this nav link's page-route matches the current pathname */
  function isActivePage(href: string | null) {
    if (!href || href === '/') return false
    return pathname.startsWith(href)
  }

  return (
    <header
      className={cn(
        'relative border-b border-white/20 [transform:translateZ(0)] backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-500 shadow-[0_10px_32px_-8px_rgba(0,0,0,0.45),inset_0_-1px_0_rgba(255,255,255,0.18)]',
        scrolled
          ? 'bg-gradient-to-r from-[#1B101E]/90 via-[#123234]/90 to-[#24131E]/90'
          : 'bg-gradient-to-r from-[#1D1120]/80 via-[#133638]/80 to-[#261420]/80'
      )}
    >
      <nav className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-x-4 px-6 py-2 md:px-10 xl:py-2 2xl:gap-x-6">
        {/* Left: Logo + Nav links */}
        <div className="flex items-center gap-6 xl:gap-10">
          <Link
            to="/"
            aria-label="WISE Lab home"
            className="flex items-center gap-3 shrink-0"
          >
            <img src="/NavBar%20Logo/WISE_white-05.webp" alt="WISE Lab" className="h-[42px] w-auto sm:h-[48px] xl:h-[56px] 2xl:h-[62px] -my-1.5 object-contain origin-left" />
          </Link>

          {/* Desktop links */}
          <div className="hidden xl:flex xl:items-center xl:flex-nowrap xl:gap-x-4 2xl:gap-x-5 mt-1.5">
            <div className="flex flex-nowrap gap-x-4 2xl:gap-x-5">
              {NAV_LINKS.map((l) => {
                // Home — always go to "/"
                if (l.id === 'home') {
                  return (
                    <Link
                      key={l.id}
                      to="/"
                      className={cn(
                        'link-underline whitespace-nowrap px-3 py-1.5 rounded-full text-[13px] 2xl:text-sm font-bold transition-all duration-300',
                        lightText
                          ? 'text-white/85 hover:text-white hover:bg-white/10'
                          : 'text-black hover:text-black hover:bg-black/5',
                        pathname === '/' && !window.location.hash &&
                        (lightText ? 'text-white bg-white/20 shadow-sm' : 'text-black bg-black/10 shadow-sm')
                      )}
                    >
                      {l.label}
                    </Link>
                  )
                }

                // Programs gets a dropdown
                if (l.id === 'programs') {
                  const isProgramsActive =
                    pathname.startsWith('/incubation') ||
                    pathname.startsWith('/micro-entrepreneurship')
                  return (
                    <div key="programs" ref={programsRef} className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          setProgramsOpen((o) => !o)
                          setHappeningsOpen(false)
                          setAboutUsOpen(false)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Escape') setProgramsOpen(false)
                        }}
                        aria-haspopup="true"
                        aria-expanded={programsOpen}
                        className={cn(
                          'inline-flex items-center gap-1 whitespace-nowrap px-3 py-1.5 rounded-full text-[13px] 2xl:text-sm font-bold transition-all duration-300',
                          lightText
                            ? 'text-white/85 hover:text-white hover:bg-white/10'
                            : 'text-black hover:text-black hover:bg-black/5',
                          (isProgramsActive || programsOpen) &&
                          (lightText
                            ? 'text-white bg-white/20 shadow-sm'
                            : 'text-black bg-black/10 shadow-sm')
                        )}
                      >
                        {l.label}
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-200',
                            programsOpen && 'rotate-180'
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {programsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.97 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute left-0 top-full mt-2 z-50 min-w-[210px] rounded-2xl border border-white/25 bg-[#1B1320]/90 p-1.5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]"
                          >
                            {PROGRAMS_DROPDOWN.map((item) => (
                              <Link
                                key={item.href}
                                to={item.href}
                                onClick={() => setProgramsOpen(false)}
                                className={cn(
                                  "block rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-white/10 hover:text-white",
                                  pathname.startsWith(item.href) ? "text-[#FFAB91] bg-white/15 font-semibold" : "text-white/85"
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }

                // About Us gets a dropdown
                if (l.id === 'about-us') {
                  const isAboutUsActive =
                    pathname.startsWith('/behind-the-wings') ||
                    pathname.startsWith('/become-a-mentor') ||
                    pathname.startsWith('/connect')
                  return (
                    <div key="about-us" ref={aboutUsRef} className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          setAboutUsOpen((o) => !o)
                          setProgramsOpen(false)
                          setHappeningsOpen(false)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Escape') setAboutUsOpen(false)
                        }}
                        aria-haspopup="true"
                        aria-expanded={aboutUsOpen}
                        className={cn(
                          'inline-flex items-center gap-1 whitespace-nowrap px-3 py-1.5 rounded-full text-[13px] 2xl:text-sm font-bold transition-all duration-300',
                          lightText
                            ? 'text-white/85 hover:text-white hover:bg-white/10'
                            : 'text-black hover:text-black hover:bg-black/5',
                          (isAboutUsActive || aboutUsOpen) &&
                          (lightText
                            ? 'text-white bg-white/20 shadow-sm'
                            : 'text-black bg-black/10 shadow-sm')
                        )}
                      >
                        {l.label}
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-200',
                            aboutUsOpen && 'rotate-180'
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {aboutUsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.97 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute left-0 top-full mt-2 z-50 min-w-[200px] rounded-2xl border border-white/25 bg-[#1B1320]/90 p-1.5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]"
                          >
                            {ABOUT_US_DROPDOWN.map((item) => (
                              <Link
                                key={item.href}
                                to={item.href}
                                onClick={() => setAboutUsOpen(false)}
                                className={cn(
                                  "block rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-white/10 hover:text-white",
                                  pathname.startsWith(item.href) ? "text-[#FFAB91] bg-white/15 font-semibold" : "text-white/85"
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }

                // Happenings gets a dropdown
                if (l.id === 'happenings') {
                  const isHappeningsActive =
                    pathname.startsWith('/events') ||
                    pathname.startsWith('/blog') ||
                    pathname.startsWith('/happenings')
                  return (
                    <div key="happenings" ref={happeningsRef} className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          setHappeningsOpen((o) => !o)
                          setProgramsOpen(false)
                          setAboutUsOpen(false)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Escape') setHappeningsOpen(false)
                        }}
                        aria-haspopup="true"
                        aria-expanded={happeningsOpen}
                        className={cn(
                          'inline-flex items-center gap-1 whitespace-nowrap px-3 py-1.5 rounded-full text-[13px] 2xl:text-sm font-bold transition-all duration-300',
                          lightText
                            ? 'text-white/85 hover:text-white hover:bg-white/10'
                            : 'text-black hover:text-black hover:bg-black/5',
                          (isHappeningsActive || happeningsOpen) &&
                          (lightText
                            ? 'text-white bg-white/20 shadow-sm'
                            : 'text-black bg-black/10 shadow-sm')
                        )}
                      >
                        {l.label}
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-200',
                            happeningsOpen && 'rotate-180'
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {happeningsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.97 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute left-0 top-full mt-2 z-50 min-w-[190px] rounded-2xl border border-white/25 bg-[#1B1320]/90 p-1.5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.25)]"
                          >
                            {HAPPENINGS_DROPDOWN.map((item) => (
                              <Link
                                key={item.href}
                                to={item.href}
                                onClick={() => setHappeningsOpen(false)}
                                className={cn(
                                  "block rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors hover:bg-white/10 hover:text-white",
                                  pathname.startsWith(item.href) ? "text-[#FFAB91] bg-white/15 font-semibold" : "text-white/85"
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }

                // All other items are now dedicated pages
                const href = l.href as string
                const pageActive = isActivePage(href)
                return (
                  <Link
                    key={l.id}
                    to={href}
                    className={cn(
                      'link-underline whitespace-nowrap px-3 py-1.5 rounded-full text-[13px] 2xl:text-sm font-bold transition-all duration-300',
                      lightText
                        ? 'text-white/85 hover:text-white hover:bg-white/10'
                        : 'text-black hover:text-black hover:bg-black/5',
                      pageActive && (lightText ? 'text-white bg-white/20 shadow-sm' : 'text-black bg-black/10 shadow-sm')
                    )}
                  >
                    {l.label}
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right side: Logos + Mobile / tablet menu trigger */}
        <div className="flex items-center gap-3 sm:gap-4 xl:gap-6">
          <div className="flex items-center gap-2 sm:gap-2.5 xl:gap-3">
            <img src="/NavBar%20Logo/Ministry_White-02.webp" alt="Ministry" className="h-[85px] sm:h-[104px] xl:h-[114px] 2xl:h-[132px] -my-[27px] sm:-my-[33px] xl:-my-[36px] 2xl:-my-[42px] -translate-y-1 w-auto object-contain max-w-none" />
            <div className="w-[1.5px] h-5 sm:h-7 xl:h-9 rounded-full bg-white/30" />
            <img src="/NavBar%20Logo/Ignite_White-01.webp" alt="Ignite" className="h-[67px] sm:h-[82px] xl:h-[89px] 2xl:h-[104px] -my-[18px] sm:-my-[22px] xl:-my-[24px] 2xl:-my-[28px] w-auto object-contain max-w-none" />
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 xl:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer — portalled to <body> */}
      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <div className="xl:hidden">
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={closeMenu}
                className="fixed inset-0 z-[60] bg-[#120A14]/70 backdrop-blur-md"
              />
              <motion.div
                key="panel"
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="WISE Lab navigation"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                className="fixed right-0 top-0 z-[70] flex h-[100dvh] w-[84%] max-w-sm flex-col border-l border-white/25 bg-gradient-to-b from-[#1E1222]/95 via-[#133235]/95 to-[#24131E]/95 text-white backdrop-blur-2xl backdrop-saturate-150 shadow-2xl"
              >
                <div className="flex items-center justify-between px-6 py-4">
                  <img src="/NavBar%20Logo/WISE_white-05.webp" alt="WISE Lab" className="h-20 w-auto object-contain" />
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close menu"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 pb-4">
                  {NAV_LINKS.map((l) => {
                    // Home
                    if (l.id === 'home') {
                      return (
                        <Link
                          key={l.id}
                          to="/"
                          onClick={closeMenu}
                          className={cn(
                            'rounded-xl px-3 py-3 text-[15px] font-medium transition-colors',
                            pathname === '/'
                              ? 'bg-white/15 text-white'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          )}
                        >
                          {l.label}
                        </Link>
                      )
                    }

                    // Programs → accordion in mobile
                    if (l.id === 'programs') {
                      const isProgramsActive =
                        pathname.startsWith('/incubation') ||
                        pathname.startsWith('/micro-entrepreneurship')
                      return (
                        <div key="programs-mobile">
                          <button
                            type="button"
                            onClick={() => setMobileProgramsOpen((o) => !o)}
                            className={cn(
                              'w-full flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors',
                              isProgramsActive || mobileProgramsOpen
                                ? 'bg-white/15 text-white'
                                : 'text-white/80 hover:bg-white/10 hover:text-white'
                            )}
                          >
                            {l.label}
                            <ChevronDown
                              className={cn(
                                'h-4 w-4 transition-transform duration-200 text-white/60',
                                mobileProgramsOpen && 'rotate-180'
                              )}
                            />
                          </button>

                          <AnimatePresence>
                            {mobileProgramsOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <div className="flex flex-col gap-0.5 pl-3 pt-1 pb-1">
                                  {PROGRAMS_DROPDOWN.map((item) => (
                                    <Link
                                      key={item.href}
                                      to={item.href}
                                      onClick={closeMenu}
                                      className={cn(
                                        "block rounded-xl px-3 py-2 text-[14px] font-medium transition-colors hover:bg-white/10",
                                        pathname.startsWith(item.href)
                                          ? "text-[#FFAB91] font-semibold"
                                          : "text-white/80 hover:text-white"
                                      )}
                                    >
                                      {item.label}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    }

                    // About Us → accordion in mobile
                    if (l.id === 'about-us') {
                      const isAboutUsActive =
                        pathname.startsWith('/behind-the-wings') ||
                        pathname.startsWith('/become-a-mentor') ||
                        pathname.startsWith('/connect')
                      return (
                        <div key="about-us-mobile">
                          <button
                            type="button"
                            onClick={() => setMobileAboutUsOpen((o) => !o)}
                            className={cn(
                              'w-full flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors',
                              isAboutUsActive || mobileAboutUsOpen
                                ? 'bg-white/15 text-white'
                                : 'text-white/80 hover:bg-white/10 hover:text-white'
                            )}
                          >
                            {l.label}
                            <ChevronDown
                              className={cn(
                                'h-4 w-4 transition-transform duration-200 text-white/60',
                                mobileAboutUsOpen && 'rotate-180'
                              )}
                            />
                          </button>

                          <AnimatePresence>
                            {mobileAboutUsOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <div className="flex flex-col gap-0.5 pl-3 pt-1 pb-1">
                                  {ABOUT_US_DROPDOWN.map((item) => (
                                    <Link
                                      key={item.href}
                                      to={item.href}
                                      onClick={closeMenu}
                                      className={cn(
                                        "block rounded-xl px-3 py-2 text-[14px] font-medium transition-colors hover:bg-white/10",
                                        pathname.startsWith(item.href)
                                          ? "text-[#FFAB91] font-semibold"
                                          : "text-white/80 hover:text-white"
                                      )}
                                    >
                                      {item.label}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    }

                    // Happenings → accordion in mobile
                    if (l.id === 'happenings') {
                      const isHappeningsActive =
                        pathname.startsWith('/events') ||
                        pathname.startsWith('/blog') ||
                        pathname.startsWith('/happenings')
                      return (
                        <div key="happenings-mobile">
                          <button
                            type="button"
                            onClick={() => setMobileHappeningsOpen((o) => !o)}
                            className={cn(
                              'w-full flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors',
                              isHappeningsActive || mobileHappeningsOpen
                                ? 'bg-white/15 text-white'
                                : 'text-white/80 hover:bg-white/10 hover:text-white'
                            )}
                          >
                            {l.label}
                            <ChevronDown
                              className={cn(
                                'h-4 w-4 transition-transform duration-200 text-white/60',
                                mobileHappeningsOpen && 'rotate-180'
                              )}
                            />
                          </button>

                          <AnimatePresence>
                            {mobileHappeningsOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <div className="flex flex-col gap-0.5 pl-3 pt-1 pb-1">
                                  {HAPPENINGS_DROPDOWN.map((item) => (
                                    <Link
                                      key={item.href}
                                      to={item.href}
                                      onClick={closeMenu}
                                      className={cn(
                                        "block rounded-xl px-3 py-2 text-[14px] font-medium transition-colors hover:bg-white/10",
                                        pathname.startsWith(item.href)
                                          ? "text-[#FFAB91] font-semibold"
                                          : "text-white/80 hover:text-white"
                                      )}
                                    >
                                      {item.label}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    }

                    // Page-based links
                    const href = l.href as string
                    const pageActive = isActivePage(href)
                    return (
                      <Link
                        key={l.id}
                        to={href}
                        onClick={closeMenu}
                        className={cn(
                          'rounded-xl px-3 py-3 text-[15px] font-medium transition-colors',
                          pageActive
                            ? 'bg-white/15 text-white'
                            : 'text-white/80 hover:bg-white/10 hover:text-white'
                        )}
                      >
                        {l.label}
                      </Link>
                    )
                  })}
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
      {createPortal(
        <div
          ref={progressRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
          className="pointer-events-none fixed top-0 left-0 right-0 z-[100] h-[4px] origin-left will-change-transform bg-gradient-to-r from-[#5EEAD4] via-[#38BDF8] to-[#FFAB91]"
        />,
        document.body
      )}
    </header>
  )
}
