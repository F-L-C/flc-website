# WorldLanguageMap — Agent Implementation Guide

> **For Claude Code:** Read this entire file before touching any code. This document is the
> source of truth for implementing, refining, and testing the WorldLanguageMap feature.
> Follow the steps in order. Do not skip the testing section.

---

## Context

- **Project:** `D:\Project\flc-website`
- **Stack:** Next.js 16.2.1, React 19, Tailwind CSS v4, Framer Motion, TypeScript
- **Feature:** Interactive SVG world map on the `/languages` page showing languages by country
- **Map library:** `d3-geo` + `topojson-client` (NOT react-simple-maps — incompatible with React 19)
- **Animation:** Framer Motion (already installed)
- **Data source:** TopoJSON from CDN — `https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json`

---

## Step 0 — Install dependencies (run once)

```bash
npm install d3-geo topojson-client
npm install --save-dev @types/d3-geo @types/topojson-client
```

Verify they installed cleanly with no peer dep errors before proceeding.

---

## Step 1 — Create `src/lib/types.ts` additions

**Append** these interfaces to `src/lib/types.ts` (do not overwrite existing types):

```ts
export interface CountryLanguage {
  name: string
  native: string
  family: string
  speakers: string
  facts: string[]
}

export interface CountryEntry {
  iso: string
  isoNumeric: number
  name: string
  flag: string
  continent: string
  languages: CountryLanguage[]
}
```

---

## Step 2 — Create `data/countries.json`

Create `data/countries.json` at the **project root** (same level as `package.json`).

This file must contain **all ~195 UN-recognised countries**. Each entry follows this schema:

```jsonc
[
  {
    "iso": "CHE",
    "isoNumeric": 756,
    "name": "Switzerland",
    "flag": "🇨🇭",
    "continent": "Europe",
    "languages": [
      {
        "name": "German",
        "native": "Deutsch",
        "family": "Germanic",
        "speakers": "~63% of population",
        "facts": [
          "German is the most widely spoken native language in the EU.",
          "The German alphabet has 26 letters plus 4 special characters (Ä, Ö, Ü, ß)."
        ]
      },
      {
        "name": "French",
        "native": "Français",
        "family": "Romance",
        "speakers": "~23% of population",
        "facts": [
          "French is an official language in 29 countries.",
          "About 45% of modern English words have French origins."
        ]
      }
    ]
  }
]
```

**Rules for the JSON:**
- `isoNumeric` must be the ISO 3166-1 numeric code — this is how map geo features are matched
- Every country must have at least 1 language entry
- Every language must have at least 2 facts
- `family` must be one of the values in the FAMILY_COLORS map (see component below)
- Valid `continent` values: `"Europe"`, `"Asia"`, `"Americas"`, `"Africa"`, `"Oceania"`
- Countries in North America, South America, and the Caribbean all use `"Americas"`

**Priority countries to include first** (most visited on the map):
China (156), India (356), USA (840), Brazil (76), Russia (643), Australia (36),
Canada (124), UK (826), France (250), Germany (276), Japan (392), South Africa (710),
Nigeria (566), Egypt (818), Mexico (484), Indonesia (360), Saudi Arabia (682),
Argentina (32), South Korea (410), Italy (380)

Generate remaining countries using your knowledge of ISO 3166-1 numeric codes and official languages.

---

## Step 3 — Update `src/lib/data.ts`

**Append** this function (do not overwrite existing functions):

```ts
import countriesData from '../../data/countries.json'
import type { CountryEntry } from './types'

export function getCountries(): CountryEntry[] {
  return countriesData as CountryEntry[]
}
```

> Note: The import path `../../data/countries.json` is relative to `src/lib/data.ts`.
> With the `@/*` alias resolving to `./src/*`, you can also use a direct import if preferred,
> but verify it resolves correctly at build time.

---

## Step 4 — Create `src/components/languages/WorldLanguageMap.tsx`

Create this file exactly as specified. It is a `'use client'` component.

```tsx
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

interface MousePos { x: number; y: number }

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
  pos,
}: {
  country: CountryEntry
  factIndex: number
  pos: MousePos
}) {
  return (
    <motion.div
      key={country.iso}
      initial={{ opacity: 0, scale: 0.95, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 6 }}
      transition={{ duration: 0.15 }}
      className="fixed z-50 pointer-events-none"
      style={{
        left: pos.x + 16,
        top: pos.y + 16,
        maxWidth: 280,
      }}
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
      className="fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl p-5 md:hidden"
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

// ─── Legend ───────────────────────────────────────────────────────────────────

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
  const [mousePos, setMousePos] = useState<MousePos>({ x: 0, y: 0 })
  const [geoFeatures, setGeoFeatures] = useState<GeoFeature[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  // Load TopoJSON
  useEffect(() => {
    fetch(GEO_URL)
      .then(r => r.json())
      .then((topo: Topology) => {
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

  // Track mouse for tooltip positioning
  useEffect(() => {
    const handler = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  // Build projection
  const viewConfig = activeContinent ? CONTINENT_VIEW[activeContinent] : WORLD_VIEW
  const projection = geoNaturalEarth1()
    .scale(viewConfig.scale)
    .translate(viewConfig.translate)
  const pathGenerator = geoPath().projection(projection)

  // Helpers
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

  // Countries in the active continent (for prev/next navigation)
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
      className="py-12 px-4"
      style={{ background: '#0f1f21' }}
      aria-label="World Language Map"
    >
      {/* Header controls */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <ContinentChips
            active={activeContinent}
            onSelect={c => {
              setActiveContinent(c)
              setHoveredCountry(null)
              setSelectedCountry(null)
            }}
          />

          {/* Color mode toggle */}
          <div className="flex gap-1 text-xs">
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

        {/* Back to world button */}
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

        {/* Map container */}
        <div
          ref={containerRef}
          className="rounded-xl overflow-hidden relative"
          style={{ background: '#071214' }}
        >
          {isLoading ? (
            <div
              className="flex items-center justify-center text-[#3a6a70] text-sm font-body"
              style={{ height: 480 }}
            >
              Loading map…
            </div>
          ) : (
            <svg
              viewBox="0 0 960 560"
              width="100%"
              style={{ display: 'block' }}
              aria-hidden="true"
            >
              {/* Glow filter for selected country */}
              <defs>
                <filter id="country-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {geoFeatures.map((geo: any) => {
                const country = getCountryByNumeric(geo.id)
                const isInContinent = !activeContinent || country?.continent === activeContinent
                const isHovered = hoveredCountry?.iso === country?.iso
                const isSelected = selectedCountry?.iso === country?.iso
                const pathD = pathGenerator(geo as any)
                if (!pathD) return null

                return (
                  <path
                    key={geo.id}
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
              pos={mousePos}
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
```

