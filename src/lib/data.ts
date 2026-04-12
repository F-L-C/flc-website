// src/lib/data.ts
import type { Language, Member, Article, Event, TimelineEntry, Gallery, Announcement, About, ClassInfo, CountryEntry } from './types'

import languagesRaw from '../../data/languages.json'
import membersRaw from '../../data/members.json'
import articlesRaw from '../../data/articles.json'
import eventsRaw from '../../data/events.json'
import timelineRaw from '../../data/timeline.json'
import galleryRaw from '../../data/gallery.json'
import announcementsRaw from '../../data/announcements.json'
import aboutRaw from '../../data/about.json'
import classesRaw from '../../data/classes.json'
import countriesRaw from '../../data/countries.json'

const languages = languagesRaw as Language[]
const members = membersRaw as Member[]
const articles = articlesRaw as Article[]
const events = eventsRaw as Event[]
const timeline = timelineRaw as TimelineEntry[]
const galleries = galleryRaw as Gallery[]
const announcements = announcementsRaw as Announcement[]
const about = aboutRaw as About
const classesData = classesRaw as ClassInfo[]

export function getLanguages(): Language[] {
  return languages
}

export function getLanguageBySlug(slug: string): Language | undefined {
  return languages.find(l => l.slug === slug)
}

export function getMembers(): Member[] {
  return members
}

export function getMemberById(id: string): Member | undefined {
  return members.find(m => m.id === id)
}

export function getArticles(): Article[] {
  return articles
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug)
}

export function getArticlesByLanguage(language: string): Article[] {
  return articles.filter(a => a.language === language)
}

export function getArticleOfTheWeek(): Article | undefined {
  return articles.find(a => a.articleOfTheWeek === true)
}

export function getEvents(): Event[] {
  return events
}

export function getUpcomingEvents(): Event[] {
  const today = new Date().toISOString().split('T')[0]
  return events.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}

export function getPastEvents(): Event[] {
  const today = new Date().toISOString().split('T')[0]
  return events.filter(e => e.date < today).sort((a, b) => b.date.localeCompare(a.date))
}

export function getEventById(id: string): Event | undefined {
  return events.find(e => e.id === id)
}

export function getTimeline(): TimelineEntry[] {
  return [...timeline].sort((a, b) => a.year - b.year)
}

export function getGalleries(): Gallery[] {
  return galleries
}

export function getGalleryByEventId(eventId: string): Gallery | undefined {
  return galleries.find(g => g.event === eventId)
}

export function getActiveAnnouncements(): Announcement[] {
  return announcements.filter(a => a.active)
}

export function getAbout(): About {
  return about
}

export function getClasses(): ClassInfo[] {
  return classesData
}

export function getCountries(): CountryEntry[] {
  return countriesRaw as CountryEntry[]
}
