import { useState } from 'react'
import { Icon } from '../components/Icons'
import { COUPLE, VENUE } from '../data/wedding'

type VenueTab = 'wedding' | 'reception'

function downloadCalendarInvite(): void {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sarang & Harishma Wedding//EN',
    'BEGIN:VEVENT',
    'UID:sarang-harishma-wedding-2026@kuthuparamba',
    'DTSTAMP:20261201T000000Z',
    'DTSTART;TZID=Asia/Kolkata:20261230T110000',
    'DTEND;TZID=Asia/Kolkata:20261230T114500',
    'SUMMARY:Wedding Muhurtham — Sarang P. & Harishma Das M.',
    'DESCRIPTION:Soliciting your blessing and gracious presence. Reception on Dec 29 from 3:00 PM at Madhurima, Kunderipoyil, Mallannur (P.O.). Ph: 8075922981.',
    'LOCATION:City Auditorium, Near Sub Treasury, Kuthuparamba, Kerala 670643',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'sarang-harishma-wedding.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export default function VenueFooterSection() {
  const [selectedVenue, setSelectedVenue] = useState<VenueTab>('reception')
  const isReception = selectedVenue === 'reception'

  return (
    <>
      <section id="travel" className="bg-[#f8f6f1]/82 pt-4 pb-16 backdrop-blur-[2px] sm:pb-24">
        <div
          data-reveal
          className="mx-auto grid w-[92%] max-w-[1120px] overflow-hidden rounded-xl border border-[#deded3] bg-[#eeece4] sm:w-[90%] lg:w-[calc(100%-8rem)] lg:max-w-none lg:grid-cols-[1.25fr_1fr] xl:w-[calc(100%-10rem)]"
        >
          <div className="m-2 flex flex-col overflow-hidden rounded-lg border border-[#e1ded5] bg-[#f3f1eb] sm:m-3">
            <iframe
              key={selectedVenue}
              className="h-[240px] w-full flex-1 border-0 sm:h-[340px] lg:h-[420px]"
              title={
                isReception
                  ? 'Groom’s Residence Madhurima location'
                  : 'City Auditorium, Kuthuparamba location'
              }
              src={isReception ? VENUE.receptionMapEmbedUrl : VENUE.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <span className="flex items-start gap-2 bg-[#f1f2eb] px-3.5 py-2.5 text-[11px] leading-snug text-[#485847] sm:items-center sm:px-4 sm:py-3">
              <Icon name="pin" size={14} className="mt-0.5 shrink-0 sm:mt-0" />
              <span>
                {isReception
                  ? `${VENUE.receptionName} · ${VENUE.receptionAddress}`
                  : VENUE.name}
              </span>
            </span>
          </div>

          <div className="flex flex-col justify-center px-4 py-6 sm:px-9 sm:py-10">
            <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.15em] text-[#8a897d] uppercase">
              <span className="h-px w-7 bg-[#a48869]" />
              The venues
            </div>

            <div
              role="tablist"
              aria-label="Select event venue"
              className="mt-4 grid w-full grid-cols-2 gap-1.5 rounded-full border border-[#d6d3c7] bg-[#f8f6f1] p-1 sm:inline-flex sm:w-fit"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isReception}
                onClick={() => setSelectedVenue('reception')}
                className={`cursor-pointer rounded-full px-3 py-2 text-center text-[11px] font-medium transition sm:px-3.5 sm:py-1.5 ${
                  isReception
                    ? 'bg-[#485847] text-[#fffefa] shadow-xs'
                    : 'text-[#5c6156] hover:text-[#30382e]'
                }`}
              >
                Dec 29 · Reception
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isReception}
                onClick={() => setSelectedVenue('wedding')}
                className={`cursor-pointer rounded-full px-3 py-2 text-center text-[11px] font-medium transition sm:px-3.5 sm:py-1.5 ${
                  !isReception
                    ? 'bg-[#485847] text-[#fffefa] shadow-xs'
                    : 'text-[#5c6156] hover:text-[#30382e]'
                }`}
              >
                Dec 30 · Wedding
              </button>
            </div>

            <h2 className="mt-4 font-serif text-[34px] font-normal leading-[1.12] text-[#30382e] sm:text-[42px]">
              Find <em className="italic text-[#7e896f]">the venue.</em>
            </h2>

            {isReception ? (
              <>
                <p className="mt-4 font-serif text-lg leading-[1.7] text-[#485847]">
                  {VENUE.receptionName}
                  <br />
                  {VENUE.receptionAddress}
                  <br />
                  Ph: {VENUE.phone}
                </p>

                <p className="mt-3 text-[13px] leading-[1.85] text-[#6f7268]">
                  Join us for the marriage reception on {VENUE.receptionTime}. Use the map or
                  open directions to reach ‘Madhurima’.
                </p>
              </>
            ) : (
              <>
                <p className="mt-4 font-serif text-lg leading-[1.7] text-[#485847]">
                  {VENUE.name}
                  <br />
                  {VENUE.landmark}
                  <br />
                  {VENUE.pin}
                </p>

                <p className="mt-3 text-[13px] leading-[1.85] text-[#6f7268]">
                  Wedding ceremony on Wednesday, December 30, 2026 (Muhurtham: 11:00 AM – 11:45
                  AM). Ph: {VENUE.phone}.
                </p>
              </>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={isReception ? VENUE.receptionDirectionsUrl : VENUE.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="group/dir inline-flex w-full min-h-[44px] items-center justify-between gap-3 rounded-full border border-[#485847] bg-[#485847] py-1.5 pr-4 pl-1.5 text-xs font-medium text-[#fffefa] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#354533] sm:w-auto sm:justify-center"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ead8bc]/18 text-[#ead3a7]">
                    <Icon name="pin" size={14} />
                  </span>
                  <span>{isReception ? 'Reception Directions' : 'Wedding Directions'}</span>
                </span>
                <Icon
                  name="arrow-up-right"
                  size={14}
                  className="text-[#ead3a7] transition-transform duration-200 group-hover/dir:translate-x-0.5 group-hover/dir:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="rsvp"
        className="relative flex items-center justify-center overflow-hidden border-t border-[#d9d7cd] bg-[#f8f6f1]/84 px-[7%] py-20 text-center backdrop-blur-[2px] sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[22%] left-[-4%] text-[160px] leading-none text-[#848e75]/12 sm:left-[9%] sm:text-[260px]"
        >
          <Icon name="sparkle" size="1em" />
        </div>

        <div data-reveal className="relative z-10 max-w-[490px] md:max-w-[680px]">
          <div className="flex items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.15em] text-[#8a897d] uppercase">
            <span className="h-px w-7 bg-[#a48869]" />
            You are warmly invited
          </div>

          <h2 className="mt-5 font-serif text-[clamp(40px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.045em] text-[#30382e]">
            Come share
            <br />
            <em className="italic text-[#7e896f]">our happiness.</em>
          </h2>

          <p className="mx-auto mt-5 max-w-[400px] text-sm leading-[1.9] text-[#77796e]">
            Mr. Sukumaran Mammali &amp; Mrs. Sheeja solicit your blessing and gracious presence with
            family on the occasion of the wedding of their son.
          </p>

          <p className="mt-4 font-serif text-[27px] text-[#485847]">
            {COUPLE.groomFull} &amp; {COUPLE.brideFull}
          </p>

          <p className="mt-3 text-[13px] leading-[1.9] text-[#4f544c]">
            Wednesday, December 30, 2026 · Muhurtham: 11:00 AM – 11:45 AM
            <br />
            {VENUE.name}
            <br />
            Reception: Tuesday, December 29, 2026 from 3:00 PM at ‘Madhurima’
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={downloadCalendarInvite}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-3 rounded-full bg-[#485847] px-6 text-xs font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#374536]"
            >
              Add to Calendar
              <span className="text-[#dac3a4]">
                <Icon name="calendar" size={16} />
              </span>
            </button>

            <a
              href={VENUE.receptionDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="group/rmap inline-flex min-h-[46px] items-center justify-between gap-2.5 rounded-full border border-[#485847]/30 bg-[#eeece4] py-1.5 pr-4 pl-1.5 text-xs font-medium text-[#30382e] transition hover:-translate-y-0.5 hover:border-[#485847] sm:justify-center"
            >
              <span className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#485847]/10 text-[#9c7959]">
                  <Icon name="pin" size={14} />
                </span>
                <span>Reception Map</span>
              </span>
              <Icon
                name="arrow-up-right"
                size={13}
                className="text-[#9c7959] transition-transform duration-200 group-hover/rmap:translate-x-0.5 group-hover/rmap:-translate-y-0.5"
              />
            </a>

            <a
              href={VENUE.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="group/wmap inline-flex min-h-[46px] items-center justify-between gap-2.5 rounded-full border border-[#485847]/30 bg-[#eeece4] py-1.5 pr-4 pl-1.5 text-xs font-medium text-[#30382e] transition hover:-translate-y-0.5 hover:border-[#485847] sm:justify-center"
            >
              <span className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#485847]/10 text-[#9c7959]">
                  <Icon name="pin" size={14} />
                </span>
                <span>Wedding Map</span>
              </span>
              <Icon
                name="arrow-up-right"
                size={13}
                className="text-[#9c7959] transition-transform duration-200 group-hover/wmap:translate-x-0.5 group-hover/wmap:-translate-y-0.5"
              />
            </a>
          </div>

          <p className="mt-6 font-serif text-sm italic text-[#77796e]">{COUPLE.compliments}</p>
        </div>

        <div className="absolute right-[7%] bottom-7 hidden text-right text-[8px] leading-[1.9] tracking-[0.17em] text-[#aaa99e] uppercase sm:block">
          December 30
          <br />
          Two Thousand Twenty-Six
        </div>
      </section>

      <footer className="relative z-10 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-t border-[#64715d] bg-[#455344] px-5 py-3.5 pr-16 text-[#e1e4d9] md:grid-cols-[auto_minmax(0,1fr)_auto] md:px-10 md:pr-20 lg:px-16 lg:pr-24 xl:px-20">
        <a
          href="#home"
          className="font-serif text-2xl leading-none tracking-[-0.07em] text-[#f8f6f1]"
        >
          S<span className="px-0.5 text-[0.78em] italic text-[#d7b67d]">&amp;</span>H
        </a>

        <span className="col-span-2 text-center text-[10px] leading-snug text-[#cbd0c3] md:col-span-1 md:text-[11px] md:text-[#e1e4d9]">
          {COUPLE.compliments}
        </span>

        <span className="col-start-2 row-start-1 flex items-center justify-end gap-2 text-[9px] tracking-[0.06em] md:col-start-3 md:text-[10px]">
          <time dateTime="2026-12-30">30.12.26</time>
          <span className="text-[#d7b67d]" aria-hidden="true">
            <Icon name="sparkle" size={12} />
          </span>
          <span className="uppercase">Kuthuparamba</span>
        </span>
      </footer>
    </>
  )
}