---

## Step 5 — Update `src/app/languages/page.tsx`

Find the existing `languages/page.tsx` and:

1. Import the accessor and component at the top:
```tsx
import { getCountries } from '@/lib/data'
import WorldLanguageMap from '@/components/languages/WorldLanguageMap'
```

2. Inside the page component (it is a Server Component), call:
```tsx
const countries = getCountries()
```

3. Add the component **below** `<ClassesPreview />`:
```tsx
<WorldLanguageMap countries={countries} />
```

---

## Step 6 — Verify & Test

### Build check
```bash
npm run build
```
There must be zero TypeScript errors and zero build failures before moving on.

### Dev server check
```bash
npm run dev
```
Open `http://localhost:3000/languages` and verify:

| Check | Expected |
|---|---|
| Map renders | SVG world map visible, no blank area |
| Country colors | Countries colored by language family (default) |
| Hover tooltip (desktop) | Floating tooltip appears near cursor with flag, language name, native script, speaker count, fact |
| Fact rotation | Fact text changes every 4 seconds while hovering |
| Continent chips | Clicking a chip zooms the map to that continent |
| Dimming | Countries outside active continent are faded |
| Back button | "← World View" appears and resets zoom |
| Uniform mode toggle | All countries switch to flat teal |
| Legend | Language family legend appears below map |
| Mobile bottom sheet | On narrow viewport, tapping a country slides up a sheet |
| Prev/Next arrows | Sheet arrows cycle through countries in the continent |

### Known issues to watch for and fix

1. **Tooltip goes off-screen** — if `mousePos.x + 280 > window.innerWidth`, flip the tooltip to render left of cursor. Add this logic to `MapTooltip`.

2. **Countries missing from data** — if `getCountryByNumeric` returns `undefined` for a geo feature, that country will render in the fallback color `#0f2a30` with no tooltip. This is acceptable for territories and disputed areas, but check that all major countries are covered.

3. **`geoPath` returns null** — some TopoJSON features have degenerate geometry. The `if (!pathD) return null` guard handles this.

4. **TypeScript: `topojson-client` types** — if `@types/topojson-client` does not install, add a local `src/types/topojson.d.ts`:
```ts
declare module 'topojson-client' {
  export function feature(topology: any, object: any): any
}
```

5. **Mobile bottom sheet overlaps map** — ensure the map section has `pb-32` on mobile so the last country path is not hidden under the sheet.

6. **Projection mis-alignment for continent zoom** — the `translate` values in `CONTINENT_VIEW` are tuned for a `960×560` viewBox. If the map looks off-center for a continent, adjust the translate values. Increases in `scale` require decreases in translate to keep the continent in frame.

---

## File Summary

| File | Action |
|---|---|
| `data/countries.json` | **Create** — ~195 entries |
| `src/lib/types.ts` | **Append** `CountryLanguage`, `CountryEntry` |
| `src/lib/data.ts` | **Append** `getCountries()` |
| `src/components/languages/WorldLanguageMap.tsx` | **Create** — full component |
| `src/app/languages/page.tsx` | **Edit** — add import + `<WorldLanguageMap />` |

---

## Do Not

- Do not install `react-simple-maps` — it is incompatible with React 19
- Do not add `'use client'` to `languages/page.tsx` — it must remain a Server Component
- Do not use `WidthType.PERCENTAGE` or anything docx-related — wrong file type
- Do not use `localStorage` or browser-only APIs outside of `useEffect`
- Do not add `Co-Authored-By` lines to commit messages (per CLAUDE.md)
- Do not modify `src/app/globals.css` theme variables — use existing `bg-accent`, `text-primary`, `font-heading`, `font-body` classes

---

## Iteration Instructions

After the initial implementation passes all checks in Step 6:

1. **Improve the tooltip position** — clamp it so it never renders outside the viewport
2. **Add smooth zoom transition** — animate the projection change between world and continent view using a `useTransition` or interpolated scale/translate via `requestAnimationFrame`
3. **Keyboard accessibility** — make country paths focusable with `tabIndex` and respond to `Enter`/`Space` to select
4. **Touch pan on mobile** — verify react/d3 SVG handles touch scroll within the map container without conflicting with page scroll
5. **Performance** — if rendering 195 paths causes jank on low-end devices, memoize `pathGenerator(geo)` calls with `useMemo`
