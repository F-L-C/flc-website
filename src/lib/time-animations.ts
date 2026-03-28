/**
 * Pure time-check helpers for time-based animation components.
 * No DOM or browser dependencies — safe to unit test with Vitest.
 * Note: hour checks use local time (getHours()), not UTC — easter eggs fire at the visitor's local midnight and 5pm.
 */

/** Returns true when the local hour is 0 or 1 — the 12am–2am ghost window. */
export function isNightHour(date: Date): boolean {
  const h = date.getHours()
  return h === 0 || h === 1
}

/**
 * Returns true when the wall-clock position within the 5-minute cycle
 * falls in the first 2-minute visible phase.
 *
 * Cycle: 0–119_999ms → visible (2 min), 120_000–299_999ms → hidden (3 min), then repeats.
 */
export function isVisiblePhase(nowMs: number): boolean {
  return nowMs % 300_000 < 120_000
}

/** Returns true when the local hour is 17 — the 5pm witch window. */
export function isWitchHour(date: Date): boolean {
  return date.getHours() === 17
}
