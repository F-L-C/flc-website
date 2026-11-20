// Community roster + sponsor data.
// Everything the /community page uses lives here.

export interface RosterPerson {
  name: string
  photo: string
  designation: string
  department: string
  tenure: string
}

export interface Patron {
  name: string
  logo: string      // image path (uses Unsplash abstract shots as stand-ins)
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Community'
  link: string      // outbound website — only shown inside the popup
  startYear: number // "collaborating since"
  collaborationStory: string
}

// Placeholder photos — reused across the roster to keep the file lean.
// Mix of portrait-cropped Unsplash shots.
const P = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800&q=80',
]

export const ROSTER: Record<number, RosterPerson[]> = {
  2026: [
    { name: 'Vaishnavi Eklaspur', photo: P[0], designation: 'President',       department: 'Electronics & Computer Engg', tenure: '2024 — 2026' },
    { name: 'Rohan Deshpande',    photo: P[1], designation: 'Vice President',  department: 'Computer Engineering',       tenure: '2024 — 2026' },
    { name: 'Aditi Rao',          photo: P[2], designation: 'Editorial Lead',  department: 'Electronics & Telecom',      tenure: '2025 — 2026' },
    { name: 'Sameer Khanna',      photo: P[3], designation: 'Spanish Lead',    department: 'Mechanical Engineering',     tenure: '2024 — 2026' },
    { name: 'Meher Kapoor',       photo: P[4], designation: 'Japanese Lead',   department: 'Information Technology',     tenure: '2025 — 2026' },
    { name: 'Dev Shah',           photo: P[5], designation: 'Events Lead',     department: 'Civil Engineering',          tenure: '2024 — 2026' },
  ],
  2025: [
    { name: 'Ananya Varma',       photo: P[2], designation: 'President',       department: 'Computer Engineering',       tenure: '2023 — 2025' },
    { name: 'Kabir Shah',         photo: P[3], designation: 'Vice President',  department: 'Electronics & Telecom',      tenure: '2023 — 2025' },
    { name: 'Lara Pinto',         photo: P[6], designation: 'French Lead',     department: 'Mechanical Engineering',     tenure: '2024 — 2025' },
    { name: 'Rhea Menon',         photo: P[4], designation: 'German Lead',     department: 'Information Technology',     tenure: '2023 — 2025' },
    { name: 'Vikram Pillai',      photo: P[7], designation: 'Editorial Lead',  department: 'Civil Engineering',          tenure: '2024 — 2025' },
  ],
  2024: [
    { name: 'Zoya Kapur',         photo: P[8], designation: 'President',       department: 'Electronics & Telecom',      tenure: '2022 — 2024' },
    { name: 'Sanjay Pillai',      photo: P[9], designation: 'Secretary',       department: 'Computer Engineering',       tenure: '2022 — 2024' },
    { name: 'Tanvi Rao',          photo: P[0], designation: 'Italian Lead',    department: 'Mechanical Engineering',     tenure: '2023 — 2024' },
    { name: 'Ira Shah',           photo: P[1], designation: 'Events Lead',     department: 'Information Technology',     tenure: '2022 — 2024' },
    { name: 'Nitya Khanna',       photo: P[5], designation: 'Editorial Lead',  department: 'Civil Engineering',          tenure: '2023 — 2024' },
  ],
  2023: [
    { name: 'Rohit Mehta',        photo: P[3], designation: 'President',       department: 'Mechanical Engineering',     tenure: '2021 — 2023' },
    { name: 'Priya Sinha',        photo: P[4], designation: 'Vice President',  department: 'Computer Engineering',       tenure: '2021 — 2023' },
    { name: 'Arjun Bhatia',       photo: P[7], designation: 'German Lead',     department: 'Electronics & Telecom',      tenure: '2022 — 2023' },
    { name: 'Simran Oberoi',      photo: P[2], designation: 'Spanish Lead',    department: 'Civil Engineering',          tenure: '2021 — 2023' },
  ],
  2022: [
    { name: 'Dhruv Nair',         photo: P[5], designation: 'President',       department: 'Information Technology',     tenure: '2020 — 2022' },
    { name: 'Riya Chaudhary',     photo: P[0], designation: 'Secretary',       department: 'Computer Engineering',       tenure: '2020 — 2022' },
    { name: 'Faisal Qureshi',     photo: P[9], designation: 'Japanese Lead',   department: 'Mechanical Engineering',     tenure: '2021 — 2022' },
    { name: 'Megha Iyer',         photo: P[6], designation: 'Events Lead',     department: 'Electronics & Telecom',      tenure: '2020 — 2022' },
  ],
  2021: [
    { name: 'Karan Joshi',        photo: P[1], designation: 'President',       department: 'Computer Engineering',       tenure: '2019 — 2021' },
    { name: 'Anjali Kulkarni',    photo: P[4], designation: 'Vice President',  department: 'Information Technology',     tenure: '2019 — 2021' },
    { name: 'Shaurya Rege',       photo: P[8], designation: 'French Lead',     department: 'Mechanical Engineering',     tenure: '2020 — 2021' },
  ],
  2020: [
    { name: 'Nikhil Bansal',      photo: P[3], designation: 'Founding Lead',   department: 'Electronics & Telecom',      tenure: '2018 — 2020' },
    { name: 'Sneha Ravi',         photo: P[2], designation: 'Secretary',       department: 'Computer Engineering',       tenure: '2018 — 2020' },
    { name: 'Omkar Jadhav',       photo: P[5], designation: 'Treasurer',       department: 'Mechanical Engineering',     tenure: '2018 — 2020' },
  ],
  2019: [
    { name: 'Harsh Agrawal',      photo: P[7], designation: 'Founding President', department: 'Information Technology',  tenure: '2017 — 2019' },
    { name: 'Niharika Deshmukh',  photo: P[6], designation: 'Co-Founder',      department: 'Computer Engineering',       tenure: '2017 — 2019' },
  ],
}

