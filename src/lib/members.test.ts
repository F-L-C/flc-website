import { describe, it, expect } from 'vitest'
import { getUniqueYears, getSideLabelSlots, ADJACENCY } from './members'
import type { Member } from './types'

const stub = (year: number): Member => ({
  id: `m-${year}`,
  name: 'Test',
  photo: '/img.png',
  gifPhoto: '/img.gif',
  role: 'General Member',
  languages: [],
  bio: '',
  funFact: '',
  joinedYear: year,
})

describe('getUniqueYears', () => {
  it('returns sorted unique years', () => {
    const members = [stub(2022), stub(2021), stub(2022), stub(2024)]
    expect(getUniqueYears(members)).toEqual([2021, 2022, 2024])
  })
  it('returns empty array for empty input', () => {
    expect(getUniqueYears([])).toEqual([])
  })
})

describe('getSideLabelSlots', () => {
  it('fills slots left-to-right, nulls for missing', () => {
    expect(getSideLabelSlots(['french'])).toEqual(['french', null, null])
    expect(getSideLabelSlots(['french', 'italian'])).toEqual(['french', 'italian', null])
    expect(getSideLabelSlots(['a', 'b', 'c'])).toEqual(['a', 'b', 'c'])
  })
  it('handles empty array', () => {
    expect(getSideLabelSlots([])).toEqual([null, null, null])
  })
  it('truncates languages beyond 3', () => {
    expect(getSideLabelSlots(['a', 'b', 'c', 'd'])).toEqual(['a', 'b', 'c'])
  })
})

describe('ADJACENCY', () => {
  it('all 8 nodes are present', () => {
    expect(Object.keys(ADJACENCY)).toHaveLength(8)
  })
  it('adjacency is symmetric', () => {
    for (const [idxStr, neighbours] of Object.entries(ADJACENCY)) {
      const idx = Number(idxStr)
      for (const n of neighbours) {
        expect(ADJACENCY[n]).toContain(idx)
      }
    }
  })
})
