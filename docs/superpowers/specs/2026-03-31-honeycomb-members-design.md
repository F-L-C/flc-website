# Honeycomb Member Page — Design Spec

**Date:** 2026-03-31
**Status:** Approved

---

## Overview

Replace the current square-card grid on `/members` with a fixed-area honeycomb layout. Each member occupies one hexagon. Hovering cycles photos inside the hex; clicking expands it in place while surrounding hexes compress — a pressure-based layout where nothing escapes the fixed boundary. The language filter is replaced with a batch-year filter.

---

## Files Affected

| File | Change |
|------|--------|
| `src/app/members/page.tsx` | Update subtitle copy; pass `joinedYears` to filter |
| `src/components/members/MembersFilter.tsx` | Replace language filter with batch-year filter; render `HiveGrid` instead of card grid |
| `src/components/members/MemberCard.tsx` | **Delete** — replaced by `HiveGrid` + `HexCell` |
| `src/components/members/HiveGrid.tsx` | **New** — fixed-area hive container, manages active/neighbour state |
| `src/components/members/HexCell.tsx` | **New** — single hexagon: photo, name, side labels, hover/expand behaviour |

---

## Layout

### Container

- `HiveGrid` renders a fixed-area container: `width: 100%`, `max-width: 900px`, `aspect-ratio: 16/9`, centered, `overflow: hidden`
- No scrolling inside the hive — everything stays within the boundary
- A thin dashed border (`border: 1px dashed primary/20`) optionally marks the area in dev; removed in production

### Honeycomb arrangement — 3 – 3 – 2

```
Row 1 (3 hexes):   [0]  [1]  [2]
Row 2 (3 hexes, offset right):    [3]  [4]  [5]
Row 3 (2 hexes):   [6]  [7]
```

- Rows are `display: flex; gap: Xpx`
- Even rows offset by half a hex width + half a gap (`margin-left`)
- Rows overlap vertically by `margin-top: -Y` to create the tight honeycomb tessellation
- Exact `X`, `Y` values computed so the 8 hexes fill `aspect-ratio: 16/9` comfortably without overflow

### Adjacency map (for neighbour detection)

```ts
const ADJACENCY: Record<number, number[]> = {
  0: [1, 3, 4],
  1: [0, 2, 3, 4, 5],
  2: [1, 4, 5],
  3: [0, 1, 4, 6, 7],
  4: [0, 1, 2, 3, 5, 6, 7],
  5: [1, 2, 4, 7],
  6: [3, 4, 7],
  7: [3, 4, 5, 6],
}
```

---

## Batch-Year Filter

- Replaces the language pill filter
- Derives unique years from `members.map(m => m.joinedYear).sort()`
- Pills: `All` + one per year (e.g. `2021 · 2022 · 2024`)
- **Filtering behaviour:** non-matching hexes do **not** disappear — they dim to ~30% opacity and blur slightly. This preserves the hive shape. Matching hexes remain fully visible.
- Active pill: `bg-primary text-white`; inactive: `border border-muted hover:border-primary`

---

## HexCell — States

### Hex geometry

```css
clip-path: polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%);
```

Base size: `--hex-size: 88px`, height = `calc(var(--hex-size) * 0.886)`

### Idle

- Member photo fills the hex (`object-fit: cover`, clipped to polygon)
- Name centered over photo (`font-heading`, small, white, semi-transparent backdrop)
- Language side labels visible (see below)

### Hover (Framer Motion `whileHover`)

- Hex brightens (`background` overlay dims slightly)
- Photo cycles: `photo` → `gifPhoto` → `photo` on a 900 ms interval (`setInterval` in `useEffect`, cleared on `mouseLeave`). The `Member` type has exactly 2 photo fields so the cycle is 2-image only.
  - Crossfade via `opacity` transition on the outgoing image
- Direct neighbours dim to 70% opacity — no blur on hover, only on click

### Clicked / Expanded (Framer Motion `layout` + `animate`)

- `activeId` state lives in `HiveGrid`, passed down as props
- Active hex:
  - Scales to `--hex-size: 176px` (2×)
  - Shows expanded content (see below)
  - `z-index: 20`
- Direct neighbours: scale to `62px`, `opacity: 0.42`, `filter: blur(1.5px)`
- All others: scale to `72px`, `opacity: 0.58`, `filter: blur(0.5px)`
- Transitions: `width/height` with `cubic-bezier(0.34, 1.4, 0.64, 1)` (slight spring overshoot), duration 0.55s; `opacity/filter` ease 0.4s
- Collapse: click active hex again, or press `Esc` (`keydown` listener in `HiveGrid`)

