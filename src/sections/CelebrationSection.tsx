import ShowcaseCards from '../components/ShowcaseCards'
import { EVENTS } from '../data/wedding'
import type { EventId } from '../types/wedding'

interface CelebrationSectionProps {
  reducedMotion: boolean
  onHoverEvent: (id: EventId | null) => void
}

export default function CelebrationSection({
  reducedMotion,
  onHoverEvent,
}: CelebrationSectionProps) {
  return (
    <section
      aria-labelledby="celebration-heading"
      className="relative bg-[#f8f6f1]/78 py-20 backdrop-blur-[2px] sm:py-28"
    >
      <span id="the-day" className="absolute -top-6 left-0 h-px w-px" aria-hidden="true" />

      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 sm:px-[7%] md:max-w-none md:px-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:px-16 xl:px-20">
        <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#8a897d] uppercase">
            <span className="h-px w-7 bg-[#a48869]" />
            The celebration
          </div>

          <h2
            id="celebration-heading"
            className="mt-6 font-serif text-[clamp(42px,5vw,64px)] font-normal leading-[1.08] tracking-[-0.045em] text-[#30382e]"
          >
            Two days to
            <br />
            <em className="italic text-[#7e896f]">celebrate.</em>
          </h2>

          <p className="mt-5 max-w-[320px] text-sm leading-[1.85] text-[#77796e]">
            Join us for the marriage reception on Tuesday at ‘Madhurima’ and the wedding
            muhurtham on Wednesday at City Auditorium, Kuthuparamba.
          </p>

          <p className="mt-4 text-[11px] tracking-[0.06em] text-[#9c7959]">
            Hover over each milestone to spotlight the 3D rings &amp; mandap halo.
          </p>
        </div>

        <ShowcaseCards
          events={EVENTS}
          reducedMotion={reducedMotion}
          onHoverEvent={onHoverEvent}
        />
      </div>
    </section>
  )
}
