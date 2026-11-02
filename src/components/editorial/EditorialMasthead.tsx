'use client'

import { useEffect, useState } from 'react'

export default function EditorialMasthead({ issueNo = 7 }: { issueNo?: number }) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  const year = now?.getFullYear() ?? 2026
  const vol = roman(year - 2019 + 1)
  const dateStr = now
    ? now.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' }).toUpperCase()
    : '—'
  const timeStr = now
    ? now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : '—'

  return (
    <div
      className="fixed top-[72px] left-0 right-0 z-30 border-b"
      style={{
        background: 'color-mix(in oklab, var(--t-fg) 6%, var(--t-bg))',
        borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-2 flex items-center justify-between gap-6 font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--t-fg)' }}>
        <span className="shrink-0">
          <span className="opacity-60">Vol.</span> {vol}
          <span className="mx-2 opacity-30">·</span>
          <span className="opacity-60">N°</span> {String(issueNo).padStart(2, '0')}
        </span>
        <span className="hidden md:inline shrink-0 opacity-70">{dateStr}</span>
        <span className="hidden md:inline shrink-0 opacity-50">Pune, India</span>
        <span className="shrink-0 flex items-center gap-2">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ background: 'var(--color-primary)', boxShadow: '0 0 10px var(--color-primary)' }}
            aria-hidden="true"
          />
          <span className="opacity-80">Reading room open</span>
          <span className="opacity-40 hidden sm:inline">· {timeStr}</span>
        </span>
      </div>
    </div>
  )
}

function roman(n: number): string {
  const map: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ]
  let out = ''
  for (const [v, s] of map) { while (n >= v) { out += s; n -= v } }
  return out
}
