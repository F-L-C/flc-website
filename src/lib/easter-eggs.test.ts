import { describe, it, expect } from 'vitest'
import { matchesKonami, matchesParth, KONAMI_SEQUENCE } from './easter-eggs'

describe('KONAMI_SEQUENCE', () => {
  it('has 8 elements', () => {
    expect(KONAMI_SEQUENCE).toHaveLength(8)
  })
})

describe('matchesKonami', () => {
  it('returns true when buffer tail matches the full sequence', () => {
    expect(matchesKonami([...KONAMI_SEQUENCE])).toBe(true)
  })

  it('returns true when buffer has extra keys before the sequence', () => {
    expect(matchesKonami(['ArrowDown', 'ArrowDown', ...KONAMI_SEQUENCE])).toBe(true)
  })

  it('returns false when buffer is shorter than sequence', () => {
    expect(matchesKonami(KONAMI_SEQUENCE.slice(0, 7))).toBe(false)
  })

  it('returns false when last key is wrong', () => {
    const wrong = [...KONAMI_SEQUENCE.slice(0, 7), 'ArrowUp']
    expect(matchesKonami(wrong)).toBe(false)
  })

  it('returns false for empty buffer', () => {
    expect(matchesKonami([])).toBe(false)
  })
})

describe('matchesParth', () => {
  it('returns true for exact match', () => {
    expect(matchesParth('parth')).toBe(true)
  })

  it('returns true when text ends with parth', () => {
    expect(matchesParth('helloparth')).toBe(true)
  })

  it('is case-insensitive', () => {
    expect(matchesParth('PARTH')).toBe(true)
    expect(matchesParth('Parth')).toBe(true)
    expect(matchesParth('PaRtH')).toBe(true)
  })

  it('returns false when parth is not at the end', () => {
    expect(matchesParth('parthello')).toBe(false)
  })

  it('returns false for unrelated text', () => {
    expect(matchesParth('hello')).toBe(false)
  })

  it('returns false for empty string', () => {
    expect(matchesParth('')).toBe(false)
  })
})
