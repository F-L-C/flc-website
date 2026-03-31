'use client'

import { useState, useEffect, useRef } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import { AnimatePresence, motion } from 'framer-motion'
import type { CountryEntry } from '@/lib/types'
import type { Topology } from 'topojson-specification'

// ─── Constants ────────────────────────────────────────────────────────────────

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'

const FAMILY_COLORS: Record<string, { fill: string; stroke: string }> = {
  'Romance':                   { fill: '#1d7a87', stroke: '#23a0b5' },
  'Germanic':                  { fill: '#2d6b8a', stroke: '#3a8aaa' },
  'Slavic':                    { fill: '#3a5a7a', stroke: '#4a7aaa' },
  'Semitic / Afro-Asiatic':    { fill: '#8a6020', stroke: '#aa8030' },
  'Sino-Tibetan':              { fill: '#206a4a', stroke: '#30a070' },
  'Japonic':                   { fill: '#4a4a8a', stroke: '#6a6aaa' },
  'Indo-Aryan / Indo-Iranian': { fill: '#6a4a8a', stroke: '#8a6aaa' },
  'Niger-Congo':               { fill: '#4a7a50', stroke: '#6aaa70' },
  'Austronesian':              { fill: '#6a5a30', stroke: '#8a7a50' },
  'Turkic':                    { fill: '#7a4a3a', stroke: '#aa6a5a' },
  'Other / Isolates':          { fill: '#3a3a4a', stroke: '#5a5a6a' },
}

const CONTINENT_VIEW: Record<string, { scale: number; translate: [number, number] }> = {
  Europe:   { scale: 600,  translate: [280, 560] },
  Asia:     { scale: 320,  translate: [-80, 380] },
  Americas: { scale: 320,  translate: [760, 340] },
  Africa:   { scale: 420,  translate: [220, 180] },
  Oceania:  { scale: 480,  translate: [-100, 60] },
}

const WORLD_VIEW = { scale: 153, translate: [480, 280] as [number, number] }

const CONTINENTS = ['Europe', 'Asia', 'Americas', 'Africa', 'Oceania'] as const

// ─── Types ────────────────────────────────────────────────────────────────────

interface GeoFeature {
  type: string
  id: string | number
  properties: Record<string, unknown>
  geometry: unknown
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ContinentChips({
  active,
  onSelect,
}: {
  active: string | null
  onSelect: (c: string | null) => void
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {CONTINENTS.map(c => (
        <button
          key={c}
          onClick={() => onSelect(active === c ? null : c)}
          className={`px-3 py-1 rounded-full text-xs border transition-colors whitespace-nowrap font-body
            ${active === c
              ? 'bg-accent border-[#23a0b5] text-white'
              : 'bg-transparent border-[#1d7a8766] text-[#8aa] hover:border-[#23a0b5] hover:text-white'
            }`}
        >
          {c}
        </button>
      ))}
    </div>
  )
}

function MapTooltip({
  country,
  factIndex,
}: {
  country: CountryEntry
  factIndex: number
}) {
  const tooltipWidth = 280
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Track mouse imperatively — no parent re-renders
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const el = wrapperRef.current
      if (!el) return
      const offsetX = 16
      const offsetY = 16
      const estimatedHeight = 120 + country.languages.length * 72
      const left =
        e.clientX + offsetX + tooltipWidth > window.innerWidth
          ? e.clientX - tooltipWidth - offsetX
          : e.clientX + offsetX
      const top =
        e.clientY + offsetY + estimatedHeight > window.innerHeight
          ? e.clientY - estimatedHeight - offsetY
          : e.clientY + offsetY
      el.style.left = `${left}px`
      el.style.top = `${top}px`
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [country.languages.length])

