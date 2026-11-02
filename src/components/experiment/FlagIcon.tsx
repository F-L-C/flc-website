import type { SVGProps } from 'react'

type Flag = 'spanish' | 'french' | 'japanese' | 'german' | 'italian'

interface Props extends SVGProps<SVGSVGElement> {
  flag: Flag
  size?: number
}

export default function FlagIcon({ flag, size = 36, ...rest }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 36 36',
    role: 'img' as const,
    'aria-label': flag,
    style: { borderRadius: '999px', display: 'inline-block', ...rest.style },
    ...rest,
  }

  // Clip into a circle so each badge reads as a coin.
  const clipId = `flag-clip-${flag}`
  return (
    <svg {...common}>
      <defs>
        <clipPath id={clipId}>
          <circle cx="18" cy="18" r="17" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {flag === 'spanish' && (
          <>
            <rect x="0" y="0" width="36" height="36" fill="#C60B1E" />
            <rect x="0" y="9" width="36" height="18" fill="#FFC400" />
          </>
        )}
        {flag === 'french' && (
          <>
            <rect x="0" y="0" width="12" height="36" fill="#002654" />
            <rect x="12" y="0" width="12" height="36" fill="#FFFFFF" />
            <rect x="24" y="0" width="12" height="36" fill="#ED2939" />
          </>
        )}
        {flag === 'japanese' && (
          <>
            <rect x="0" y="0" width="36" height="36" fill="#FFFFFF" />
            <circle cx="18" cy="18" r="8" fill="#BC002D" />
          </>
        )}
        {flag === 'german' && (
          <>
            <rect x="0" y="0" width="36" height="12" fill="#000000" />
            <rect x="0" y="12" width="36" height="12" fill="#DD0000" />
            <rect x="0" y="24" width="36" height="12" fill="#FFCE00" />
          </>
        )}
        {flag === 'italian' && (
          <>
            <rect x="0" y="0" width="12" height="36" fill="#009246" />
            <rect x="12" y="0" width="12" height="36" fill="#FFFFFF" />
            <rect x="24" y="0" width="12" height="36" fill="#CE2B37" />
          </>
        )}
      </g>
      <circle cx="18" cy="18" r="17" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
    </svg>
  )
}
