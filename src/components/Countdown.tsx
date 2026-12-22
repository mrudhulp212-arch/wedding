import { useEffect, useState } from 'react'
import { WEDDING_DATE_ISO } from '../data/wedding'
import type { CountdownState } from '../types/wedding'

const targetTime = new Date(WEDDING_DATE_ISO).getTime()

function getTimeRemaining(): CountdownState {
  const difference = Math.max(0, targetTime - Date.now())
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

interface CountdownProps {
  compact?: boolean
}

export default function Countdown({ compact = false }: CountdownProps) {
  const [remaining, setRemaining] = useState<CountdownState>(getTimeRemaining)

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getTimeRemaining()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const units: Array<[string, number]> = [
    ['days', remaining.days],
    ['hours', remaining.hours],
    ['minutes', remaining.minutes],
    ['seconds', remaining.seconds],
  ]

  return (
    <div
      className="mx-auto flex w-full max-w-[340px] justify-center sm:max-w-none"
      aria-label="Time until the wedding"
    >
      {units.map(([label, value], index) => (
        <div
          key={label}
          className={`flex flex-col items-center ${
            compact
              ? 'w-1/4 min-w-[54px] px-1.5 sm:w-20 sm:px-3.5'
              : 'w-1/4 px-1.5 sm:w-auto sm:min-w-[98px] sm:px-6'
          } ${
            index < units.length - 1 ? 'border-r border-[#ead8bc]/25' : ''
          }`}
        >
          <span
            className={`font-serif tabular-nums leading-tight ${
              compact ? 'text-2xl sm:text-[28px]' : 'text-3xl sm:text-4xl'
            }`}
          >
            {String(value).padStart(2, '0')}
          </span>
          <span className="mt-1.5 text-[8px] tracking-[0.14em] text-[#f8f6f1]/75 uppercase sm:text-[9px]">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}
