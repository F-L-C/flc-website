# Where Our Languages Live — World Language Map

**Date:** 2026-03-28
**Feature:** Interactive linguistic world atlas on the Languages page
**Placement:** Below `<ClassesPreview />` in `src/app/languages/page.tsx`

---

## Overview

A fully interactive 2D SVG world map that functions as a linguistic atlas. Every country is hoverable. Hovering reveals the primary language(s) spoken in that country — speaker count, native script, and a fun fact. Countries with multiple languages show all of them stacked in the tooltip. No CTAs, no redirects, no FLC-specific branding — all world languages are treated equally.

---

## User Interaction Flow

### World View (default)
- Full world map rendered in dark theme matching site palette (`#0f1f21` background)
- Countries colored by **language family** by default (toggle to uniform teal)
- **Continent chips** at the top: Europe · Asia · Americas · Africa · Oceania
- Click a continent chip **or** click directly on a continent region → zooms into that continent
- Hovering a country shows a floating tooltip (desktop) or bottom sheet (mobile)

### Continent Zoom View
- Map zooms and centers on the selected continent
- Countries inside the continent: full color, interactive
- Countries outside: dimmed/faded (`opacity: 0.15`), non-interactive
- A dashed teal border outlines the active continent's boundary
- A **← World View** back button is always visible (top-left of map + in-map overlay)
- Selecting a country shows the tooltip with **prev/next arrows** to cycle through all countries in that continent (wraps around)

### Tooltip (desktop — floating near cursor)
- Country flag emoji + country name
- Language name + native script + approximate speaker count
- One fun fact (rotates through the `facts[]` array every 4s while tooltip is open)
- If the country has multiple languages: each language shown as a stacked row
- No buttons, no links, no "learn more"

### Mobile (bottom sheet)
- Tap a country → bottom sheet slides up with the same info
- Prev/next arrows inside the sheet to cycle countries in the continent
- Continent chips remain at top for navigation
- Map is pannable/scrollable within its container

---

## Coloring System

Two modes, toggled via a control in the top-right of the component. Default: Language Family.

### Language Family (default)
Each language family maps to a distinct hue within the dark teal palette:

| Family | Fill | Stroke |
|---|---|---|
| Romance | `#1d7a87` | `#23a0b5` |
| Germanic | `#2d6b8a` | `#3a8aaa` |
| Slavic | `#3a5a7a` | `#4a7aaa` |
| Semitic / Afro-Asiatic | `#8a6020` | `#aa8030` |
| Sino-Tibetan | `#206a4a` | `#30a070` |
| Japonic | `#4a4a8a` | `#6a6aaa` |
| Indo-Aryan / Indo-Iranian | `#6a4a8a` | `#8a6aaa` |
| Niger-Congo | `#4a7a50` | `#6aaa70` |
| Austronesian | `#6a5a30` | `#8a7a50` |
| Turkic | `#7a4a3a` | `#aa6a5a` |
| Other / Isolates | `#3a3a4a` | `#5a5a6a` |

Selected country: bright white-teal border (`#7eeeff`) with a glow filter, regardless of mode.

### Uniform Mode
All countries: `#0f2a30` fill, `#1d7a8744` border. Hovered/selected country: `#1d7a87` fill, `#23a0b5` border with glow.

---

## Data

### `data/countries.json` — shape per entry

```jsonc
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
    },
    {
      "name": "Italian",
      "native": "Italiano",
      "family": "Romance",
      "speakers": "~8% of population",
      "facts": [
        "Italian is the closest living language to Latin.",
        "Italy has more UNESCO World Heritage Sites than any other country."
      ]
    }
  ]
}
```

Countries covered: all ~195 UN-recognised countries. Each entry has 1–4 languages. Facts are 2–3 per language, drawn from existing `languages.json` where applicable and newly authored for all other world languages.

---

## Component Architecture

### `WorldLanguageMap.tsx` — single `'use client'` component

Internal state:
- `colorMode: 'family' | 'uniform'` — toggle between coloring systems
- `activeContinent: string | null` — which continent is zoomed (null = world view)
- `hoveredCountry: CountryEntry | null` — which country tooltip is showing
- `selectedCountry: CountryEntry | null` — for prev/next navigation
- `factIndex: number` — rotating fact index, incremented by interval while tooltip open

Sub-components (internal, not exported):
- `<MapTooltip />` — floating tooltip for desktop
- `<BottomSheet />` — slide-up panel for mobile (CSS media query controlled)
- `<ContinentChips />` — the navigation pill buttons

### react-simple-maps
Install: `npm install react-simple-maps`

Uses `<ComposableMap>`, `<Geographies>`, `<Geography>` from `react-simple-maps`. GeoJSON source: `https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json` (TopoJSON, ~95kb). Each Geography feature has a numeric `id` property (ISO 3166-1 numeric code). Countries are matched to `countries.json` by `isoNumeric` — every entry in `countries.json` carries both `iso` (alpha-3, human-readable) and `isoNumeric` (integer, used for map matching).

Continent zoom uses react-simple-maps' `<ZoomableGroup>` or manual `center` + `zoom` props on `<ComposableMap>` driven by a continent → `{center, zoom}` lookup table.

### `src/lib/data.ts`
Add:
```ts
export function getCountries(): CountryEntry[] {
  return countriesData as CountryEntry[]
}
```

### `src/lib/types.ts`
Add:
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

## Animation

- Country hover: Framer Motion `whileHover` scale + fill color transition (already installed)
- Tooltip appearance: Framer Motion `AnimatePresence` + `initial/animate/exit` fade+translate
- Bottom sheet (mobile): slide up from `y: 100%` to `y: 0`
- Fact rotation: `setInterval` (4000ms) on tooltip open, cleared on close
- Continent zoom transition: CSS transition on `ComposableMap` zoom/center props
- Selected country glow: SVG `<filter>` with `feGaussianBlur` (matches `LanguageFamilyTree` pattern)

---

## Mobile Behaviour

- Breakpoint: `768px` — below this, tooltip becomes bottom sheet
- Bottom sheet: fixed position, `z-index: 50`, slides up with Framer Motion
- Continent chips: horizontally scrollable row on mobile
- Map container: `overflow: hidden`, map itself pannable via react-simple-maps touch support
- Toggle: collapses to icon-only on very small screens (`< 400px`)

---

## Background & Theme

Section wrapper uses `background: #0f1f21` (same as `LanguageFamilyTree`), so it reads as one cohesive dark band when the two sections sit near each other. Ocean/map background: `#071214`. No white backgrounds anywhere in this component.

---

## Files Changed

| File | Change |
|---|---|
| `data/countries.json` | **Create** — ~195 country entries |
| `src/lib/types.ts` | Add `CountryLanguage`, `CountryEntry` interfaces |
| `src/lib/data.ts` | Add `getCountries()` accessor |
| `src/components/languages/WorldLanguageMap.tsx` | **Create** — full component |
| `src/app/languages/page.tsx` | Add `<WorldLanguageMap countries={countries} />` below `<ClassesPreview />` |

Dependencies to install: `react-simple-maps` + `@types/react-simple-maps` (if available, otherwise inline types).

---

## Out of Scope

- No language learning links or redirects from the map
- No FLC-specific highlighting (all world languages equal)
- No search/filter by language name
- No offline GeoJSON bundling (CDN TopoJSON is acceptable for a static site)
