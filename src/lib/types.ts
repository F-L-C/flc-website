// src/lib/types.ts

export interface StudyMaterial {
  title: string
  type: 'Book' | 'App' | 'YouTube' | 'Website'
  link: string
  description: string
}

export interface Scholarship {
  title: string
  description: string
  link: string
  deadline: string
}

export interface QuizQuestion {
  question: string
  options: string[]
  answer: string
}

export interface RecommendationItem {
  name: string
  image: string
}

export interface MusicItem extends RecommendationItem {
  artist: string
}

export interface MovieItem extends RecommendationItem {
  year: number
}

export interface Recommendations {
  food: RecommendationItem[]
  places: RecommendationItem[]
  music: MusicItem[]
  movies: MovieItem[]
}

export interface About {
  tagline: string
  whoWeAre: string
  stats: { label: string; value: string }[]
  whatWeDo: { icon: string; title: string; description: string }[]
  goals: string[]
}

export interface Language {
  id: string
  name: string
  slug: string
  nativeScript: string
  flag: string
  tagline: string
  about: string
  facts: string[]
  studyMaterial: StudyMaterial[]
  scholarships: Scholarship[]
  quizzes: QuizQuestion[]
  recommendations: Recommendations
}

export interface Member {
  id: string
  name: string
  photo: string
  gifPhoto: string
  role: 'President' | 'Secretary' | 'Language Lead' | 'General Member'
  languages: string[]
  bio: string
  funFact: string
  joinedYear: number
}

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  language: string
  coverImage: string
  tags: string[]
  articleOfTheWeek?: boolean
}

export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  type: 'Workshop' | 'Cultural Night' | 'Competition' | 'Social' | 'Talk' | 'Other'
  coverImage: string
  gallery: string[]
}

export interface TimelineEntry {
  id: string
  year: number
  month: string
  title: string
  description: string
  image?: string
}

export interface GalleryImage {
  src: string
  caption: string
}

export interface Gallery {
  id: string
  title: string
  date: string
  event: string
  images: GalleryImage[]
}

export interface Announcement {
  id: string
  text: string
  link: string
  linkLabel: string
  active: boolean
}

export interface ClassSession {
  day: string
  time: string
  location: string
}

export interface ClassInfo {
  languageId: string
  name: string
  flag: string
  sessions: ClassSession[]
  level: string
  signUpUrl: string
}

export interface CountryLanguage {
  name: string
  native: string
  family: string
  speakers: string
  facts: string[]
}

export interface CountryEntry {
  iso: string
  isoNumeric: number
  name: string
  flag: string
  continent: string
  languages: CountryLanguage[]
}
