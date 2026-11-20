// Public-site data fetcher.
//
// Server-only: these functions run in server components and build-time
// generateStaticParams, so they hit the backend directly (no admin token).
// Every GET uses Next.js revalidation (5 min) so pages serve from cache
// until the backend's content changes.
//
// Env: NEXT_PUBLIC_API_URL points at the backend. When empty (local dev
// without a backend), every call returns an empty page so pages still
// render with no data instead of throwing.

const BASE = process.env.NEXT_PUBLIC_API_URL ?? ''
const REVALIDATE_SECONDS = 300

/** Public URL to a dark "No cover" placeholder — used anywhere a content
 *  type's optional image is missing so <img src> never receives "". */
export const PLACEHOLDER_IMAGE = '/placeholder-cover.svg'

/** Return the given URL, or the placeholder if the URL is empty/null. */
export function imageOrPlaceholder(url: string | null | undefined): string {
  return url && url.trim() ? url : PLACEHOLDER_IMAGE
}

export interface SpringPage<T> {
  content: T[]
  totalElements?: number
  totalPages?: number
  number?: number
  size?: number
}

function emptyPage<T>(): SpringPage<T> {
  return { content: [] }
}

async function getPage<T>(path: string): Promise<SpringPage<T>> {
  if (!BASE) return emptyPage<T>()
  try {
    const res = await fetch(`${BASE}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return emptyPage<T>()
    return (await res.json()) as SpringPage<T>
  } catch {
    return emptyPage<T>()
  }
}

async function getOne<T>(path: string): Promise<T | null> {
  if (!BASE) return null
  try {
    const res = await fetch(`${BASE}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

// ── DTOs mirror the backend Public*ResponseDTO shapes ────────────────────

export interface PublicAsset {
  id: number
  storageKey: string
  mimeType: string | null
  altText: string | null
}

export interface PublicArticle {
  slug: string
  title: string
  kicker?: string | null
  genre?: string | null
  category?: string | null
  description?: string | null
  body?: string | null
  publishedAt?: string | null
  coverAsset?: PublicAsset | null
  tags?: Array<{ id: number; name: string }>
  authors?: Array<{ id: number; name: string; profileAsset?: PublicAsset | null }>
  isRecommendation?: boolean
  recKind?: string | null
  priority?: number | null
}

export interface PublicNewsletter {
  slug: string
  issueNumber: number
  volume?: string | null
  title: string
  country?: string | null
  countryCode?: string | null
  pdfUrl?: string | null
  body?: string | null
  quiz?: { questions?: Array<{ prompt: string; options: string[]; correctIndex: number; explanation?: string }> } | null
  publishedAt?: string | null
  coverAsset?: PublicAsset | null
}

export interface PublicEvent {
  slug: string
  title: string
  shortDescription?: string | null
  overview?: string | null
  date: string
  phase: 'upcoming' | 'past'
  publishedAt?: string | null
  coverImage?: string | null
  qrImage?: string | null
  gallery?: string[]
  collab?: { name: string; logo: string; tag?: string; link?: string } | null
}

export interface PublicMember {
  id: number
  name: string
  designation: string
  department: string
  year: number
  image?: string | null
  signature?: string | null
}

export interface PublicPatron {
  id: number
  name: string
  logo?: string | null
  website?: string | null
  collaborationStory: string
  startYear: number
}

export interface PublicMilestone {
  id: number
  year: number
  month: string
  kind: 'founding' | 'partnership' | 'collab' | 'growth' | 'first'
  title: string
  body: string
}

export interface PublicUntranslatableWord {
  id: number
  word: string
  language: string
  translation: string
  pronunciation?: string | null
}

export interface PublicLanguageResource {
  id: number
  language: string
  type: 'video' | 'article' | 'podcast' | 'pdf' | 'exercise' | 'app' | 'other'
  title: string
  description?: string | null
  url: string
  addedAt?: string | null
}

export interface PublicLanguageRecommendation {
  id: number
  language: string
  category: 'movie' | 'food' | 'music' | 'place' | 'book' | 'show' | 'other'
  title: string
  description?: string | null
  image?: string | null
}

// ── Articles ──────────────────────────────────────────────────────────────

export async function fetchArticles(pageSize = 50): Promise<PublicArticle[]> {
  const page = await getPage<PublicArticle>(
    `/api/public/articles?pageNumber=0&pageSize=${pageSize}`,
  )
  return page.content
}

export async function fetchArticleBySlug(slug: string): Promise<PublicArticle | null> {
  return getOne<PublicArticle>(`/api/public/articles/${encodeURIComponent(slug)}`)
}

// ── Newsletters ───────────────────────────────────────────────────────────

export async function fetchNewsletters(pageSize = 50): Promise<PublicNewsletter[]> {
  const page = await getPage<PublicNewsletter>(
    `/api/public/newsletters?pageNumber=0&pageSize=${pageSize}`,
  )
  return page.content
}

export async function fetchNewsletterBySlug(slug: string): Promise<PublicNewsletter | null> {
  return getOne<PublicNewsletter>(`/api/public/newsletters/${encodeURIComponent(slug)}`)
}

// ── Events ────────────────────────────────────────────────────────────────

export async function fetchEvents(phase?: 'upcoming' | 'past', pageSize = 50): Promise<PublicEvent[]> {
  const q = phase ? `&phase=${phase}` : ''
  const page = await getPage<PublicEvent>(
    `/api/public/events?pageNumber=0&pageSize=${pageSize}${q}`,
  )
  return page.content
}

export async function fetchEventBySlug(slug: string): Promise<PublicEvent | null> {
  return getOne<PublicEvent>(`/api/public/events/${encodeURIComponent(slug)}`)
}

// ── Community ─────────────────────────────────────────────────────────────

export async function fetchMembers(year?: number): Promise<PublicMember[]> {
  const q = year ? `&year=${year}` : ''
  const page = await getPage<PublicMember>(
    `/api/public/members?pageNumber=0&pageSize=500${q}`,
  )
  return page.content
}

export async function fetchPatrons(): Promise<PublicPatron[]> {
  const page = await getPage<PublicPatron>(
    `/api/public/patrons?pageNumber=0&pageSize=500`,
  )
  return page.content
}

export async function fetchMilestones(): Promise<PublicMilestone[]> {
  const page = await getPage<PublicMilestone>(
    `/api/public/milestones?pageNumber=0&pageSize=500`,
  )
  return page.content
}

// ── Languages ─────────────────────────────────────────────────────────────

export async function fetchUntranslatableWords(language?: string): Promise<PublicUntranslatableWord[]> {
  const q = language ? `&language=${encodeURIComponent(language)}` : ''
  const page = await getPage<PublicUntranslatableWord>(
    `/api/public/untranslatable-words?pageNumber=0&pageSize=500${q}`,
  )
  return page.content
}

export async function fetchLanguageResources(language?: string): Promise<PublicLanguageResource[]> {
  const q = language ? `&language=${encodeURIComponent(language)}` : ''
  const page = await getPage<PublicLanguageResource>(
    `/api/public/language-resources?pageNumber=0&pageSize=500${q}`,
  )
  return page.content
}

export async function fetchLanguageRecommendations(
  language?: string,
  category?: string,
): Promise<PublicLanguageRecommendation[]> {
  const q = [
    language ? `language=${encodeURIComponent(language)}` : '',
    category ? `category=${encodeURIComponent(category)}` : '',
  ].filter(Boolean).join('&')
  const page = await getPage<PublicLanguageRecommendation>(
    `/api/public/language-recommendations?pageNumber=0&pageSize=500${q ? '&' + q : ''}`,
  )
  return page.content
}