  return (
    <motion.div
      ref={wrapperRef}
      key={country.iso}
      initial={{ opacity: 0, scale: 0.95, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 6 }}
      transition={{ duration: 0.15 }}
      className="fixed z-50 pointer-events-none"
      style={{ maxWidth: tooltipWidth }}
    >
      <div
        className="rounded-xl p-4 shadow-2xl text-sm"
        style={{
          background: '#0d2226',
          border: '1px solid #23a0b5',
        }}
      >
        <div className="text-base font-bold mb-2 text-white font-heading">
          {country.flag} {country.name}
        </div>
        {country.languages.map((lang, i) => {
          const fact = lang.facts[factIndex % lang.facts.length]
          return (
            <div
              key={lang.name}
              className={i > 0 ? 'mt-2 pt-2 border-t border-[#1d7a8755]' : ''}
            >
              <div className="font-semibold text-[#7eeeff]">{lang.name}</div>
              <div className="text-[#7a9a9a] text-xs">{lang.native} · {lang.speakers}</div>
              <div className="text-[#b0c8c8] mt-1 italic text-xs leading-relaxed">{fact}</div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

function BottomSheet({
  country,
  factIndex,
  onClose,
  onPrev,
  onNext,
}: {
  country: CountryEntry
  factIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl p-5"
      style={{ background: '#0d2226', border: '1px solid #23a0b5', borderBottom: 'none' }}
    >
      <div className="flex justify-between items-center mb-3">
        <button
          onClick={onPrev}
          className="text-[#23a0b5] w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#1d7a8730] transition-colors"
          aria-label="Previous country"
        >
          ←
        </button>
        <span className="text-base font-bold text-white font-heading">
          {country.flag} {country.name}
        </span>
        <button
          onClick={onNext}
          className="text-[#23a0b5] w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#1d7a8730] transition-colors"
          aria-label="Next country"
        >
          →
        </button>
      </div>

      {country.languages.map((lang, i) => {
        const fact = lang.facts[factIndex % lang.facts.length]
        return (
          <div
            key={lang.name}
            className={`text-sm ${i > 0 ? 'mt-2 pt-2 border-t border-[#1d7a8755]' : ''}`}
          >
            <div className="font-semibold text-[#7eeeff]">{lang.name}</div>
            <div className="text-[#7a9a9a] text-xs">{lang.native} · {lang.speakers}</div>
            <div className="text-[#b0c8c8] mt-1 italic text-xs">{fact}</div>
          </div>
        )
      })}

      <button
        onClick={onClose}
        className="mt-4 w-full text-center text-xs text-[#23a0b5] hover:text-white transition-colors py-1"
      >
        Close
      </button>
    </motion.div>
  )
}

function Legend() {
  return (
    <div className="hidden md:flex flex-wrap gap-x-4 gap-y-1 mt-3">
      {Object.entries(FAMILY_COLORS).map(([family, colors]) => (
        <div key={family} className="flex items-center gap-1.5">
          <div
            className="w-3 h-3 rounded-sm flex-shrink-0"
            style={{ background: colors.fill, border: `1px solid ${colors.stroke}` }}
          />
          <span className="text-[10px] text-[#7a9a9a] font-body">{family}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface Props {
  countries: CountryEntry[]
}

export default function WorldLanguageMap({ countries }: Props) {
  const [colorMode, setColorMode] = useState<'family' | 'uniform'>('family')
  const [activeContinent, setActiveContinent] = useState<string | null>(null)
  const [hoveredCountry, setHoveredCountry] = useState<CountryEntry | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<CountryEntry | null>(null)
  const [factIndex, setFactIndex] = useState(0)
  const [geoFeatures, setGeoFeatures] = useState<GeoFeature[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  // Load TopoJSON
  useEffect(() => {
    fetch(GEO_URL)
      .then(r => r.json())
      .then((topo: Topology) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const fc = feature(topo, (topo.objects as any).countries) as any
        setGeoFeatures(fc.features)
        setIsLoading(false)
      })
      .catch(() => setIsLoading(false))
  }, [])

  // Fact rotation while tooltip is open
  useEffect(() => {
    if (!hoveredCountry && !selectedCountry) return
    const interval = setInterval(() => setFactIndex(i => i + 1), 4000)
    return () => clearInterval(interval)
  }, [hoveredCountry, selectedCountry])

  // Reset fact index when country changes
  useEffect(() => {
    setFactIndex(0)
  }, [hoveredCountry?.iso, selectedCountry?.iso])

  // Build projection
  const viewConfig = activeContinent ? CONTINENT_VIEW[activeContinent] : WORLD_VIEW
  const projection = geoNaturalEarth1()
    .scale(viewConfig.scale)
    .translate(viewConfig.translate)
  const pathGenerator = geoPath().projection(projection)

  const getCountryByNumeric = (id: string | number) =>
    countries.find(c => c.isoNumeric === Number(id))

  const getFill = (country: CountryEntry | undefined, isHovered: boolean) => {
    if (!country) return '#0f2a30'
    if (colorMode === 'uniform') return isHovered ? '#1d7a87' : '#0f2a30'
    const family = country.languages[0]?.family ?? 'Other / Isolates'
    return FAMILY_COLORS[family]?.fill ?? FAMILY_COLORS['Other / Isolates'].fill
  }

  const getStroke = (country: CountryEntry | undefined, isHovered: boolean) => {
    if (isHovered) return '#7eeeff'
    if (!country || colorMode === 'uniform') return '#1d7a8744'
    const family = country.languages[0]?.family ?? 'Other / Isolates'
    return FAMILY_COLORS[family]?.stroke ?? '#1d7a8744'
  }

  const continentCountries = activeContinent
    ? countries.filter(c => c.continent === activeContinent)
    : countries

  const navigateCountry = (direction: 1 | -1) => {
    if (!selectedCountry) return
    const list = continentCountries
    const i = list.findIndex(c => c.iso === selectedCountry.iso)
    const next = list[(i + direction + list.length) % list.length]
    setSelectedCountry(next)
  }

  return (
    <section
      className="py-12 px-4 pb-32 md:pb-12"
      style={{ background: '#152e33' }}
      aria-label="World Language Map"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="font-heading text-2xl md:text-3xl text-white mb-1">Where Our Languages Live</h2>
          <p className="text-[#7a9a9a] text-sm font-body">
            Hover a country to explore its language — facts, native script, and speaker count.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <ContinentChips
            active={activeContinent}
            onSelect={c => {
              setActiveContinent(c)
              setHoveredCountry(null)
              setSelectedCountry(null)
            }}
          />

          <div className="flex gap-1 text-xs flex-shrink-0">
            <button
              onClick={() => setColorMode('family')}
              className={`px-3 py-1 rounded-full border transition-colors font-body
                ${colorMode === 'family'
                  ? 'bg-accent border-[#23a0b5] text-white'
                  : 'border-[#1d7a8766] text-[#8aa] hover:border-[#23a0b5]'
                }`}
            >
              By Family
            </button>
            <button
              onClick={() => setColorMode('uniform')}
              className={`px-3 py-1 rounded-full border transition-colors font-body
                ${colorMode === 'uniform'
                  ? 'bg-accent border-[#23a0b5] text-white'
                  : 'border-[#1d7a8766] text-[#8aa] hover:border-[#23a0b5]'
                }`}
            >
              Uniform
            </button>
          </div>
        </div>

        {/* Back button */}
        <AnimatePresence>
          {activeContinent && (
            <motion.button
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              onClick={() => {
                setActiveContinent(null)
                setSelectedCountry(null)
              }}
              className="mb-3 text-[#23a0b5] text-sm hover:text-white transition-colors font-body"
            >
              ← World View
            </motion.button>
          )}
        </AnimatePresence>

        {/* Map */}
        <div
          ref={containerRef}
          className="rounded-xl overflow-hidden relative"
          style={{ background: '#071214' }}
        >
          {isLoading ? (
            <div
              className="flex items-center justify-center text-[#3a6a70] text-sm font-body"
              style={{ height: 360 }}
            >
              Loading map…
            </div>
          ) : (
            <svg
              viewBox="0 30 960 490"
              width="100%"
              style={{ display: 'block' }}
              aria-hidden="true"
            >
              <defs>
                <filter id="country-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {geoFeatures.map((geo, idx) => {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const geoAny = geo as any
                const country = getCountryByNumeric(geoAny.id)
                const isInContinent = !activeContinent || country?.continent === activeContinent
                const isHovered = hoveredCountry?.iso === country?.iso
                const isSelected = selectedCountry?.iso === country?.iso
                const pathD = pathGenerator(geoAny)
                if (!pathD) return null

                return (
                  <path
                    key={geoAny.id ?? idx}
                    d={pathD}
                    fill={isInContinent ? getFill(country, isHovered || isSelected) : '#0c1e22'}
                    stroke={isInContinent ? getStroke(country, isHovered || isSelected) : '#0f2a3022'}
                    strokeWidth={isHovered || isSelected ? 1 : 0.5}
                    style={{
                      opacity: isInContinent ? 1 : 0.15,
                      cursor: isInContinent && country ? 'pointer' : 'default',
                      transition: 'fill 0.2s, opacity 0.3s',
                      filter: isSelected ? 'url(#country-glow)' : undefined,
                    }}
                    onMouseEnter={() => {
                      if (!isInContinent || !country) return
                      setHoveredCountry(country)
                    }}
                    onMouseLeave={() => setHoveredCountry(null)}
                    onClick={() => {
                      if (!isInContinent || !country) return
                      setSelectedCountry(prev =>
                        prev?.iso === country.iso ? null : country
                      )
                    }}
                  />
                )
              })}
            </svg>
          )}
        </div>

        {/* Legend */}
        {colorMode === 'family' && <Legend />}
      </div>

      {/* Desktop tooltip */}
      <AnimatePresence>
        {hoveredCountry && (
          <div className="hidden md:block">
            <MapTooltip
              country={hoveredCountry}
              factIndex={factIndex}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {selectedCountry && (
          <div className="md:hidden">
            <BottomSheet
              country={selectedCountry}
              factIndex={factIndex}
              onClose={() => setSelectedCountry(null)}
              onPrev={() => navigateCountry(-1)}
              onNext={() => navigateCountry(1)}
            />
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
