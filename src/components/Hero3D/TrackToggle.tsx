import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTrack, type Track } from '@/lib/useTrackState'
import { cn } from '@/lib/utils'
import { ArrowUpRight, Rocket, Sprout } from 'lucide-react'

interface Option {
  id: Exclude<Track, 'neutral'>
  index: string
  kicker: string
  title: string
  lead: string
  primary: string
  soft: string
  ink: string
  Icon: typeof Rocket
}

const OPTIONS: Option[] = [
  {
    id: 'founder',
    index: '01',
    kicker: 'Startup Incubation',
    title: 'Incubation',
    lead: 'A structured six-month programme for women-led, technology-enabled startups ready to validate, strengthen, launch, or scale.',
    primary: '#5EEAD4',
    soft: 'rgba(44,122,112,0.28)',
    ink: '#CCFBF1',
    Icon: Rocket,
  },
  {
    id: 'enterprise',
    index: '02',
    kicker: 'MSME Training',
    title: 'Micro-Entrepreneurship',
    lead: 'A nationwide capacity-building programme for women running micro, small, home-based, or early-stage businesses.',
    primary: '#FFAB91',
    soft: 'rgba(255,138,101,0.24)',
    ink: '#FFE4D6',
    Icon: Sprout,
  },
]

export function TrackToggle({ className }: { className?: string }) {
  const { track, setTrack } = useTrack()
  const [pinnedTrack, setPinnedTrack] = useState<Track>('neutral')

  const handleMouseEnter = (id: Exclude<Track, 'neutral'>) => {
    setTrack(id)
  }

  const handleMouseLeaveContainer = () => {
    setTrack(pinnedTrack)
  }

  const handleClick = (id: Exclude<Track, 'neutral'>) => {
    const next = pinnedTrack === id ? 'neutral' : id
    setPinnedTrack(next)
    setTrack(next)
  }

  return (
    <div
      className={cn('flex w-full flex-col gap-3 sm:flex-row', className)}
      role="group"
      aria-label="Select track"
      onMouseLeave={handleMouseLeaveContainer}
    >
      {OPTIONS.map((opt) => {
        const active = track === opt.id
        return (
          <motion.button
            key={opt.id}
            type="button"
            onClick={() => handleClick(opt.id)}
            onMouseEnter={() => handleMouseEnter(opt.id)}
            onFocus={() => handleMouseEnter(opt.id)}
            onBlur={handleMouseLeaveContainer}
            aria-pressed={active}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className={cn(
              'group relative flex-1 overflow-hidden rounded-2xl border px-5 py-4 text-left backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-500',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent'
            )}
            style={{
              borderColor: active ? opt.primary : 'rgba(255,255,255,0.25)',
              background: active ? opt.soft : 'rgba(255,255,255,0.09)',
              boxShadow: active
                ? `0 18px 44px -18px ${opt.primary}, inset 0 1px 0 rgba(255,255,255,0.35)`
                : '0 16px 40px -14px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
            }}
          >
            {/* active accent bar */}
            <span
              className="absolute left-0 top-0 h-full w-[3px] origin-top transition-transform duration-500"
              style={{
                background: opt.primary,
                transform: active ? 'scaleY(1)' : 'scaleY(0)',
              }}
            />
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-500"
                style={{
                  background: active ? opt.primary : 'rgba(255,255,255,0.14)',
                  color: active ? '#132425' : opt.ink,
                }}
              >
                <opt.Icon className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono text-[11px] font-semibold tracking-widest"
                    style={{ color: opt.primary }}
                  >
                    {opt.index}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                    {opt.kicker}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span
                    className="font-display text-lg font-semibold leading-tight"
                    style={{ color: active ? opt.ink : '#FFFFFF' }}
                  >
                    {opt.title}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: opt.primary, opacity: active ? 1 : 0.7 }}
                  />
                </div>
                <p className="mt-0.5 text-[13px] text-white/75">
                  {opt.lead}
                </p>
              </div>
            </div>
          </motion.button>
        )
      })}
    </div>
  )
}
