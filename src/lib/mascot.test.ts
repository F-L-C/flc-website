import { describe, it, expect } from 'vitest'
import {
  shouldAutoExpand,
  getInitialTipIndex,
  advanceTipIndex,
  getTodayISO,
  TIPS,
} from './mascot'

describe('getTodayISO', () => {
  it('returns a date string matching today in YYYY-MM-DD format', () => {
    const result = getTodayISO()
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    const [year, month, day] = result.split('-').map(Number)
    const now = new Date()
    expect(year).toBe(now.getFullYear())
    expect(month).toBe(now.getMonth() + 1)
    expect(day).toBe(now.getDate())
  })
})

describe('shouldAutoExpand', () => {
  it('returns true when lastSeen is null (first ever visit)', () => {
    expect(shouldAutoExpand(null, '2026-03-28')).toBe(true)
  })
  it('returns true when lastSeen is a different date', () => {
    expect(shouldAutoExpand('2026-03-27', '2026-03-28')).toBe(true)
  })
  it('returns false when lastSeen equals today', () => {
    expect(shouldAutoExpand('2026-03-28', '2026-03-28')).toBe(false)
  })
})

describe('getInitialTipIndex', () => {
  it('returns 0 when stored is null', () => {
    expect(getInitialTipIndex(null)).toBe(0)
  })
  it('returns the parsed number for a valid stored value', () => {
    expect(getInitialTipIndex('3')).toBe(3)
  })
  it('returns 0 for a stored value of "0"', () => {
    expect(getInitialTipIndex('0')).toBe(0)
  })
  it('returns 0 for a non-numeric string', () => {
    expect(getInitialTipIndex('abc')).toBe(0)
  })
  it('returns 0 for a negative number', () => {
    expect(getInitialTipIndex('-1')).toBe(0)
  })
  it('returns 0 for an out-of-range index', () => {
    expect(getInitialTipIndex(String(TIPS.length))).toBe(0)
  })
})

describe('advanceTipIndex', () => {
  it('increments from 0 to 1', () => {
    expect(advanceTipIndex(0)).toBe(1)
  })
  it('increments within range', () => {
    const mid = Math.floor(TIPS.length / 2)
    expect(advanceTipIndex(mid)).toBe(mid + 1)
  })
  it('wraps from last index back to 0', () => {
    expect(advanceTipIndex(TIPS.length - 1)).toBe(0)
  })
})
