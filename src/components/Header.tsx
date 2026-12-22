import { Icon } from './Icons'

const NAV_LINKS = [
  { href: '#our-story', label: 'Families' },
  { href: '#the-date', label: 'The Date' },
  { href: '#the-day', label: 'Celebration' },
  { href: '#travel', label: 'Venues' },
] as const

export default function Header() {
  return (
    <div className="sticky top-0 z-30">
      {/* Top Announcement Ribbon */}
      <div className="flex min-h-8 flex-nowrap items-center justify-center gap-2 border-b border-[#d7b67d]/20 bg-[#2f3d32] px-3 py-1.5 text-[clamp(8px,2.1vw,10px)] font-medium tracking-[0.1em] whitespace-nowrap text-[#f6f4ed]/95 uppercase sm:gap-3 sm:px-4 sm:tracking-[0.14em]">
        <span>We’re getting married</span>
        <span className="inline-flex shrink-0 items-center text-[#d7b67d]">
          <Icon name="sparkle" size={10} />
        </span>
        <span className="text-[#ead8bc]">Dec 30, 2026 · Kuthuparamba</span>
      </div>

      {/* Main Editorial Navbar */}
      <header className="border-b border-[#dcd8cc]/80 bg-[#f8f6f1]/88 backdrop-blur-md shadow-[0_6px_24px_rgba(30,48,41,0.05)]">
        <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-[7%] md:max-w-none md:px-10 lg:px-16 xl:px-20">
          {/* Brand Monogram + Subtle Subtitle */}
          <a
            href="#home"
            aria-label="Sarang and Harishma, home"
            className="group inline-flex items-center gap-3 focus-visible:outline-offset-4"
          >
            <span className="inline-flex items-baseline font-serif text-[28px] leading-none tracking-[-0.07em] text-[#30382e] transition-colors group-hover:text-[#485847] sm:text-[32px]">
              S
              <span className="px-[3px] text-[0.72em] italic text-[#a17d53]">&amp;</span>
              H
            </span>
            <span className="hidden h-5 w-px bg-[#d6d0c0] sm:inline-block" aria-hidden="true" />
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-serif text-[12px] tracking-[0.02em] text-[#30382e]">
                Sarang &amp; Harishma
              </span>
              <span className="text-[9px] font-medium tracking-[0.16em] text-[#9c7959] uppercase">
                Muhurtham · 11:00 AM
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 text-[12px] font-medium tracking-[0.03em] text-[#53584d] md:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors duration-200 hover:text-[#30382e] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#a17d53] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#rsvp"
              className="group/cta inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#485847] bg-[#485847] py-1 pr-3.5 pl-1.5 text-[11px] font-medium tracking-[0.04em] text-[#f8f6f1] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#354533] hover:shadow-sm"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ead8bc]/18 text-[#ead3a7]">
                <Icon name="sparkle" size={11} />
              </span>
              <span>Join us</span>
              <Icon
                name="arrow-up-right"
                size={13}
                className="text-[#ead3a7] transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </a>
          </nav>

          {/* Mobile CTA */}
          <a
            href="#rsvp"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#485847] bg-[#485847] py-1 pr-3 pl-1.5 text-[11px] font-medium tracking-[0.03em] text-[#f8f6f1] shadow-xs transition active:scale-[0.98] md:hidden"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ead8bc]/18 text-[#ead3a7]">
              <Icon name="sparkle" size={10} />
            </span>
            <span>Join us</span>
            <Icon name="arrow-up-right" size={12} className="text-[#ead3a7]" />
          </a>
        </div>
      </header>
    </div>
  )
}
