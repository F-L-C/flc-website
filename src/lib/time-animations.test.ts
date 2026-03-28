import { describe, it, expect } from 'vitest'
import { isNightHour, isVisiblePhase, isWitchHour } from './time-animations'

describe('isNightHour', () => {
  it('returns true at midnight (hour 0)', () => {
    const d = new Date(); d.setHours(0, 0, 0, 0)
    expect(isNightHour(d)).toBe(true)
  })
  it('returns true at 1am', () => {
    const d = new Date(); d.setHours(1, 0, 0, 0)
    expect(isNightHour(d)).toBe(true)
  })
  it('returns false at 2am', () => {
    const d = new Date(); d.setHours(2, 0, 0, 0)
    expect(isNightHour(d)).toBe(false)
  })
  it('returns false at noon', () => {
    const d = new Date(); d.setHours(12, 0, 0, 0)
    expect(isNightHour(d)).toBe(false)
  })
})

describe('isVisiblePhase', () => {
  it('returns true at 0ms (start of cycle)', () => {
    expect(isVisiblePhase(0)).toBe(true)
  })
  it('returns true at 119_999ms (1ms before 2-min mark)', () => {
    expect(isVisiblePhase(119_999)).toBe(true)
  })
  it('returns false at 120_000ms (exactly 2 minutes in)', () => {
    expect(isVisiblePhase(120_000)).toBe(false)
  })
  it('returns false at 299_999ms (end of hidden phase)', () => {
    expect(isVisiblePhase(299_999)).toBe(false)
  })
  it('returns true at 300_000ms (next cycle start)', () => {
    expect(isVisiblePhase(300_000)).toBe(true)
  })
  it('works with real-world large timestamps', () => {
    // 1_711_584_000_000 is a valid past Unix timestamp in ms
    expect(typeof isVisiblePhase(1_711_584_000_000)).toBe('boolean')
  })
})

describe('isWitchHour', () => {
  it('returns true at 5pm (hour 17)', () => {
    const d = new Date(); d.setHours(17, 0, 0, 0)
    expect(isWitchHour(d)).toBe(true)
  })
  it('returns false at 4pm (hour 16)', () => {
    const d = new Date(); d.setHours(16, 0, 0, 0)
    expect(isWitchHour(d)).toBe(false)
  })
  it('returns false at 6pm (hour 18)', () => {
    const d = new Date(); d.setHours(18, 0, 0, 0)
    expect(isWitchHour(d)).toBe(false)
  })
  it('returns false at midnight', () => {
    const d = new Date(); d.setHours(0, 0, 0, 0)
    expect(isWitchHour(d)).toBe(false)
  })
})
