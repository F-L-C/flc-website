// Events archive — upcoming + past events spanning 2019–2026.
// Past events include overview + chief guests for the museum-placard layout.

export interface EventItem {
  slug: string
  title: string
  date: string          // ISO yyyy-mm-dd
  year: number
  type: string          // Workshop, Cultural Night, Talk, Film, Competition…
  location: string
  image: string
  overview: string
  chiefGuests: string[]
  upcoming?: boolean
  // Photo set from the event — polaroid gallery on the detail page.
  // Omitted for upcoming events; defaults to [image] on past ones that
  // don't ship a gallery yet.
  gallery?: string[]
  // Optional partnership credit.
  collab?: {
    name: string
    tag: string         // e.g. "Co-presented with", "Hosted by"
    link?: string
  }
  // Fuller writeup for the detail page; falls back to `overview`.
  longDescription?: string
}

// Rotating placeholder images.
const I = [
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1522158637959-30385a09e0da?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=1200&q=80',
]

export const EVENTS: EventItem[] = [
  // ─── Upcoming (2026) ────────────────────────────────────────────────────
  {
    slug: 'nihongo-night-2026',
    title: 'Nihongo Night: Haiku Under Lanterns',
    date: '2026-12-05',
    year: 2026,
    type: 'Cultural Night',
    location: 'MITAOE Amphitheatre',
    image: I[0],
    overview:
      'An evening of candlelit haiku readings in Japanese and English, Taiko drum demonstrations by the Pune Taiko Collective, and an open mic for members to perform.',
    chiefGuests: ['Hiroko Tanaka — Japan Foundation', 'Prof. Anil Kulkarni — Head of Humanities'],
    upcoming: true,
  },
  {
    slug: 'spanish-film-week-2026',
    title: 'Spanish Film Week',
    date: '2026-11-18',
    year: 2026,
    type: 'Film',
    location: 'Seminar Hall A',
    image: I[2],
    overview:
      'Five nights of Spanish-language cinema curated by Instituto Cervantes — from Buñuel to Almodóvar — followed by moderated discussions.',
    chiefGuests: ['Dr. Carmen Molina — Instituto Cervantes Mumbai'],
    upcoming: true,
  },

  // ─── 2025 ───────────────────────────────────────────────────────────────
  {
    slug: 'polyglot-panel-2025',
    title: 'The Polyglot Panel',
    date: '2025-10-14',
    year: 2025,
    type: 'Talk',
    location: 'Main Auditorium',
    image: I[1],
    overview:
      'Three practising translators discussed the economics of literary translation in India, and read from works-in-progress across Hindi, Marathi and Spanish.',
    longDescription:
      'The club hosted its first full-scale panel on the business of literary translation. Three of India’s best-known translators sat down for ninety minutes with a packed auditorium of two hundred students. The conversation ranged across the practicalities (standard contracts, PLR, royalty splits) and the aesthetic (why Sinha argues Bankim ought to be re-translated every twenty years, why Pinto still writes his first drafts longhand). The evening closed with a live short-form reading from each panellist of a piece they had in progress — Pinto from a Marathi novel-in-translation, Sinha from a 19th-century Bengali satirist, Rockwell from a contemporary Hindi memoir.',
    chiefGuests: ['Jerry Pinto', 'Arunava Sinha', 'Daisy Rockwell'],
    gallery: [I[1], I[7], I[2], I[4], I[6], I[9]],
    collab: { name: 'Pune Translators Collective', tag: 'Co-presented with', link: '#' },
  },
  {
    slug: 'bastille-day-2025',
    title: 'Bastille Day',
    date: '2025-07-14',
    year: 2025,
    type: 'Cultural Night',
    location: 'MITAOE Lawns',
    image: I[3],
    overview:
      'An outdoor French evening with a live chansons set, a boulangerie pop-up, and a short lecture on the 1789 Revolution’s linguistic legacy.',
    longDescription:
      'Six hundred students, faculty and alumni gathered on the Lawns after sundown for the club’s biggest Bastille Day celebration to date. A small chansons band from Pune (voice, accordion, upright bass) ran a 90-minute set across Piaf, Trenet, and Bénabar. A pop-up boulangerie supplied the croissants, baguettes and tarte au citron. In between sets, Marie-Claude Beaulieu from Alliance Française Pune delivered a crisp 20-minute talk on how the Revolution reshaped the French language itself.',
    chiefGuests: ['Marie-Claude Beaulieu — Alliance Française Pune'],
    gallery: [I[3], I[0], I[5], I[8]],
    collab: { name: 'Alliance Française Pune', tag: 'In partnership with', link: '#' },
  },
  {
    slug: 'kanji-workshop-2025',
    title: 'The Kanji Workshop',
    date: '2025-03-22',
    year: 2025,
    type: 'Workshop',
    location: 'Design Studio',
    image: I[4],
    overview:
      'A hands-on calligraphy workshop with sumi ink, brushes, and a crash course on the hundred most useful kanji.',
    longDescription:
      'Twenty-four members spent an entire Saturday afternoon with sumi ink, bamboo-handled brushes, and freshly-folded rice paper. Yuki Watanabe, visiting from Sophia University, structured the workshop around the hundred most daily-useful kanji — explaining each character’s original pictograph, the proper stroke order, and the muscle memory it takes to run a brush consistently. By the end of the day, every member had a signed scroll to take home.',
    chiefGuests: ['Yuki Watanabe — Visiting Calligrapher, Sophia University'],
    gallery: [I[4], I[2], I[6]],
    collab: { name: 'Japan Foundation (New Delhi)', tag: 'Supported by', link: '#' },
  },

  // ─── 2024 ───────────────────────────────────────────────────────────────
  {
    slug: 'oktoberfest-2024',
    title: 'Oktoberfest MITAOE',
    date: '2024-10-19',
    year: 2024,
    type: 'Cultural Night',
    location: 'MITAOE Lawns',
    image: I[5],
    overview:
      'The club’s largest-ever Oktoberfest — Bavarian pretzels, non-alcoholic beer, and a live reading of Rilke accompanied by a cello.',
    chiefGuests: ['Dr. Klaus Weber — Goethe-Institut Max Mueller Bhavan'],
  },
  {
    slug: 'translation-slam-2024',
    title: 'Translation Slam',
    date: '2024-04-06',
    year: 2024,
    type: 'Competition',
    location: 'Seminar Hall B',
    image: I[6],
    overview:
      'Two translators were handed the same unseen Spanish poem on stage and given an hour to translate it live, with the audience voting on the final version.',
    chiefGuests: ['Dr. Ritu Menon', 'Vinod Kumar Shukla'],
  },

  // ─── 2023 ───────────────────────────────────────────────────────────────
  {
    slug: 'dante-700-2023',
    title: 'Dante at 700: A Reading',
    date: '2023-11-09',
    year: 2023,
    type: 'Talk',
    location: 'Humanities Lecture Hall',
    image: I[7],
    overview:
      'A dramatic reading of Canto V from the Inferno — in the original Italian and in three English translations — followed by a panel on contemporary Dante scholarship.',
    chiefGuests: ['Prof. Mimmo Franco — Istituto Italiano di Cultura', 'Prof. Rukmini Bhaya Nair — IIT Delhi'],
  },
  {
    slug: 'anime-sunday-2023',
    title: 'Anime Sunday',
    date: '2023-02-19',
    year: 2023,
    type: 'Film',
    location: 'Seminar Hall A',
    image: I[8],
    overview:
      'A triple-feature of early Ghibli films (Nausicaä, Castle in the Sky, Totoro) screened in Japanese with subtitles, followed by a conversation on dubbing.',
    chiefGuests: ['Noriko Ohara — Translator and critic'],
  },

  // ─── 2022 ───────────────────────────────────────────────────────────────
  {
    slug: 'return-to-campus-2022',
    title: 'Return to Campus: Multilingual Open Mic',
    date: '2022-09-24',
    year: 2022,
    type: 'Cultural Night',
    location: 'MITAOE Amphitheatre',
    image: I[9],
    overview:
      'The first in-person FLC event after the pandemic lockdowns — an open mic in any language, with simultaneous spoken translation attempted by audience members.',
    chiefGuests: ['Dr. Poonam Shetty — Dean of Student Life'],
  },
  {
    slug: 'spanish-conversation-cafe-2022',
    title: 'Spanish Conversation Café',
    date: '2022-03-12',
    year: 2022,
    type: 'Workshop',
    location: 'Student Lounge',
    image: I[0],
    overview:
      'A pop-up café format where everything from ordering to small talk had to happen in Spanish — with native speakers seeded at each table.',
    chiefGuests: ['Luis Fernández — Spanish exchange faculty'],
  },

  // ─── 2021 ───────────────────────────────────────────────────────────────
  {
    slug: 'pandemic-reading-series-2021',
    title: 'The Pandemic Reading Series',
    date: '2021-07-11',
    year: 2021,
    type: 'Talk',
    location: 'Online · Zoom',
    image: I[2],
    overview:
      'A six-week online series in which members read short pieces of international literature aloud in the original and in translation, from locked-down homes across the country.',
    chiefGuests: ['Members of the FLC roster, 2021 cohort'],
  },
  {
    slug: 'international-mother-language-day-2021',
    title: 'International Mother Language Day',
    date: '2021-02-21',
    year: 2021,
    type: 'Talk',
    location: 'Online · Zoom',
    image: I[1],
    overview:
      'Twelve short talks by members about their own mother tongues — Konkani, Manipuri, Sindhi, Dogri, Garhwali and others — on the UN’s Mother Language Day.',
    chiefGuests: ['Dr. Ganesh Devy — People’s Linguistic Survey of India'],
  },

  // ─── 2020 ───────────────────────────────────────────────────────────────
  {
    slug: 'duolingo-marathon-2020',
    title: 'Duolingo Marathon',
    date: '2020-11-14',
    year: 2020,
    type: 'Competition',
    location: 'Online',
    image: I[3],
    overview:
      'A 72-hour streak competition across six languages during the pandemic autumn, with members logging over 1,200 collective lesson completions.',
    chiefGuests: ['Alumni mentors Nikhil Bansal and Sneha Ravi'],
  },
  {
    slug: 'first-online-social-2020',
    title: 'First Online Social',
    date: '2020-05-23',
    year: 2020,
    type: 'Social',
    location: 'Online · Zoom',
    image: I[4],
    overview:
      'The club’s first-ever online gathering, two months into India’s initial lockdown — a two-hour cross-language quiz followed by an open conversation hour.',
    chiefGuests: ['The 2020 executive committee'],
  },

  // ─── 2019 (founding year) ───────────────────────────────────────────────
  {
    slug: 'inaugural-event-2019',
    title: 'The Inaugural: Languages at MITAOE',
    date: '2019-08-23',
    year: 2019,
    type: 'Talk',
    location: 'Main Auditorium',
    image: I[5],
    overview:
      'The founding event of the Foreign Language Club. A short keynote on why engineering campuses need literary and linguistic life, followed by sign-ups for the first batches of Spanish, French and Japanese cohorts.',
    chiefGuests: ['Prof. Mangesh Karad — Executive President, MITAOE', 'Dr. Vijaya Rajiv — Founding Faculty Advisor'],
  },
  {
    slug: 'first-cultural-night-2019',
    title: 'First Cultural Night',
    date: '2019-11-02',
    year: 2019,
    type: 'Cultural Night',
    location: 'MITAOE Amphitheatre',
    image: I[6],
    overview:
      'The club’s first-ever showcase evening — four languages, four short performances, and a hundred-strong audience that nobody quite expected.',
    chiefGuests: ['Members of the founding cohort, 2019'],
  },
]

