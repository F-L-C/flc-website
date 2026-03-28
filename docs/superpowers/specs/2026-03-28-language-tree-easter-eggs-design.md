# Language Family Tree + Easter Eggs — Design Spec
**Date:** 2026-03-28
**Status:** Approved

---

## Overview

Two independent features added to the FLC MITAOE website:

1. **Language Family Tree** — an interactive SVG node graph on the `/languages` page showing how the 5 FLC-taught languages relate to the broader world language families, with educational context nodes for related languages.
2. **Easter Eggs** — two hidden interactions: an arrow-key sequence that triggers a confetti explosion, and typing a name that pops up a sticker.

---

## Feature 1: Language Family Tree

### Placement
A new dark-themed section on the `/languages` page (`src/app/languages/page.tsx`), inserted **above** the existing language cards grid. It renders as a full-width dark band.

### Component
`src/components/languages/LanguageFamilyTree.tsx` — a `'use client'` component using SVG + Framer Motion.

### Visual Design
- Background: `#0f1f21` (site's `--color-text-dark`)
- Section heading: `"Family Tree"` with uppercase label `"Language Origins"` above it, in `font-heading` / `font-body`
- SVG viewBox: `0 0 1020 400`, horizontally scrollable on mobile
- Node types:
  - **Root node** — large teal circle (`#145a62`), label "World Languages"
  - **Family nodes** — ellipses (`#0f2a30`, `#1d7a87` stroke), labels: "Indo-European", "Japonic", "Koreanic", "Austronesian"
  - **Branch nodes** — smaller ellipses, labels: "Romance", "Germanic", "Slavic"
  - **FLC language leaves** — teal circles (`#145a62`), flag emoji + language name, clickable → `/languages/[slug]`
  - **Context leaves** — dark circles (`#182a2c`), dashed border (`#445`), dimmed (opacity 0.4–0.5), non-clickable
- Edges:
  - FLC connections: solid `#1d7a87` bezier paths
  - Context connections: dashed `#555` bezier paths
- Legend at bottom: teal swatch = "FLC taught", grey swatch = "Related language"

### Tree Structure

```
World Languages
├── Indo-European
│   ├── Romance
│   │   ├── 🇪🇸 Spanish     [FLC]
│   │   ├── 🇫🇷 French      [FLC]
│   │   ├── 🇮🇹 Italian     [FLC]
│   │   ├── 🇵🇹 Portuguese  [context]
│   │   └── 🇷🇴 Romanian    [context]
│   ├── Germanic
│   │   ├── 🇩🇪 German      [FLC]
│   │   ├── 🇳🇱 Dutch       [context]
│   │   ├── 🇬🇧 English     [context]
│   │   └── 🇸🇪 Swedish     [context]
│   └── Slavic
│       ├── 🇷🇺 Russian     [context]
│       ├── 🇵🇱 Polish      [context]
│       └── 🇨🇿 Czech       [context]
├── Japonic
│   ├── 🇯🇵 Japanese        [FLC]
│   └── 琉球 Ryukyuan       [context]
├── Koreanic
│   └── 🇰🇷 Korean          [context]
└── Austronesian
    ├── 🇲🇾 Malay           [context]
    ├── 🇮🇩 Indonesian      [context]
    └── 🇵🇭 Filipino        [context]
```

### Animation
- Framer Motion `useInView` (triggerOnce) — when the section scrolls into view, nodes stagger-fade in from `opacity: 0, scale: 0.7` to `opacity: 1, scale: 1`
- Stagger delay: `0.04s` per node, root first, then families, branches, leaves
- FLC leaf nodes: `whileHover` glow ring (box-shadow / filter: `drop-shadow(0 0 8px #1d7a87)`)
- Context nodes: no hover effect

### Interaction
- FLC language nodes: `cursor: pointer`, `onClick` navigates to `/languages/[slug]` via Next.js `<Link>` wrapper or `router.push`
- Context nodes: `cursor: default`, no click handler, `pointer-events: none`

---

## Feature 2: Easter Eggs

### Component
`src/components/layout/EasterEggs.tsx` — a single `'use client'` component registered in `src/app/layout.tsx` alongside `CursorTrail`. One `window.addEventListener('keydown')` handles all sequences.

### Easter Egg A: Arrow Confetti (Konami-style)

**Trigger:** ↑ ↑ ↓ ↓ ← → ← → typed anywhere on the site (8-key sequence).

**Effect:**
- 60 language name pills spawn at the bottom of the viewport in randomised horizontal positions
- Each pill travels the full viewport height upward, fading out as it exits the top
- Staggered launch: `0.045s` delay between each pill
- Per-pill randomisation: x position, tilt angle (`±12deg`), duration (`3.2–5.0s`), travel height (viewport height + `80–140px` extra)
- Pills cycle through: `Español`, `Français`, `日本語`, `Deutsch`, `Italiano`
- Pill styles: rounded pill shape, brand palette (teal `#145a62` / accent `#1d7a87` / dark `#0f1f21`), white/light text
- After `~5.7s` total, all pills are removed from the DOM
- **Cooldown:** 4.5s — sequence cannot re-trigger while animation is running

**Implementation note:** Pills are absolutely positioned `<div>` elements appended to a fixed overlay container (`position: fixed; inset: 0; pointer-events: none; z-index: 9999`). CSS `@keyframes` handles the float animation. No library needed.

### Easter Egg B: Parth Sticker

**Trigger:** User types `parth` (case-insensitive) anywhere on the site, letter by letter.

**Effect:**
- `parth-sticker.png` appears in the **bottom-right corner** of the viewport
- Entrance: fade + slight scale-up (`opacity: 0, scale: 0.85` → `opacity: 1, scale: 1`) over `0.3s`
- Visible for **3 seconds**
- Exit: fade out over `0.4s`, then removed from DOM
- Position: `position: fixed; bottom: 24px; right: 24px`, image width `180px`
- Cannot re-trigger while visible

**Image asset:** `public/easter-eggs/parth-sticker.png` (move from project root).

### Shared key buffer logic
Both easter eggs share one `keydown` listener. The handler maintains:
- `arrowBuffer: string[]` — last 8 arrow/direction keys, checked against the confetti sequence
- `textBuffer: string` — last 10 alphanumeric characters typed, checked for `"parth"` substring

Buffer resets on wrong key (arrow buffer) or on trigger (text buffer after match).

---

## Files to Create / Modify

| Action | Path |
|--------|------|
| Create | `src/components/languages/LanguageFamilyTree.tsx` |
| Create | `src/components/layout/EasterEggs.tsx` |
| Modify | `src/app/languages/page.tsx` — add `<LanguageFamilyTree />` above cards grid |
| Modify | `src/app/layout.tsx` — add `<EasterEggs />` |
| Move   | `parth-sticker.png` → `public/easter-eggs/parth-sticker.png` |

No new npm dependencies required.

---

## Out of Scope
- No changes to `data/languages.json` (context nodes are hardcoded in the tree component)
- No mobile touch gesture support for easter eggs (keyboard-only)
- No analytics tracking for easter egg triggers
