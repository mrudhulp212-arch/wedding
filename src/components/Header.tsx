import { Icon } from './Icons'

export default function Header() {
  return (
    <div className="relative z-20">
      <div className="flex min-h-9 flex-nowrap items-center justify-center gap-1.5 bg-[#455344] px-2 py-2 text-[clamp(7.5px,2.1vw,10px)] font-medium tracking-[0.05em] whitespace-nowrap text-[#f6f4ed] uppercase sm:gap-3 sm:px-4 sm:tracking-[0.11em]">
        <span>We’re getting married!</span>
        <span className="inline-flex shrink-0 items-center text-[#c8aa81]">
          <Icon name="sparkle" size={11} />
        </span>
        <span>December 30, 2026 · Kuthuparamba</span>
      </div>

      <header className="flex h-[64px] items-center justify-between gap-4 border-b border-[#e3dfd4] bg-[#f8f6f1]/92 px-4 backdrop-blur-md sm:h-[72px] sm:px-[7%]">
        <a
          href="#home"
          aria-label="Sarang and Harishma, home"
          className="inline-flex items-baseline font-serif text-[32px] leading-none tracking-[-0.07em] text-[#30382e] sm:text-[34px]"
        >
          S
          <span className="px-[3px] text-[0.72em] italic text-[#a17d53]">&amp;</span>
          H
        </a>

        <nav className="hidden items-center gap-7 text-xs tracking-[0.025em] text-[#585c52] md:flex" aria-label="Main navigation">
          <a href="#our-story" className="transition hover:text-[#9c7959]">
            Our families
          </a>
          <a href="#the-date" className="transition hover:text-[#9c7959]">
            The date
          </a>
          <a href="#the-day" className="transition hover:text-[#9c7959]">
            The day
          </a>
          <a href="#travel" className="transition hover:text-[#9c7959]">
            Venue
          </a>
          <a
            href="#rsvp"
            className="inline-flex min-h-[38px] items-center gap-2.5 rounded-md border border-[#485847] bg-[#485847] px-5 py-2.5 text-[11px] font-medium tracking-[0.02em] text-[#f8f6f1] transition hover:border-[#354533] hover:bg-[#354533]"
          >
            Join us
            <span className="text-[#ead8bc]">
              <Icon name="arrow-up-right" size={14} />
            </span>
          </a>
        </nav>

        <a
          href="#rsvp"
          className="inline-flex min-h-9 items-center gap-2 rounded-md border border-[#485847] bg-[#485847] px-4 py-2 text-[11px] font-medium text-[#f8f6f1] transition hover:bg-[#354533] md:hidden"
        >
          Join us
          <span className="text-[#ead8bc]">
            <Icon name="arrow-up-right" size={14} />
          </span>
        </a>
      </header>
    </div>
  )
}
