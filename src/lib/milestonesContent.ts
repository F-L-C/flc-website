// Community milestones — partnerships, collaborations, growth firsts.
// Chronological. Oldest first.

export type MilestoneKind = 'founding' | 'partnership' | 'collab' | 'growth' | 'first'

export interface Milestone {
  year: number
  month: string          // short label (e.g. "Aug", "Mar")
  kind: MilestoneKind
  title: string
  body: string
}

export const MILESTONES: Milestone[] = [
  {
    year: 2018, month: 'Aug', kind: 'founding',
    title: 'FLC is founded',
    body: 'Five students, two languages, twelve people at the first meeting. The Foreign Language Club is officially chartered at MITAOE.',
  },
  {
    year: 2019, month: 'Mar', kind: 'partnership',
    title: 'Alliance Française Pune signs on',
    body: 'Our first formal partnership. Alliance Française Pune agrees to send visiting faculty, lend DELF prep materials, and host two annual events.',
  },
  {
    year: 2019, month: 'Sep', kind: 'first',
    title: 'First DELF certifications',
    body: 'Two members pass DELF B1 — the club’s first externally certified fluency credentials.',
  },
  {
    year: 2020, month: 'Apr', kind: 'growth',
    title: 'The club moves entirely online',
    body: 'Within four weeks of the national lockdown, weekly meetups move to Zoom. Attendance quietly doubles.',
  },
  {
    year: 2021, month: 'Jan', kind: 'partnership',
    title: 'DAAD India joins the roster',
    body: 'DAAD India begins advising on German-track scholarships. The club launches its German cohort the same month.',
  },
  {
    year: 2022, month: 'Mar', kind: 'first',
    title: 'First JLPT passes',
    body: 'Three members clear JLPT N5. The club’s first Japanese-proficiency certifications.',
  },
  {
    year: 2023, month: 'Nov', kind: 'collab',
    title: 'Istituto Italiano di Cultura collaboration',
    body: 'Dante at 700 — a joint reading and panel with Istituto Italiano di Cultura, Mumbai. The club’s first full-scale academic collaboration.',
  },
  {
    year: 2024, month: 'Feb', kind: 'growth',
    title: '100 active members',
    body: 'The club crosses one hundred active members across five languages. Celebrated with a multilingual cultural night.',
  },
  {
    year: 2024, month: 'Oct', kind: 'partnership',
    title: 'Goethe-Institut partnership formalised',
    body: 'Goethe-Institut Max Mueller Bhavan Pune signs a three-year MoU with FLC — covering workshops, scholarships, and library access.',
  },
  {
    year: 2025, month: 'Oct', kind: 'collab',
    title: 'First international exchange',
    body: 'Four members participate in a virtual exchange with Tokyo University of Foreign Studies and Universidad de Salamanca.',
  },
  {
    year: 2026, month: 'Jan', kind: 'partnership',
    title: 'Japan Foundation patronage',
    body: 'The Japan Foundation becomes an official FLC patron, funding the annual Nihongo Night and the club’s Japanese library expansion.',
  },
  {
    year: 2026, month: 'Sep', kind: 'growth',
    title: '300 active members',
    body: 'Membership triples from the 2024 milestone. The 2026 roster is the largest in the club’s history.',
  },
]

// ─── Phase 4 — backend-backed fetcher ─────────────────────────────────────

import { fetchMilestones as fetchPublicMilestones } from '@/lib/publicApi'

/** Fetch all milestones from the backend, sorted by year asc. Falls back to the hardcoded MILESTONES when the backend is unreachable. */
export async function fetchMilestones(): Promise<Milestone[]> {
  const list = await fetchPublicMilestones()
  if (list.length === 0) return MILESTONES
  return list
    .map(m => ({
      year: m.year,
      month: m.month,
      kind: m.kind as MilestoneKind,
      title: m.title,
      body: m.body,
    }))
    .sort((a, b) => a.year - b.year || a.month.localeCompare(b.month))
}