export function getUpcoming(): EventItem[] {
  return EVENTS.filter(e => e.upcoming).sort((a, b) => a.date.localeCompare(b.date))
}

export function getPast(): EventItem[] {
  return EVENTS.filter(e => !e.upcoming).sort((a, b) => b.date.localeCompare(a.date))
}

export function getPastYears(): number[] {
  return [...new Set(getPast().map(e => e.year))].sort((a, b) => b - a)
}

export function getEvent(slug: string): EventItem | undefined {
  return EVENTS.find(e => e.slug === slug)
}

export function getRelated(slug: string, n = 3): EventItem[] {
  const self = getEvent(slug)
  if (!self) return []
  const sameType = EVENTS.filter(e => e.slug !== slug && e.type === self.type)
  const rest    = EVENTS.filter(e => e.slug !== slug && e.type !== self.type)
  return [...sameType, ...rest].slice(0, n)
}

// ─── Phase 4 — backend-backed fetchers ────────────────────────────────────

import {
  fetchEvents as fetchPublicEvents,
  fetchEventBySlug as fetchPublicEventBySlug,
  imageOrPlaceholder,
  type PublicEvent,
} from '@/lib/publicApi'

function publicToItem(e: PublicEvent): EventItem {
  const date = (e.date ?? '').slice(0, 10)
  const year = date ? Number(date.slice(0, 4)) : 0
  return {
    slug: e.slug,
    title: e.title,
    date,
    year,
    type: 'Event',                     // backend has no type column yet
    location: '',                      // backend has no location column yet
    image: imageOrPlaceholder(e.coverImage),
    overview: e.overview ?? e.shortDescription ?? '',
    chiefGuests: [],                   // backend has no chief_guests column yet
    upcoming: e.phase === 'upcoming',
    gallery: e.gallery && e.gallery.length ? e.gallery : undefined,
    collab: e.collab ? {
      name: e.collab.name,
      tag: e.collab.tag ?? 'In collaboration with',
      link: e.collab.link,
    } : undefined,
  }
}

