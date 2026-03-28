import { describe, it, expect } from 'vitest'
import { getClasses } from './data'

describe('getClasses', () => {
  it('returns 5 classes — one per language', () => {
    expect(getClasses()).toHaveLength(5)
  })

  it('each class has required top-level fields', () => {
    for (const c of getClasses()) {
      expect(c).toHaveProperty('languageId')
      expect(c).toHaveProperty('name')
      expect(c).toHaveProperty('flag')
      expect(c).toHaveProperty('sessions')
      expect(c).toHaveProperty('level')
      expect(c).toHaveProperty('signUpUrl')
    }
  })

  it('each class has at least one session with day, time, location', () => {
    for (const c of getClasses()) {
      expect(c.sessions.length).toBeGreaterThan(0)
      for (const s of c.sessions) {
        expect(s).toHaveProperty('day')
        expect(s).toHaveProperty('time')
        expect(s).toHaveProperty('location')
      }
    }
  })

  it('contains the five expected language ids', () => {
    const ids = getClasses().map(c => c.languageId)
    expect(ids).toContain('spanish')
    expect(ids).toContain('french')
    expect(ids).toContain('japanese')
    expect(ids).toContain('german')
    expect(ids).toContain('italian')
  })

  it('multi-session languages have the correct count', () => {
    const byId = Object.fromEntries(getClasses().map(c => [c.languageId, c]))
    expect(byId['spanish'].sessions).toHaveLength(2)
    expect(byId['french'].sessions).toHaveLength(1)
    expect(byId['japanese'].sessions).toHaveLength(2)
    expect(byId['german'].sessions).toHaveLength(1)
    expect(byId['italian'].sessions).toHaveLength(2)
  })
})
