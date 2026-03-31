import { describe, it, expect } from 'vitest'
import { getUniqueYears, getSideLabelSlots, computeAdjacency } from './members'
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

describe('computeAdjacency', () => {
  // Standard 3-3-2 layout used for the 8-member hive
  const rows332 = [[0, 1, 2], [3, 4, 5], [6, 7]]
  const adj = computeAdjacency(rows332)

  it('all 8 nodes are present', () => {
    expect(Object.keys(adj)).toHaveLength(8)
  })
  it('adjacency is symmetric', () => {
    for (const [idxStr, neighbours] of Object.entries(adj)) {
      const idx = Number(idxStr)
      for (const n of neighbours) {
        expect(adj[n]).toContain(idx)
      }
    }
  })
  it('adapts correctly for a 4-4 layout', () => {
    const adj44 = computeAdjacency([[0, 1, 2, 3], [4, 5, 6, 7]])
    // Same-row neighbours
    expect(adj44[0]).toContain(1)
    expect(adj44[1]).toContain(2)
    // Cross-row neighbours (row 0 is even → connects j and j-1 in row 1)
    expect(adj44[0]).toContain(4) // j=0 → row1 j=0
    expect(adj44[1]).toContain(4) // j=1 → row1 j=0
    expect(adj44[1]).toContain(5) // j=1 → row1 j=1
    // Symmetry holds
    for (const [idxStr, ns] of Object.entries(adj44)) {
      for (const n of ns) expect(adj44[n]).toContain(Number(idxStr))
    }
  })
})