export async function fetchAllEvents(): Promise<EventItem[]> {
  const list = await fetchPublicEvents()
  if (list.length === 0) return EVENTS
  return list.map(publicToItem)
}

export async function fetchUpcoming(): Promise<EventItem[]> {
  const list = await fetchPublicEvents('upcoming')
  if (list.length === 0) return getUpcoming()
  return list.map(publicToItem).sort((a, b) => a.date.localeCompare(b.date))
}

export async function fetchPast(): Promise<EventItem[]> {
  const list = await fetchPublicEvents('past')
  if (list.length === 0) return getPast()
  return list.map(publicToItem).sort((a, b) => b.date.localeCompare(a.date))
}

export async function fetchPastYears(): Promise<number[]> {
  const past = await fetchPast()
  return [...new Set(past.map(e => e.year))].sort((a, b) => b - a)
}

export async function fetchEvent(slug: string): Promise<EventItem | undefined> {
  const e = await fetchPublicEventBySlug(slug)
  if (e) return publicToItem(e)
  return getEvent(slug)
}

export async function fetchRelated(slug: string, n = 3): Promise<EventItem[]> {
  const all = await fetchAllEvents()
  const self = all.find(e => e.slug === slug)
  if (!self) return []
  const sameType = all.filter(e => e.slug !== slug && e.type === self.type)
  const rest = all.filter(e => e.slug !== slug && e.type !== self.type)
  return [...sameType, ...rest].slice(0, n)
}
