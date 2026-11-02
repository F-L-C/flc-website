'use client'

// Dynamic palette per flag, drives flag-coloured confetti on the quiz
// scorecard. Keys match CountryFlagSvg's `code` prop.
export const FLAG_COLORS: Record<string, string[]> = {
  IT: ['#009246', '#F1F2F1', '#CE2B37'],
  FR: ['#0055A4', '#FFFFFF', '#EF4135'],
  ES: ['#AA151B', '#F1BF00'],
  DE: ['#000000', '#DD0000', '#FFCE00'],
  JP: ['#BC002D', '#FFFFFF'],
}
export function flagPalette(code?: string | null): string[] {
  if (!code) return ['#17636A', '#F4F3EF']
  return FLAG_COLORS[code.toUpperCase()] ?? ['#17636A', '#F4F3EF']
}

export default function CountryFlagSvg({
  code,
  className,
}: {
  code: string
  className?: string
}) {
  switch (code.toUpperCase()) {
    case 'IT':
      return (
        <svg viewBox="0 0 3 2" className={className} role="img" aria-label="Flag of Italy">
          <rect width="1" height="2" x="0" fill="#009246" />
          <rect width="1" height="2" x="1" fill="#F1F2F1" />
          <rect width="1" height="2" x="2" fill="#CE2B37" />
        </svg>
      )
    case 'FR':
      return (
        <svg viewBox="0 0 3 2" className={className} role="img" aria-label="Flag of France">
          <rect width="1" height="2" x="0" fill="#0055A4" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#EF4135" />
        </svg>
      )
    case 'ES':
      return (
        <svg viewBox="0 0 3 2" className={className} role="img" aria-label="Flag of Spain">
          <rect width="3" height="0.5" y="0" fill="#AA151B" />
          <rect width="3" height="1"   y="0.5" fill="#F1BF00" />
          <rect width="3" height="0.5" y="1.5" fill="#AA151B" />
        </svg>
      )
    case 'DE':
      return (
        <svg viewBox="0 0 3 2" className={className} role="img" aria-label="Flag of Germany">
          <rect width="3" height="0.667" y="0"     fill="#000000" />
          <rect width="3" height="0.667" y="0.667" fill="#DD0000" />
          <rect width="3" height="0.666" y="1.333" fill="#FFCE00" />
        </svg>
      )
    case 'JP':
      return (
        <svg viewBox="0 0 3 2" className={className} role="img" aria-label="Flag of Japan">
          <rect width="3" height="2" fill="#FFFFFF" />
          <circle cx="1.5" cy="1" r="0.6" fill="#BC002D" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 3 2" className={className} role="img" aria-label="Flag">
          <rect width="3" height="2" fill="var(--color-primary)" opacity="0.3" />
        </svg>
      )
  }
}
