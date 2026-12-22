export type EventId = 'reception' | 'muhurtham' | 'venue'

export interface WeddingEvent {
  id: EventId
  badgeDate: string
  time: string
  period: string
  title: string
  subtitle: string
  description: string
  location: string
  directionsUrl?: string
  featured?: boolean
}

export interface FamilyDetail {
  role: string
  fullName: string
  parents: string
  residence: string
  address: string
  phone?: string
}

export interface CountdownState {
  days: number
  hours: number
  minutes: number
  seconds: number
}
