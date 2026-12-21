import { MotionConfig } from 'framer-motion'
import { TrackProvider } from '@/lib/useTrackState'
import { HappeningsSectionsProvider } from '@/lib/happenings/useSectionPosts'
import { SmoothScroll } from '@/components/SmoothScroll'
import { PMBanner } from '@/components/PMBanner'
import { AnnouncementModal } from '@/components/AnnouncementModal'
import { Hero } from '@/sections/Hero'
import { WiseJourney } from '@/sections/WiseJourney'
import { EnterTheLab } from '@/sections/EnterTheLab'
import { FAQSection } from '@/sections/FAQSection'
import { Footer } from '@/sections/Footer'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TrackProvider>
        <HappeningsSectionsProvider>
          <SmoothScroll>
            <AnnouncementModal />
            <PMBanner />
            <main>
              <Hero />
              <WiseJourney />
              <EnterTheLab />
              <FAQSection />
            </main>
            <Footer />
          </SmoothScroll>
        </HappeningsSectionsProvider>
      </TrackProvider>
    </MotionConfig>
  )
}

export default App
