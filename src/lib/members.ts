import type { Member } from './types'

/** Adjacency map for the 3-3-2 honeycomb grid (8 members, indices 0–7).
 *  Row 1: 0,1,2  |  Row 2 (offset): 3,4,5  |  Row 3: 6,7
 */
export const ADJACENCY: Record<number, number[]> = {
  0: [1, 3, 4],
  1: [0, 2, 3, 4, 5],
  2: [1, 4, 5],
  3: [0, 1, 4, 6, 7],
  4: [0, 1, 2, 3, 5, 6, 7],
  5: [1, 2, 4, 7],
  6: [3, 4, 7],
  7: [3, 4, 5, 6],
}

/** Returns sorted unique joinedYear values from a member list. */
export function getUniqueYears(members: Member[]): number[] {
  return [...new Set(members.map(m => m.joinedYear))].sort((a, b) => a - b)
}

/**
 * Returns the text for each side-label slot in order:
 *   [0] lower-left (\), [1] upper-left (/), [2] top (—)
 * Slots with no language are null. Languages beyond index 2 are ignored.
 */
export function getSideLabelSlots(languages: string[]): [string | null, string | null, string | null] {
  return [languages[0] ?? null, languages[1] ?? null, languages[2] ?? null]
}
