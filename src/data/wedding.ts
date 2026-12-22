import type { FamilyDetail, WeddingEvent } from '../types/wedding'

export const WEDDING_DATE_ISO = '2026-12-30T11:00:00+05:30'
export const WEDDING_END_ISO = '2026-12-30T11:45:00+05:30'

export const COUPLE = {
  groomShort: 'Sarang',
  brideShort: 'Harishma',
  groomFull: 'Sarang P.',
  brideFull: 'Harishma Das M.',
  monogram: 'S & H',
  compliments: 'Best compliments from Mrudhul, Family and Friends.',
} as const

export const FAMILIES: FamilyDetail[] = [
  {
    role: 'Groom',
    fullName: 'Sarang P.',
    parents: 'S/o Mr. Sukumaran Mammali & Mrs. Sheeja',
    residence: '‘Madhurima’',
    address: 'Kunderipoyil, Mallannur (P.O.)',
    phone: '8075922981',
  },
  {
    role: 'Bride',
    fullName: 'Harishma Das M.',
    parents: 'D/o Mr. Haridasan & Mrs. Sreeja',
    residence: '‘Kuyyalvelicham’',
    address: 'Kuniyil Paalam, Naravoor, Kuthuparamba',
  },
]

export const VENUE = {
  name: 'City Auditorium, Kuthuparamba',
  landmark: 'Near Sub Treasury, Kuthuparamba',
  pin: '670643',
  phone: '8075922981',
  receptionName: 'Groom’s Residence ‘Madhurima’',
  receptionAddress: 'Kunderipoyil, Mallannur (P.O.)',
  receptionTime: 'Tuesday, December 29, 2026 · From 3:00 PM onwards',
  receptionNote:
    'Marriage reception on December 29 from 3:00 PM at Groom’s residence ‘Madhurima’, Kunderipoyil, Mallannur (P.O.).',
  receptionMapEmbedUrl:
    'https://www.google.com/maps?q=11.8783936,75.6352164&z=17&t=m&output=embed',
  receptionDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=11.8783936,75.6352164',
  mapEmbedUrl:
    'https://www.google.com/maps?q=City+Auditorium+Kuthuparamba+near+Sub+Treasury+Kerala+670643&z=16&t=m&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=City+Auditorium+Kuthuparamba+near+Sub+Treasury+Kerala+670643',
} as const

export const EVENTS: WeddingEvent[] = [
  {
    id: 'reception',
    badgeDate: 'TUE · DEC 29',
    time: '3:00',
    period: 'PM ONWARDS',
    title: 'Marriage Reception',
    subtitle: 'Evening of Warmth & Fellowship',
    description:
      'Join us for the marriage reception on Tuesday, December 29, 2026, from 3:00 PM onwards as both families gather in celebration.',
    location: 'Groom’s Residence ‘Madhurima’, Kunderipoyil, Mallannur (P.O.)',
    directionsUrl: VENUE.receptionDirectionsUrl,
  },
  {
    id: 'muhurtham',
    badgeDate: 'WED · DEC 30',
    time: '11:00 – 11:45',
    period: 'AM',
    title: 'Wedding Muhurtham',
    subtitle: 'The Sacred Ceremony',
    description:
      'The auspicious wedding muhurtham of Sarang P. and Harishma Das M. on Wednesday, December 30, 2026, seeking your blessings and gracious presence.',
    location: 'City Auditorium, Kuthuparamba',
    directionsUrl: VENUE.directionsUrl,
    featured: true,
  },
  {
    id: 'venue',
    badgeDate: 'KUTHUPARAMBA',
    time: '670643',
    period: 'KERALA',
    title: 'Hospitality & Directions',
    subtitle: 'Near Sub Treasury',
    description:
      'Hosted at City Auditorium near Sub Treasury in Kuthuparamba. For travel assistance or enquiries, reach the groom’s residence on Ph: 8075922981.',
    location: 'Ph: 8075922981 · Mallannur & Kuthuparamba',
  },
]
