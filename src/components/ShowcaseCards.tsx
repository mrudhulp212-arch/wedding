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
      className={`group relative overflow-hidden rounded-xl border p-6 transition-all duration-300 ease-out sm:p-7 ${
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

      <div className="relative mt-4 flex items-start gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f8f6f1]/20 bg-[#f8f6f1]/10 text-[#ead8bc]">
          <Icon name={iconMap[event.id]} size={16} />
        </span>
        <div>
          <p className="text-[10px] font-medium tracking-[0.15em] text-[#d7b67d] uppercase">
            {event.subtitle}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-normal text-[#f8f6f1] sm:text-[27px]">
            {event.title}
          </h3>
          <p className="mt-2.5 text-[13px] leading-relaxed text-[#e1e4d9]">
            {event.description}
          </p>
        </div>
      </div>

      <div className="relative mt-5 border-t border-[#f8f6f1]/15 pt-3.5 pl-12 text-[10px] tracking-[0.13em] text-[#ead8bc] uppercase">
        {event.location}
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
    <div className="relative grid gap-4 pl-5 sm:gap-5 sm:pl-7">
      <div
        aria-hidden="true"
        className="absolute top-6 bottom-6 left-1.5 w-px bg-[#c7cbbb]"
      />
      {events.map((event) => (
        <div key={event.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-8 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-[#f8f6f1] bg-[#a17d53] ring-1 ring-[#c9b59a] sm:-left-[29px]"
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
