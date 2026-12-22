import { COUPLE, FAMILIES } from '../data/wedding'

export default function FamiliesSection() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-[#f8f6f1]/78 py-20 backdrop-blur-[2px] sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-[7%] md:max-w-none md:px-10 lg:px-16 xl:px-20">
        <div
          data-reveal
          className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#8a897d] uppercase"
        >
          <span className="h-px w-7 bg-[#a48869]" />
          With the blessings of our families
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-[10%] lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-24">
          <div data-reveal>
            <span className="block text-[10px] font-semibold tracking-[0.19em] text-[#a18a6e] uppercase">
              Cordial invitation
            </span>
            <h2 className="mt-3.5 font-serif text-[clamp(40px,5vw,64px)] font-normal leading-[1.08] tracking-[-0.045em] text-[#30382e]">
              We’re so glad
              <br />
              you’re <em className="italic text-[#7e896f]">here.</em>
            </h2>
            <p className="mt-6 max-w-[380px] text-sm leading-[1.85] text-[#6d7066]">
              Mr. Sukumaran Mammali &amp; Mrs. Sheeja solicit your blessing and gracious presence
              with family on the occasion of the wedding of their son.
            </p>
            <div className="mt-7 font-serif text-[13px] italic text-[#7f8176]">
              With love,{' '}
              <span className="ml-2 text-xl text-[#485847]">
                {COUPLE.groomShort} &amp; {COUPLE.brideShort}
              </span>
            </div>
          </div>

          <div data-reveal className="grid gap-5 self-start">
            {FAMILIES.map((family) => (
              <div
                key={family.fullName}
                className="rounded-xl border border-[#dedbd0] bg-[#fdfbf7]/90 p-6 shadow-[0_6px_22px_rgba(48,56,46,0.04)] backdrop-blur-sm transition hover:border-[#b49a79]"
              >
                <span className="text-[9px] font-semibold tracking-[0.18em] text-[#9c7959] uppercase">
                  {family.role}
                </span>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#30382e]">
                  {family.fullName}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5c6156]">{family.parents}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#75776d]">
                  {family.residence}, {family.address}
                </p>
                {family.phone && (
                  <p className="mt-2 text-xs font-medium tracking-[0.06em] text-[#485847]">
                    Ph: {family.phone}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] -bottom-12 font-serif text-[110px] tracking-[-0.09em] text-[#455344]/[0.05] sm:text-[170px]"
      >
        S <span className="text-[0.65em] italic text-[#9c7959]/35">&amp;</span> H
      </div>
    </section>
  )
}
