import { useState } from 'react'
import { Icon, type IconName } from './Icons'
import type { EventId, WeddingEvent } from '../types/wedding'

interface ShowcaseCardsProps {
  events: WeddingEvent[]
  reducedMotion: boolean
  onHoverEvent: (id: EventId | null) => void
}

const iconMap: Record<EventId, IconName> = {
  reception: 'calendar',
  muhurtham: 'clock',
  venue: 'pin',
}

interface TiltCardProps {
  event: WeddingEvent
  reducedMotion: boolean
  onHoverEvent: (id: EventId | null) => void
}

function TiltEventCard({ event, reducedMotion, onHoverEvent }: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 8,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  const handleLeave = () => {
    onHoverEvent(null)
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
  }

  return (
    <article
      data-reveal
      onPointerEnter={() => onHoverEvent(event.id)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
                tilt.active ? '-4px' : '0px'
              })`,
            }
      }
      className={`group relative overflow-hidden rounded-xl border p-5 transition-all duration-300 ease-out sm:p-7 ${
        event.featured
          ? 'border-[#d7b67d]/50 bg-[#485847]/95 text-[#f8f6f1] shadow-[0_14px_34px_rgba(23,39,31,0.22)]'
          : 'border-[#485847]/80 bg-[#3c4b3b]/92 text-[#f8f6f1] shadow-[0_10px_28px_rgba(23,39,31,0.16)]'
      } hover:border-[#d7b67d]/80 hover:shadow-[0_22px_44px_rgba(23,39,31,0.28)]`}
    >
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(234, 211, 167, 0.18), transparent 70%)`,
          }}
        />
      )}

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-baseline gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#ead8bc] uppercase">
          <span>{event.badgeDate}</span>
          <span aria-hidden="true" className="text-[#c8aa81]">
            ·
          </span>
          <span>{event.time}</span>
          <small className="text-[10px] font-normal text-[#ead8bc]/80">{event.period}</small>
        </span>

        {event.featured && (
          <span className="rounded-full border border-[#ead8bc]/35 bg-[#ead8bc]/10 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#ead8bc] uppercase">
            Muhurtham
          </span>
        )}
      </div>

      <div className="relative mt-4 flex items-start gap-3 sm:gap-3.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#f8f6f1]/20 bg-[#f8f6f1]/10 text-[#ead8bc] sm:h-9 sm:w-9">
          <Icon name={iconMap[event.id]} size={15} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium tracking-[0.15em] text-[#d7b67d] uppercase">
            {event.subtitle}
          </p>
          <h3 className="mt-1 font-serif text-[22px] font-normal text-[#f8f6f1] sm:text-[27px]">
            {event.title}
          </h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[#e1e4d9]">
            {event.description}
          </p>
        </div>
      </div>

      <div className="relative mt-5 flex flex-col gap-3 border-t border-[#f8f6f1]/15 pt-3.5 sm:flex-row sm:items-center sm:justify-between sm:pl-[50px]">
        <div className="flex items-start gap-2 text-[10px] leading-relaxed tracking-[0.12em] text-[#ead8bc] uppercase">
          <Icon name="pin" size={13} className="mt-0.5 shrink-0 text-[#d7b67d]" />
          <span className="min-w-0">{event.location}</span>
        </div>

        {event.directionsUrl && (
          <a
            href={event.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="group/map inline-flex w-full shrink-0 items-center justify-between gap-2.5 rounded-full border border-[#d7b67d]/50 bg-[#f8f6f1]/10 py-1.5 pr-3 pl-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#f8f6f1] uppercase backdrop-blur-xs transition-all duration-200 hover:border-[#ead3a7] hover:bg-[#ead3a7] hover:text-[#233228] sm:w-auto sm:justify-center"
          >
            <span className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d7b67d]/25 text-[#ead3a7] transition-colors group-hover/map:bg-[#30382e]/12 group-hover/map:text-[#233228]">
                <Icon name="pin" size={12} />
              </span>
              <span>Open Map</span>
            </span>
            <Icon
              name="arrow-up-right"
              size={12}
              className="text-[#ead3a7] transition-transform duration-200 group-hover/map:translate-x-0.5 group-hover/map:-translate-y-0.5 group-hover/map:text-[#233228]"
            />
          </a>
        )}
      </div>
    </article>
  )
}

export default function ShowcaseCards({
  events,
  reducedMotion,
  onHoverEvent,
}: ShowcaseCardsProps) {
  return (
    <div className="relative grid gap-4 pl-4 sm:gap-5 sm:pl-7">
      <div
        aria-hidden="true"
        className="absolute top-6 bottom-6 left-1 w-px bg-[#c7cbbb] sm:left-1.5"
      />
      {events.map((event) => (
        <div key={event.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-7 -left-[17px] h-2.5 w-2.5 rounded-full border-2 border-[#f8f6f1] bg-[#a17d53] ring-1 ring-[#c9b59a] sm:top-8 sm:-left-[29px]"
          />
          <TiltEventCard
            event={event}
            reducedMotion={reducedMotion}
            onHoverEvent={onHoverEvent}
          />
        </div>
      ))}
    </div>
  )
}
