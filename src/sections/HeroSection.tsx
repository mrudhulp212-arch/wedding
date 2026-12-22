import Countdown from '../components/Countdown'
import { Icon } from '../components/Icons'
import { COUPLE } from '../data/wedding'

interface HeroSectionProps {
  has3D: boolean
}

export default function HeroSection({ has3D }: HeroSectionProps) {
  return (
    <section
      id="home"
      className={`relative flex min-h-[580px] h-[calc(100svh-100px)] flex-col justify-between overflow-hidden text-white sm:h-[calc(100svh-108px)] sm:min-h-[680px] ${
        has3D ? 'bg-transparent' : 'bg-[#17271f]'
      }`}
    >
      {/* Static fallback photo when WebGL is unavailable; subtle left text scrim when 3D is active */}
      {!has3D ? (
        <>
          <div
            role="img"
            aria-label="Sarang and Harishma wedding celebration"
            className="pointer-events-none absolute inset-0 bg-cover bg-[58%_center] opacity-65 sm:bg-[center_45%]"
            style={{ backgroundImage: "url('/wedding-hero.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,29,22,0.82) 0%, rgba(16,29,22,0.45) 55%, rgba(16,29,22,0.18) 100%), linear-gradient(0deg, rgba(16,29,22,0.68), transparent 55%)',
            }}
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16,29,22,0.55) 0%, rgba(16,29,22,0.18) 48%, transparent 80%)',
          }}
        />
      )}

      {/* Top Countdown Pill */}
      <div className="relative z-10 flex justify-center pt-5 sm:pt-8">
        <div className="max-w-[calc(100%-32px)] rounded-2xl border border-[#ead8bc]/25 bg-[#1e3029]/45 px-4 py-3 text-center backdrop-blur-md sm:px-6 sm:py-4">
          <span className="block text-[8px] tracking-[0.16em] text-[#ead8bc] uppercase sm:text-[9px] sm:tracking-[0.18em]">
            Counting down to forever
          </span>
          <div className="mt-2.5">
            <Countdown compact />
          </div>
        </div>
      </div>

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 py-4 sm:px-[7%] sm:py-6 md:max-w-none md:px-10 lg:px-16 xl:px-20">
        <div className="max-w-[520px]">
          <span className="flex items-center gap-3 text-[8px] font-semibold tracking-[0.2em] text-[#e4d8c9] uppercase sm:text-[9px]">
            <span className="h-px w-7 bg-[#d2b488]" />
            Together with our families
          </span>

          <h1 className="mt-4 font-serif text-[clamp(44px,12.5vw,104px)] font-normal leading-[1.01] tracking-[-0.045em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.22)] sm:mt-5">
            {COUPLE.groomShort}{' '}
            <span className="text-[0.65em] italic text-[#d7b67d]">&amp;</span>
            <br />
            <em className="not-italic text-[#ead8bc] sm:italic">{COUPLE.brideShort}</em>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[9px] tracking-[0.12em] text-[#ead8bc] uppercase sm:mt-5 sm:gap-x-3 sm:text-[10px] sm:tracking-[0.18em]">
            <span>30 December 2026</span>
            <span aria-hidden="true">·</span>
            <span>11:00 – 11:45 AM</span>
            <span aria-hidden="true">·</span>
            <span>Kuthuparamba</span>
          </div>

          <p className="mt-4 max-w-[380px] text-[13px] leading-[1.8] text-white/85 sm:mt-5 sm:text-sm sm:leading-[1.85]">
            Soliciting your blessing and gracious presence with family on the occasion of our
            wedding.
          </p>

          <a
            href="#the-day"
            className="mt-6 inline-flex min-h-[44px] items-center gap-5 rounded-full border border-white/65 bg-[#f6f1e7] px-5 text-[11px] font-medium text-[#343b31] shadow-[0_5px_24px_rgba(0,0,0,0.16)] transition hover:-translate-y-0.5 hover:bg-[#fffaf0] sm:mt-7 sm:min-h-[46px] sm:gap-6 sm:px-6"
          >
            Explore the celebration
            <span className="text-[#9c7959]">
              <Icon name="arrow-down" size={18} />
            </span>
          </a>
        </div>
      </div>

      {/* Bottom Caption & Scroll Hint */}
      <div className="relative z-10 flex items-center justify-between px-5 pb-5 text-[8px] tracking-[0.12em] text-white/80 uppercase sm:px-[7%] sm:pb-7 sm:text-[9px] md:px-10 lg:px-16 xl:px-20">
        <div className="flex items-center gap-3 sm:gap-4">
          <span>City Auditorium</span>
          <span className="text-[#c9a77c]" aria-hidden="true">
            ·
          </span>
          <span>Kuthuparamba</span>
        </div>

        <a
          href="#our-story"
          className="hidden items-center gap-2.5 text-[9px] tracking-[0.1em] text-[#f4eee1] transition hover:text-[#ead8bc] sm:inline-flex"
        >
          <span className="relative h-6 w-3.5 rounded-full border border-white/50">
            <span className="absolute top-1.5 left-1/2 h-1.5 w-px -translate-x-1/2 animate-bounce bg-[#ead8bc]" />
          </span>
          Discover our families
        </a>
      </div>
    </section>
  )
}
