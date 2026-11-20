// Shared types for the admin CRUD screens. Mirror backend-handoff.md §2.

export type PublishStatus = 'DRAFT' | 'SCHEDULED' | 'PUBLISHED' | 'ARCHIVED'

export interface Article {
  id: string
  slug: string
  title: string
  kicker?: string
  category: string
  genre?: string
  author: string                  // deprecated display-only; real link is authorIds
  authorIds?: number[]            // Person rows that author this article (backend expects this)
  authors?: Array<{ id: number; name: string }>  // populated by backend on read
  authorRating?: number
  coverImage: string
  publishedAt: string          // ISO datetime — when set in future + SCHEDULED, auto-publishes at that time
  status: PublishStatus
  body: string
  tags: string[]
  priority?: number
  isRecommendation?: boolean
  recKind?: 'book' | 'film' | 'album' | 'other'
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation?: string
}

export interface Newsletter {
  id: string
  slug: string
  issueNumber: number
  volume?: string
  title: string
  coverImage: string
  country: string
  countryCode: string
  publishedAt: string
  status: PublishStatus
  pdfUrl?: string
  body?: string
  quiz: { questions: QuizQuestion[] }
}

export type Language = 'spanish' | 'french' | 'japanese' | 'german' | 'italian'

export interface UntranslatableWord {
  id: string
  word: string
  language: string
  translation: string
  pronunciation: string
}

export interface LanguageResource {
  id: string
  language: Language
  type: 'video' | 'article' | 'podcast' | 'pdf' | 'exercise' | 'app' | 'other'
  title: string
  description: string
  url: string
  addedAt: string
}

export interface LanguageRecommendation {
  id: string
  language: Language
  category: 'movie' | 'food' | 'music' | 'place' | 'book' | 'show' | 'other'
  title: string
  description: string
  image?: string
}

export interface Milestone {
  id: string
  year: number
  month: string
  kind: 'founding' | 'partnership' | 'collab' | 'growth' | 'first'
  title: string
  body: string
}

export interface Member {
  id: string
  name: string
  designation: string
  department: string
  year: number
  image: string
  signature?: string
}

export interface Patron {
  id: string
  name: string
  logo: string
  website?: string
  collaborationStory: string
  startYear: number
}

export interface Event {
  id: string
  slug: string
  title: string
  shortDescription: string
  overview: string
  date: string                 // when the event happens
  phase: 'upcoming' | 'past'   // derived from date — admin can override
  publishedAt: string          // when the announcement goes live on the public site
  status: PublishStatus        // DRAFT / SCHEDULED / PUBLISHED / ARCHIVED
  coverImage: string
  qrImage?: string
  gallery: string[]
  collab?: {
    name: string
    logo: string
    tag?: string
    link?: string
  }
}
