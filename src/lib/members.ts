import type { Member } from './types'

/**
 * Computes adjacency for any honeycomb row arrangement.
 *
 * Centers are computed in normalised units (hex width = 1):
 *   x = j × 1.5 + 0.5 + (odd row ? 0.75 : 0)
 *   y = rowIndex × 0.433          (vertical step = H×0.5, H = 0.866)
 *
 * Two hexes are neighbours when their centre distance < 1.55 units,
 * which covers same-row (d = 1.5) and cross-row (d ≈ 0.866) pairs.
 */
export function computeAdjacency(rows: number[][]): Record<number, number[]> {
  const centers = new Map<number, [number, number]>()

  for (let r = 0; r < rows.length; r++) {
    const xOffset = r % 2 === 1 ? 0.75 : 0
    for (let j = 0; j < rows[r].length; j++) {
      centers.set(rows[r][j], [j * 1.5 + 0.5 + xOffset, r * 0.433])
    }
  }

  const adj: Record<number, number[]> = {}
  const indices = [...centers.keys()]
  for (const idx of indices) adj[idx] = []

  for (let i = 0; i < indices.length; i++) {
    for (let k = i + 1; k < indices.length; k++) {
      const a = indices[i], b = indices[k]
      const [ax, ay] = centers.get(a)!
      const [bx, by] = centers.get(b)!
      if (Math.hypot(bx - ax, by - ay) < 1.55) {
        adj[a].push(b)
        adj[b].push(a)
      }
    }
  }

  return adj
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
