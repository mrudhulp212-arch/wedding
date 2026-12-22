export type IconName =
  | 'arrow-up-right'
  | 'arrow-down'
  | 'sparkle'
  | 'pin'
  | 'clock'
  | 'calendar'
  | 'heart'

interface IconProps {
  name: IconName
  size?: number | string
  className?: string
}

export function Icon({ name, size = 20, className }: IconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className,
  }

  if (name === 'arrow-up-right') {
    return (
      <svg {...shared}>
        <path d="M6 18 18 6M6 6h12v12" />
      </svg>
    )
  }

  if (name === 'arrow-down') {
    return (
      <svg {...shared}>
        <path d="M12 4v16M5 13l7 7 7-7" />
      </svg>
    )
  }

  if (name === 'sparkle') {
    return (
      <svg {...shared}>
        <path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" />
      </svg>
    )
  }

  if (name === 'pin') {
    return (
      <svg {...shared}>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    )
  }

  if (name === 'clock') {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  }

  if (name === 'calendar') {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 11h18" />
      </svg>
    )
  }

  return (
    <svg {...shared}>
      <path d="M20.8 8.7c0 5.4-8.8 10.3-8.8 10.3S3.2 14.1 3.2 8.7A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.3Z" />
    </svg>
  )
}
