'use client'

import { useEffect, useState } from 'react'

export default function CultureClock({
  city,
  tz,
  weather,
}: {
  city: string
  tz: string
  weather: string
}) {
  const accent = 'var(--accent-display, var(--color-primary))'
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  const timeStr = now
    ? new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now)
    : '—:—'

  return (
    <div
      className="inline-flex items-center gap-3 px-4 py-2 rounded-full"
      style={{
        background: 'color-mix(in oklab, var(--t-bg) 70%, transparent)',
        border: `1px solid ${accent}`,
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      {/* Live dot */}
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{
          background: accent,
          boxShadow: `0 0 10px ${accent}`,
          animation: 'cc-pulse 2.4s ease-in-out infinite',
        }}
        aria-hidden="true"
      />
      <span
        className="font-mono text-[10px] uppercase tracking-[0.26em]"
        style={{ color: 'var(--t-fg)' }}
      >
        {city}
      </span>
      <span
        aria-hidden="true"
        className="w-px h-3"
        style={{ background: 'color-mix(in oklab, var(--t-fg) 25%, transparent)' }}
      />
      <span
        className="font-mono text-[10px] tabular-nums"
        style={{ color: 'var(--t-fg)' }}
      >
        {timeStr}
      </span>
      <span
        aria-hidden="true"
        className="w-px h-3"
        style={{ background: 'color-mix(in oklab, var(--t-fg) 25%, transparent)' }}
      />
      <span
        className="font-mono text-[10px] tabular-nums"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {weather}
      </span>
      <style>{`
        @keyframes cc-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.5; transform: scale(0.85); }
        }
      `}</style>
    </div>
  )
}
