import { motion } from 'framer-motion'
import { Hero3D } from '@/components/Hero3D'
import { TrackToggle } from '@/components/Hero3D/TrackToggle'
import { useTrack, useIsDesktop } from '@/lib/useTrackState'
import { TRACK_THEME } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function Hero() {
  const { track } = useTrack()
  const dark = false
  // Gate mounting, not just CSS visibility — a `hidden` element still loads
  // the three.js chunk and runs its render loop off-screen on mobile, which
  // is exactly the slow-phone loading complaint this was meant to fix.
  const isDesktop = useIsDesktop()
  // English-only: figure always on the right, text on the left.
  const rtl = false

  // Split on spaces so the line-reveal animation works for each word
  const words = ['WISE', 'Verticals']

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[64svh] flex-col overflow-hidden"
    >
      {/* Transparent backdrop so the Home page glassmorphic orbs and grid show through */}
      <div className="absolute inset-0 -z-10" />
      {/* removed accent glow and grain to keep the background pure white */}

      {/* 3D figure — occupies the side opposite the text on desktop; not
          mounted at all on mobile (not just hidden) where the particle
          silhouette killed text contrast and the render loop wasted battery */}
      {isDesktop && (
        <div
          className={cn('absolute inset-0', rtl ? 'lg:right-[42%]' : 'lg:left-[42%]')}
        >
          <Hero3D />
        </div>
      )}

      <div className="container-wise relative z-10 flex flex-1 flex-col justify-center pt-8 pb-8 md:pt-10 md:pb-12 lg:items-start">
        <div className="max-w-xl -translate-y-4 md:-translate-y-8">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="eyebrow theme-shift inline-flex rounded-full border border-[#5EEAD4]/30 bg-[#2C7A70]/30 px-3.5 py-1 backdrop-blur-md"
            style={{ color: dark ? TRACK_THEME[track].accent : '#99F6E4' }}
          >
            Women Innovation & Startup Empowerment Lab
          </motion.p>

          <h1
            className="mt-5 font-display text-[clamp(2.5rem,7vw,4.2rem)] font-bold leading-[0.98] theme-shift"
            style={{ color: dark ? 'var(--track-ink)' : '#FFFFFF' }}
          >
            {words.map((w, i) => (
              <span key={i} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  style={{ color: w === 'WISE' ? '#E9D5FF' : undefined }}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.6 + i * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-md text-lg leading-relaxed theme-shift"
            style={{ color: dark ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.82)' }}
          >
            Where women-led ideas move from quiet potential to visible enterprise.
          </motion.p>

          {/* Track selectors — the centerpiece interaction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <TrackToggle />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
