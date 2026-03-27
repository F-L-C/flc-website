// src/lib/data.test.ts
import { describe, it, expect } from 'vitest'
import {
  getLanguages, getLanguageBySlug, getMembers, getMemberById,
  getArticles, getArticleBySlug, getArticlesByLanguage,
  getEvents, getUpcomingEvents, getPastEvents, getEventById,
  getTimeline, getGalleries, getGalleryByEventId, getActiveAnnouncements,
} from './data'

describe('getLanguages', () => {
  it('returns an array of 5 languages', () => {
    const langs = getLanguages()
    expect(langs).toHaveLength(5)
  })
  it('each language has a slug', () => {
    getLanguages().forEach(l => expect(l.slug).toBeTruthy())
  })
  it('each language has recommendations with 4 categories of 3 items each', () => {
    getLanguages().forEach(lang => {
      expect(lang.recommendations.food).toHaveLength(3)
      expect(lang.recommendations.places).toHaveLength(3)
      expect(lang.recommendations.music).toHaveLength(3)
      expect(lang.recommendations.movies).toHaveLength(3)
      lang.recommendations.music.forEach(m => expect(m.artist).toBeTruthy())
      lang.recommendations.movies.forEach(m => expect(typeof m.year).toBe('number'))
    })
  })
})

describe('getLanguageBySlug', () => {
  it('returns the correct language', () => {
    const lang = getLanguageBySlug('japanese')
    expect(lang?.name).toBe('Japanese')
  })
  it('returns undefined for unknown slug', () => {
    expect(getLanguageBySlug('klingon')).toBeUndefined()
  })
})

describe('getMembers', () => {
  it('returns 8 members', () => {
    expect(getMembers()).toHaveLength(8)
  })
})

describe('getMemberById', () => {
  it('returns member by id', () => {
    const m = getMemberById('tanvi-sharma')
    expect(m?.role).toBe('President')
  })
  it('returns undefined for unknown id', () => {
    expect(getMemberById('nobody')).toBeUndefined()
  })
})

describe('getArticles', () => {
  it('returns 5 articles', () => {
    expect(getArticles()).toHaveLength(5)
  })
})

describe('getArticleBySlug', () => {
  it('returns the correct article', () => {
    const a = getArticleBySlug('why-spanish-is-the-perfect-first-language')
    expect(a?.language).toBe('spanish')
  })
})

describe('getArticlesByLanguage', () => {
  it('returns only articles for given language', () => {
    const articles = getArticlesByLanguage('japanese')
    expect(articles.every(a => a.language === 'japanese')).toBe(true)
  })
})

describe('getEvents', () => {
  it('returns 6 events', () => {
    expect(getEvents()).toHaveLength(6)
  })
})

describe('getUpcomingEvents', () => {
  it('returns only future events', () => {
    const now = new Date().toISOString().split('T')[0]
    getUpcomingEvents().forEach(e => expect(e.date >= now).toBe(true))
  })
})

describe('getPastEvents', () => {
  it('returns only past events', () => {
    const now = new Date().toISOString().split('T')[0]
    getPastEvents().forEach(e => expect(e.date < now).toBe(true))
  })
})

describe('getEventById', () => {
  it('finds event by id', () => {
    expect(getEventById('evt-1')?.title).toBeTruthy()
  })
})

describe('getTimeline', () => {
  it('returns 10 entries sorted by year asc', () => {
    const tl = getTimeline()
    expect(tl).toHaveLength(10)
    expect(tl[0].year).toBeLessThanOrEqual(tl[tl.length - 1].year)
  })
})

describe('getGalleries', () => {
  it('returns all gallery entries', () => {
    expect(getGalleries().length).toBeGreaterThan(0)
  })
})

describe('getGalleryByEventId', () => {
  it('finds gallery by event id', () => {
    expect(getGalleryByEventId('evt-3')?.title).toBeTruthy()
  })
  it('returns undefined when no gallery', () => {
    expect(getGalleryByEventId('evt-1')).toBeUndefined()
  })
})

describe('getActiveAnnouncements', () => {
  it('returns only active announcements', () => {
    getActiveAnnouncements().forEach(a => expect(a.active).toBe(true))
  })
})

import { getAbout } from './data'

describe('getAbout', () => {
  it('returns an about object with required fields', () => {
    const about = getAbout()
    expect(about.tagline).toBeTruthy()
    expect(about.whoWeAre).toBeTruthy()
    expect(about.stats).toHaveLength(3)
    expect(about.whatWeDo).toHaveLength(3)
    expect(about.goals.length).toBeGreaterThanOrEqual(4)
  })
})