### Expanded hex content

All centred, revealed via `opacity` fade-in after scale animation:

1. Avatar — 56px circle, `border: 2px solid white`
2. Name — `font-heading`, 13px, white
3. Role — `font-body`, 9px, `color: accent`
4. Languages — full list, `font-body`, 8.5px, `color: muted`
5. Fun fact — italic quote, 8px, `opacity: 0.8`

Language side labels fade out (`opacity: 0`) when hex is expanded.

---

## Language Side Labels

Text sits parallel to the left-side faces of each hex, hugging the edge (~10px inward from the polygon boundary).

| Slot | Side | CSS rotation | Position (% of hex) |
|------|------|-------------|----------------------|
| Language 1 | Lower-left | `rotate(60deg)` | `left: 17.5%, top: 71%` |
| Language 2 | Upper-left | `rotate(-60deg)` | `left: 17.5%, top: 29%` |
| Language 3 | Top | `rotate(0deg)` | `left: 50%, top: 8%` |

- `transform: translate(-50%, -50%) rotate(Xdeg)` — centers the label at the computed point
- `font-size: 7px`, `font-weight: 800`, `text-transform: uppercase`, `letter-spacing: 0.6px`
- `color: rgba(168,213,220, 0.85)` — muted teal, readable but not dominant
- If member has only 1 language, only lower-left label renders. 2 languages → lower-left + upper-left. 3 → all three.
- Labels fade to `opacity: 0` when hex is expanded (info already shown in centre)

---

## Component API

### `HiveGrid`

```tsx
interface HiveGridProps {
  members: Member[]
  activeYear: number | null   // passed down from MembersFilter
}
```

Internal state: `activeId: number | null` — index of the expanded hex.

### `HexCell`

```tsx
interface HexCellProps {
  member: Member
  index: number
  isActive: boolean
  isNeighbour: boolean
  isDimmed: boolean       // batch-year filter non-match
  onActivate: (index: number) => void
}
```

---

## Colour & Typography

All values from existing theme tokens — no new CSS variables needed.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#145a62` | Hex background, active pill |
| `--color-accent` | `#1d7a87` | Role text, hover glow |
| `--color-muted` | `#f0f7f8` | Language labels, text |
| `--color-text-dark` | `#0f1f21` | Page background |
| `font-heading` | Cormorant Garamond | Names |
| `font-body` | DM Sans | Role, languages, fun fact |

---

## Animation Stack

| Effect | Library | Notes |
|--------|---------|-------|
| Hex expand/collapse | Framer Motion `animate` | `width`/`height` + `opacity` |
| Photo cycling | `setInterval` + CSS `opacity` transition | Cleared on `mouseLeave` and on expand |
| Neighbour shrink/blur | CSS `transition` on `width`/`height`/`opacity`/`filter` | Driven by class changes |
| Filter dim | CSS `transition` on `opacity`/`filter` | Driven by `isDimmed` prop |

---

## Responsive Behaviour

### Desktop (≥ 768px)
- `HiveGrid` renders the full `3 – 3 – 2` layout inside a `max-width: 900px`, `aspect-ratio: 16/9` container
- Base hex size `--hex-size: 88px`

### Tablet (480px – 767px)
- Same `3 – 3 – 2` grid but hex size reduced to `--hex-size: 68px`
- Container `max-width: 100%`, `aspect-ratio: 16/9` still maintained
- Side labels font-size drops to `6px`

### Mobile (< 480px)
- Grid switches to `2 – 2 – 2 – 2` (four rows of two, no leftover)
- Hex size `--hex-size: 80px`, container drops the fixed aspect-ratio and becomes `height: auto` with natural flow
- Rows still use the correct honeycomb stagger offset
- The hive becomes vertically scrollable on small screens
- Hover interactions replaced by **tap**: first tap = expand, second tap = collapse (no hover state on touch)
- Photo cycling triggered on tap rather than `mouseEnter`

### Batch-year filter pills
- Wrap freely on all breakpoints (`flex-wrap: wrap`)

---

## Out of Scope

- Bio text is not shown in the expanded hex (too long for the hex shape)
- Right-side or bottom-side language label slots (only left-side + top used)
- Accessibility beyond keyboard `Esc` to collapse and tap-to-collapse on mobile
