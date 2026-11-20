'use client'

import { useEffect, useRef, useState } from 'react'

const ACCENT = '#2A3F8F'
const POP    = '#D7303A'

const CHANSONS = [
  { artist: 'Édith Piaf',       title: 'La Vie en Rose',          year: '1947', note: 'The quintessential ballad.',                         searchQuery: 'La Vie en Rose Edith Piaf' },
  { artist: 'Jacques Brel',     title: 'Ne me quitte pas',        year: '1959', note: 'A letter to a departing lover.',                     searchQuery: 'Ne me quitte pas Jacques Brel' },
  { artist: 'Serge Gainsbourg', title: 'Je t’aime… moi non plus', year: '1969', note: 'France’s most famous whispered duet.',               searchQuery: 'Je t aime moi non plus Serge Gainsbourg' },
  { artist: 'Carla Bruni',      title: 'Quelqu’un m’a dit',       year: '2003', note: 'Soft, intimate, folk-leaning.',                      searchQuery: 'Quelqu un m a dit Carla Bruni' },
  { artist: 'Stromae',          title: 'Papaoutai',               year: '2013', note: 'Pop built around the question of an absent father.', searchQuery: 'Papaoutai Stromae' },
]

export default function ChansonsJukebox() {
  const [playing, setPlaying] = useState(0)
  const current = CHANSONS[playing]
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Pull a 30-sec preview URL from the public iTunes Search API whenever
  // the user picks a new track. CORS-enabled, no auth, no embed blocks.
  useEffect(() => {
    let cancelled = false
    setPreviewUrl(null)
    setLoading(true)
    fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(current.searchQuery)}&entity=song&limit=1`)
      .then(r => r.json())
      .then((d: { results: Array<{ previewUrl?: string }> }) => {
        if (cancelled) return
        setPreviewUrl(d.results?.[0]?.previewUrl ?? null)
      })
      .catch(() => { if (!cancelled) setPreviewUrl(null) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [current.searchQuery])

  return (
    <section
      className="w-full py-24"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
          style={{ color: ACCENT }}
        >
          Section Signature · The Jukebox
        </p>
        <h2
          className="font-heading font-bold leading-[1.02]"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3.4rem)',
            letterSpacing: '-0.025em',
            paddingBottom: '0.1em',
            maxWidth: '22ch',
          }}
        >
          Five chansons,{' '}
          <span className="italic font-normal" style={{ color: ACCENT }}>
            on rotation.
          </span>
        </h2>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Jukebox illustration */}
          <div className="lg:col-span-5">
            <div
              className="relative mx-auto"
              style={{
                width: 'min(360px, 80vw)',
                aspectRatio: '3/4',
                background: `linear-gradient(180deg, ${ACCENT} 0%, color-mix(in oklab, ${ACCENT} 55%, #000) 100%)`,
                borderRadius: '32px 32px 12px 12px',
                boxShadow: `0 32px 64px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.15), 0 0 0 2px ${POP}`,
                padding: '28px 22px',
              }}
            >
              {/* Marquee screen */}
              <div
                className="relative rounded-sm overflow-hidden h-24 flex items-center justify-center px-4"
                style={{
                  background: '#0D151D',
                  border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: 'inset 0 0 20px rgba(0,0,0,0.6)',
                }}
              >
                <div className="text-center" style={{ color: POP }}>
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-80">Selected</p>
                  <p className="font-heading italic text-base mt-1 leading-tight" style={{ color: '#F4F3EF' }}>
                    {current.title}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] mt-1" style={{ color: POP }}>
                    {current.artist} · {current.year}
                  </p>
                </div>
              </div>

              {/* Spinning record indicator */}
              <div className="flex justify-center mt-6">
                <div
                  className="relative rounded-full"
                  style={{
                    width: 110,
                    height: 110,
                    background: 'radial-gradient(circle at center, #D7303A 0%, #D7303A 20%, #0A0A0A 22%, #141414 40%, #0A0A0A 60%, #141414 85%, #0A0A0A 100%)',
                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5), 0 6px 12px rgba(0,0,0,0.5)',
                    animation: 'cj-spin 4s linear infinite',
                  }}
                >
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ width: 10, height: 10, background: '#0D151D' }}
                  />
                </div>
              </div>

              {/* Button grid */}
              <div className="grid grid-cols-5 gap-2 mt-6">
                {CHANSONS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPlaying(i)}
                    className="aspect-square rounded-sm font-mono text-xs flex items-center justify-center transition-all duration-200"
                    style={{
                      background: playing === i ? '#F4F3EF' : 'rgba(255,255,255,0.08)',
                      color: playing === i ? ACCENT : '#F4F3EF',
                      border: `1px solid ${playing === i ? '#F4F3EF' : 'rgba(255,255,255,0.15)'}`,
                      boxShadow: playing === i ? 'inset 0 2px 4px rgba(0,0,0,0.2)' : '0 2px 0 rgba(0,0,0,0.3)',
                      transform: playing === i ? 'translateY(2px)' : 'translateY(0)',
                    }}
                  >
                    {String.fromCharCode(65 + i)}
                  </button>
                ))}
              </div>

              {/* Decorative base vents */}
              <div className="absolute inset-x-6 bottom-5 flex gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className="flex-1 h-1 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.4)' }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Track info panel */}
          <div className="lg:col-span-7">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              Track {String.fromCharCode(65 + playing)} · Side {playing < 3 ? 'A' : 'B'}
            </p>
            <h3
              className="font-heading italic font-normal leading-[1.05]"
              style={{
                fontSize: 'clamp(1.8rem, 3.4vw, 3rem)',
                letterSpacing: '-0.015em',
                paddingBottom: '0.1em',
                color: 'var(--t-fg)',
              }}
            >
              {current.title}
            </h3>
            <p
              className="font-heading mt-3"
              style={{
                fontSize: 'clamp(1.1rem, 1.4vw, 1.4rem)',
                color: ACCENT,
              }}
            >
              {current.artist} · {current.year}
            </p>
            <p
              className="font-body mt-4 max-w-md text-base leading-relaxed"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              {current.note}
            </p>

            {/* On-site 30-second preview from the free iTunes Search API.
                CORS-enabled, no auth, never refuses to embed. Full-song
                playback for people who want it: Spotify / YouTube buttons. */}
            <div
              className="mt-8 p-6 flex flex-col gap-4"
              style={{
                maxWidth: 520,
                borderRadius: 12,
                border: `1px solid color-mix(in oklab, ${ACCENT} 35%, transparent)`,
                background: 'color-mix(in oklab, var(--t-bg) 92%, #000 8%)',
                boxShadow: `0 12px 28px color-mix(in oklab, ${ACCENT} 20%, transparent)`,
              }}
            >
              <p
                className="font-mono text-[10px] uppercase tracking-[0.25em]"
                style={{ color: 'var(--t-muted-fg)' }}
              >
                Now playing · 30-second preview · {current.year}
              </p>
              <p className="font-heading text-xl leading-tight" style={{ color: 'var(--t-fg)' }}>
                {current.title}
                <span className="font-body text-sm block mt-1" style={{ color: 'var(--t-muted-fg)' }}>
                  by {current.artist}
                </span>
              </p>

              {loading && (
                <p className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: 'var(--t-muted-fg)' }}>
                  Loading preview…
                </p>
              )}
              {!loading && previewUrl && (
                <audio
                  ref={audioRef}
                  key={previewUrl}
                  controls
                  src={previewUrl}
                  className="w-full"
                  style={{ maxWidth: '100%' }}
                />
              )}
              {!loading && !previewUrl && (
                <p className="font-mono text-[10px]" style={{ color: 'var(--t-muted-fg)' }}>
                  Preview unavailable — try Spotify or YouTube below.
                </p>
              )}

              <div className="flex flex-wrap gap-3 mt-1">
                <a
                  href={`https://open.spotify.com/search/${encodeURIComponent(current.searchQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all hover:scale-105"
                  style={{ background: '#1DB954', color: '#000' }}
                >
                  Full song on Spotify ↗
                </a>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(current.searchQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all hover:scale-105"
                  style={{ background: '#FF0000', color: '#fff' }}
                >
                  On YouTube ↗
                </a>
              </div>
            </div>
            <p
              className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em]"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              Pick another button on the jukebox to change the track.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes cj-spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  )
}
