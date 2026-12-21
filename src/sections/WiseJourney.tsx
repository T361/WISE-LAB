import { Link } from 'react-router-dom'
import { Reveal } from '@/components/Reveal'

export function WiseJourney() {
  return (
    <section id="home" className="relative overflow-hidden pt-6 pb-8 md:pt-8 md:pb-10">
      <div className="container-wise relative">
        {/* Intro */}
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-[#5EEAD4]">Journey</p>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.02] text-white">
                From Idea
                <br />
                to Impact
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
                Pakistan's premier platform, exclusively for women-led ideas to find the room, the resources, and the recognition to become enterprises.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-pretty text-lg leading-relaxed text-white/85">
                Women Innovation and Startup Empowerment (WISE) Lab is a national flagship platform supporting women-led startups, entrepreneurs, and MSMEs across Pakistan. Built around the philosophy of transformation, it supports women at the most critical stages of their journey when ideas are still forming, businesses are still finding direction, and founders are ready to move from hidden potential to visible impact.
              </p>
            </Reveal>

            {/* Signature line */}
            <Reveal delay={0.15}>
              <blockquote className="my-12 rounded-2xl border border-white/20 border-l-4 border-l-[#FFAB91] bg-white/[0.08] p-6 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
                <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-snug text-white">
                  She always had the wings.
                  <br />
                  <span className="text-[#FFAB91]">Now she has the space to fly.</span>
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-pretty text-lg leading-relaxed text-white/85">
                Through incubation, MSME training, mentorship, market access, investor readiness, digital enablement, and ecosystem partnerships, WISE Lab helps women transform their ideas into sustainable businesses and their ambition into enterprise.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Vision + Mission */}
        <div className="mt-24 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/25 bg-white/[0.09] p-8 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.32)] transition-all duration-500 hover:border-white/40 hover:bg-white/[0.13] md:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.16] via-transparent to-transparent"
              />
              <div className="absolute right-0 top-0 h-32 w-32 -translate-y-10 translate-x-10 rounded-full bg-[#5EEAD4]/20 blur-2xl transition-transform duration-700 group-hover:translate-x-6" />
              <p className="eyebrow relative" style={{ color: '#5EEAD4' }}>
                Programs
              </p>
              <h3 className="relative mt-3 font-display text-2xl font-semibold text-white">
                Our Vision
              </h3>
              <p className="relative mt-4 leading-relaxed text-white/80">
                To become Pakistan's leading platform exclusively for women-led innovation and enterprise enabling women across the country to transform ideas into sustainable businesses, access the right spaces, and contribute to inclusive digital and economic growth.
              </p>
              <p className="relative mt-5 font-display text-lg font-medium italic text-[#99F6E4]">
                A future where she doesn't wait for opportunity she enters the room & builds it.
              </p>
              <Link
                to="/vision"
                className="link-underline relative mt-5 inline-block text-sm font-semibold text-[#5EEAD4]"
              >
                Read more
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-white/25 bg-white/[0.09] p-8 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.32)] transition-all duration-500 hover:border-white/40 hover:bg-white/[0.13] md:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.16] via-transparent to-transparent"
              />
              <div className="absolute right-0 top-0 h-32 w-32 -translate-y-10 translate-x-10 rounded-full bg-[#FF8A65]/25 blur-2xl transition-transform duration-700 group-hover:translate-x-6" />
              <p className="eyebrow relative" style={{ color: '#FFAB91' }}>
                The WISE Way
              </p>
              <h3 className="relative mt-3 font-display text-2xl font-semibold text-white">
                Our Mission
              </h3>
              <p className="relative mt-4 leading-relaxed text-white/80">
                To empower women entrepreneurs, startups, and MSMEs with structured incubation, practical business training, mentorship, market linkages, investor readiness, digital tools, and ecosystem access from the cocoon stage of potential to the flight stage of enterprise.
              </p>
              <p className="relative mt-5 font-display text-lg font-medium italic text-[#FFD7C8]">
                Nurture the idea. Expand the room. Launch the enterprise.
              </p>
              <Link
                to="/mission"
                className="link-underline relative mt-5 inline-block text-sm font-semibold text-[#FFAB91]"
              >
                Read more
              </Link>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  )
}
