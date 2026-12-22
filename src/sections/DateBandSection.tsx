import Countdown from '../components/Countdown'

export default function DateBandSection() {
  return (
    <section
      id="the-date"
      aria-label="Wedding date"
      className="relative mx-3 flex min-h-[380px] items-center justify-center overflow-hidden rounded-xl bg-[#27382e]/90 text-center text-white sm:mx-6 sm:min-h-[420px] lg:mx-0 lg:rounded-none"
    >
      <div
        role="img"
        aria-label="Wedding date and countdown"
        className="pointer-events-none absolute inset-0 bg-cover bg-[center_52%] opacity-30"
        style={{ backgroundImage: "url('/wedding-hero.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#1e3029]/75"
      />

      <div data-reveal className="relative z-10 w-full px-6 py-12 sm:py-14">
        <span className="block text-[10px] font-semibold tracking-[0.19em] text-[#ded0bb] uppercase">
          The date is set
        </span>
        <h2 className="mt-4 font-serif text-[clamp(36px,5vw,60px)] font-normal tracking-[-0.03em]">
          December <em className="italic text-[#e3cfb4]">30</em>, 2026
        </h2>
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3 text-[9px] tracking-[0.15em] text-white/85 uppercase sm:text-[10px] sm:tracking-[0.18em]">
          <span className="hidden h-px w-7 bg-[#d0b28c] sm:inline-block" />
          <span>Wednesday · Muhurtham 11:00 – 11:45 AM · Kuthuparamba</span>
          <span className="hidden h-px w-7 bg-[#d0b28c] sm:inline-block" />
        </div>

        <div className="mt-8">
          <Countdown />
        </div>
      </div>
    </section>
  )
}
