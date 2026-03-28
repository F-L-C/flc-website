// src/lib/mascot.ts

export interface Tip {
  text: string
  cta: string | null
  href: string | null
}

export const TIPS: Tip[] = [
  {
    text: "Hey there! I'm Lingua, your FLC guide. Let me show you around! 👋",
    cta: null,
    href: null,
  },
  {
    text: "We have exciting workshops coming up this semester 🎉",
    cta: "View Events →",
    href: "/events",
  },
  {
    text: "Did you know Japanese has 3 separate writing systems? 🇯🇵",
    cta: "Explore Japanese →",
    href: "/languages/japanese",
  },
  {
    text: "Explore our interactive world language map 🗺️",
    cta: "See the Map →",
    href: "/languages",
  },
  {
    text: "Spanish is spoken in over 20 countries — the 2nd most spoken language on Earth 🌎",
    cta: "Learn Spanish →",
    href: "/languages/spanish",
  },
  {
    text: "Free language classes every week — sign up now! 📚",
    cta: "View Classes →",
    href: "/classes",
  },
]

export const STORAGE_KEY_LAST_SEEN = 'lingua_last_seen'
export const STORAGE_KEY_TIP_INDEX = 'lingua_tip_index'

/** Returns today's date as YYYY-MM-DD in local time. */
export function getTodayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * Returns true if the widget should auto-expand (first visit today).
 * lastSeen: value from localStorage, or null if never set.
 * today: YYYY-MM-DD string as returned by getTodayISO().
 */
export function shouldAutoExpand(lastSeen: string | null, today: string): boolean {
  return lastSeen !== today
}

/**
 * Parses the stored tip index from localStorage.
 * Returns 0 if stored value is absent, non-numeric, negative, or >= TIPS.length.
 * Note: validity is defined relative to the current TIPS array length.
 */
export function getInitialTipIndex(stored: string | null): number {
  if (stored === null) return 0
  const n = parseInt(stored, 10)
  if (isNaN(n) || n < 0 || n >= TIPS.length) return 0
  return n
}

/**
 * Returns the next tip index, wrapping around after the last tip.
 */
export function advanceTipIndex(current: number): number {
  return (current + 1) % TIPS.length
}
