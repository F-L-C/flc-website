export const KONAMI_SEQUENCE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
] as const

export function matchesKonami(buffer: string[]): boolean {
  if (buffer.length < KONAMI_SEQUENCE.length) return false
  const tail = buffer.slice(-KONAMI_SEQUENCE.length)
  return tail.every((key, i) => key === KONAMI_SEQUENCE[i])
}

export function matchesMeeting(buffer: string): boolean {
  return buffer.toLowerCase().endsWith('meeting')
}