export const ROSTER_YEARS: number[] = Object.keys(ROSTER)
  .map(Number)
  .sort((a, b) => b - a)

// Patrons — mocked with Unsplash shots as logo placeholders.
// Replace `logo` paths with real brand assets when they land.
export const PATRONS: Patron[] = [
  {
    name: 'MITAOE',
    logo: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Platinum',
    link: 'https://mitaoe.ac.in',
    startYear: 2018,
    collaborationStory:
      'Our founding patron. The Institute provides the hall, the scholarships that send members to CEFR exams abroad, and the standing invitation to collaborate with every other technical club on campus. Every signature event since 2018 — Nihongo Night, the Bastille Day picnic, the Spanish Film Week — has carried the MITAOE seal.',
  },
  {
    name: 'Alliance Française',
    logo: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Platinum',
    link: 'https://afpune.com',
    startYear: 2019,
    collaborationStory:
      'Alliance Française Pune has backed our French programme since 2019. They run our DELF prep workshops each semester, loan us their library for Reading Room evenings, and send a guest speaker to the Bastille Day event every year without fail.',
  },
  {
    name: 'Goethe-Institut',
    logo: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Gold',
    link: 'https://www.goethe.de/ins/in/en/index.html',
    startYear: 2020,
    collaborationStory:
      'Goethe-Institut Mumbai joined us for Oktoberfest 2020 and never left. Their contribution funds the German section’s Zertifikat A2 and B1 exam fees for members who clear internal shortlists, and they share full access to their online learning portal with our roster.',
  },
  {
    name: 'Instituto Cervantes',
    logo: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Gold',
    link: 'https://www.cervantes.es',
    startYear: 2021,
    collaborationStory:
      'Partnership began in 2021 after a joint Día del Español event. Cervantes now supplies the Spanish section with official DELE materials and runs an end-of-semester oral-exam clinic for shortlisted members.',
  },
  {
    name: 'Japan Foundation',
    logo: 'https://images.unsplash.com/photo-1557682260-96773eb01377?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Gold',
    link: 'https://www.jpf.go.jp',
    startYear: 2022,
    collaborationStory:
      'Japan Foundation underwrites our Nihongo Night annually and donated the seed collection for our Japanese library expansion in 2022. Their visiting lecturer programme has brought two Kyoto-based professors to campus so far.',
  },
  {
    name: 'Istituto Italiano',
    logo: 'https://images.unsplash.com/photo-1557682268-e3955ed5c82f?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Silver',
    link: 'https://iicmumbai.esteri.it',
    startYear: 2023,
    collaborationStory:
      'Our newest institutional partner, joining in 2023 to support the Italian section. They sponsored the Dante Readings evening in October and co-curate our monthly Cinema Italiano screenings.',
  },
  {
    name: 'DAAD India',
    logo: 'https://images.unsplash.com/photo-1557683304-673a23048d34?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Silver',
    link: 'https://www.daad.in',
    startYear: 2023,
    collaborationStory:
      'DAAD India began mentoring our German-section members on study-abroad applications in 2023. Three of our alumni are currently on DAAD-backed exchanges in Berlin, Heidelberg, and Freiburg.',
  },
  {
    name: 'MITAOE Alumni Assoc.',
    logo: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?auto=format&fit=crop&w=400&h=200&q=80',
    tier: 'Community',
    link: 'https://alumni.mitaoe.ac.in',
    startYear: 2020,
    collaborationStory:
      'The Alumni Association funds the Patron Prize — awarded each year to the member who makes the biggest contribution to the club. They also run informal mentorship pairings between current members and alumni working abroad.',
  },
]

// ─── Phase 4 — backend-backed fetchers ────────────────────────────────────

import {
  fetchMembers,
  fetchPatrons as fetchPublicPatrons,
  imageOrPlaceholder,
  type PublicMember,
  type PublicPatron,
} from '@/lib/publicApi'

function memberToRoster(m: PublicMember): RosterPerson {
  return {
    name: m.name,
    photo: imageOrPlaceholder(m.image),
    designation: m.designation,
    department: m.department,
    tenure: String(m.year),
  }
}

function patronToFrontend(p: PublicPatron): Patron {
  return {
    name: p.name,
    logo: imageOrPlaceholder(p.logo),
    tier: 'Community', // backend has no tier column; default placeholder
    link: p.website ?? '',
    startYear: p.startYear,
    collaborationStory: p.collaborationStory,
  }
}

/** Fetch all members from the backend, grouped by year. Falls back to the hardcoded ROSTER when the backend is unreachable. */
export async function fetchRoster(): Promise<Record<number, RosterPerson[]>> {
  const members = await fetchMembers()
  if (members.length === 0) return ROSTER
  const out: Record<number, RosterPerson[]> = {}
  for (const m of members) {
    (out[m.year] ??= []).push(memberToRoster(m))
  }
  return out
}

/** Fetch all patrons from the backend. Falls back to the hardcoded PATRONS when the backend is unreachable. */
export async function fetchPatrons(): Promise<Patron[]> {
  const patrons = await fetchPublicPatrons()
  if (patrons.length === 0) return PATRONS
  return patrons.map(patronToFrontend)
}
