import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ApplicationsClosedModal } from '@/components/ApplicationsClosedModal'
import { useSiteSettings, linkProps } from '@/lib/siteSettings'
import { usePrefersReducedMotion } from '@/lib/useTrackState'

/**
 * Persistent "Apply Now" launcher, fixed bottom-left on public pages.
 * When clicked, notifies visitors that applications for the current cohort
 * are currently closed and guides them to stay updated for the next cycle.
 */

export function ApplyNowButton() {
  const settings = useSiteSettings()
  const reduce = usePrefersReducedMotion()
  const [isOpen, setIsOpen] = useState(false)

  // Close dialog on Escape key press
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Listen for custom event from other components (like PMBanner)
  useEffect(() => {
    const handleOpenModal = () => setIsOpen(true)
    window.addEventListener('open-apply-modal', handleOpenModal)
    return () => window.removeEventListener('open-apply-modal', handleOpenModal)
  }, [])

  // Applications are currently closed — hide the launcher.
  if (!settings.floatingApplyVisible) return null
  return (
    <>
      {/* Wrapper to hold the button and the pulse effect */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.5, type: 'spring', damping: 20, stiffness: 200 }}
        className="fixed bottom-6 left-6 z-[90] flex items-center justify-center"
      >
        {/* Expanding pulsing ring */}
        <div className="absolute inset-0 rounded-full bg-[#6C1D7A] animate-ping opacity-20" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-[-4px] rounded-full border border-[#6C1D7A]/30 animate-pulse" />

        {/* Actual Button */}
        <a
          {...(settings.floatingApplyUrl ? linkProps(settings.floatingApplyUrl) : { href: '#' })}
          onClick={settings.floatingApplyUrl ? undefined : (e) => { e.preventDefault(); setIsOpen(true) }}
          className="relative flex h-12 items-center gap-2 rounded-full bg-[#6C1D7A] px-5 text-white shadow-lg shadow-[#6C1D7A]/30 transition-all hover:-translate-y-1 hover:bg-[#6C1D7A]/90 hover:shadow-xl hover:shadow-[#6C1D7A]/40"
          aria-label="Apply Now"
        >
          <span className="text-sm font-semibold tracking-wide">Apply Now</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>

      <ApplicationsClosedModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
