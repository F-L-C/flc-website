# Lingua Mascot Widget — Design Spec

**Date:** 2026-03-28
**Feature:** Floating mascot guide widget on the FLC website
**Placement:** Mounted in `src/app/layout.tsx` (persists across all page navigations)

---

## Overview

A floating mascot widget featuring Lingua the Deer (`/lingua.png`) fixed to the bottom-right corner of every page on desktop. It auto-expands with a greeting on the first home page visit of each day, then shrinks to a small circle. The circle is always visible and clickable to expand the tip bubble on any page. Tips rotate daily, mixing site highlights and language facts.

---

## Behaviour

### Auto-expand logic
- **Triggers only on the home page (`/`)** after a **4-second delay**
- Only auto-expands if `localStorage.lingua_last_seen` does not equal today's ISO date (`YYYY-MM-DD`)
- On auto-expand: **read** `lingua_tip_index` → **display** that tip → **then** write `lingua_last_seen = today` and advance `lingua_tip_index` by 1 (for next day). Advancement happens after display so the shown tip and the stored next-tip are always one apart.

### States
| State | Description |
|---|---|
| **Expanded** | Speech bubble + full mascot image visible. Home page first visit of day only (auto), or any page (manual click). |
| **Minimised** | Small circle (58×58px) with mascot image inside + pulsing teal dot indicator. Always visible on desktop. |

### Closing
- Clicking ✕ shrinks the widget to the minimised circle — it **never fully disappears**
- Widget stays minimised for the rest of the browser session (even if user navigates back to home)

### Cross-page persistence
- Component is mounted in `layout.tsx` — survives client-side navigation
- Circle is always visible on all pages; click it to expand
- Auto-expand **only fires on `/`**, never on other routes

### Visibility
- **Desktop only**: hidden below `768px` (`hidden md:flex` Tailwind class)
- No mobile rendering at all

---

## Tips Rotation

6 tips cycle in fixed order. The tip index is persisted in `localStorage.lingua_tip_index` and advances by 1 each day on auto-expand.

| # | Type | Message | Link |
|---|---|---|---|
| 1 | Greeting (always first) | "Hey there! I'm Lingua, your FLC guide. Let me show you around! 👋" | None |
| 2 | Site highlight | "We have exciting workshops coming up this semester 🎉" | `/events` |
| 3 | Language fact | "Did you know Japanese has 3 separate writing systems? 🇯🇵" | `/languages/japanese` |
| 4 | Site highlight | "Explore our interactive world language map 🗺️" | `/languages` |
| 5 | Language fact | "Spanish is spoken in over 20 countries — the 2nd most spoken language on Earth 🌎" | `/languages/spanish` |
| 6 | Site highlight | "Free language classes every week — sign up now! 📚" | `/classes` |

- Tip index loops back to 0 after tip 6
- User can also manually browse tips with **‹ ›** prev/next arrows within a session (does not advance the stored index)
- Tip 1 (greeting) always shown on the very first ever visit (`lingua_tip_index` not set)

---

## Visual Design

### Expanded state
- Speech bubble: white background, `border-radius: 14px 14px 2px 14px` (bottom-right corner pointed), 200px wide, `box-shadow: 0 6px 24px rgba(0,0,0,0.4)`, 1px border `#ddeef0`
- Bubble header: "Lingua 🦌" name label in `#145a62` + ✕ close button (16×16px circle)
- Tip dots: row of 6 small dots indicating current tip position (active dot `#145a62`)
- Prev/next arrows: small circle buttons (20×20px) bottom-right of bubble
- CTA button (when tip has a link): teal pill `background: #145a62`, white text, `border-radius: 20px`
- Mascot image: `<Image src="/lingua.png">` at 80×80px, `object-fit: contain` — **no circle frame**. `filter: drop-shadow(0 4px 12px rgba(0,0,0,0.35))`
- Layout: bubble stacked above mascot image, both right-aligned

### Minimised state
- Circle: 58×58px, white background, `border-radius: 50%`, `border: 2px solid #23a0b5`, `box-shadow: 0 4px 16px rgba(0,0,0,0.35)`
- Mascot image inside circle: 36px, centered
- Pulsing dot: 14×14px, `background: #23a0b5`, top-right of circle, scale pulse animation (2s loop)

### Positioning
```css
position: fixed;
bottom: 24px;
right: 24px;
z-index: 50;
```

---

## Animations (Framer Motion)

| Transition | Animation |
|---|---|
| Bubble appears | `initial: { opacity: 0, scale: 0.6, y: 20 }` → spring `damping: 20, stiffness: 260`, `transformOrigin: bottom right` |
| Bubble disappears | `exit: { opacity: 0, scale: 0.6, y: 20 }` |
| Mascot image appears | `initial: { opacity: 0, y: 30, scale: 0.7 }` → spring, 150ms delay |
| Mascot image disappears | `exit: { opacity: 0, y: 20, scale: 0.7 }` |
| Circle appears | `initial: { scale: 0 }` → spring bounce `damping: 15, stiffness: 300` |
| Circle disappears | `exit: { scale: 0 }` |
| All wrapped in | `<AnimatePresence>` |

---

## Component Architecture

### File
`src/components/mascot/LinguaMascot.tsx` — single `'use client'` component

### Mounting
Added to `src/app/layout.tsx`, rendered after `{children}`:
```tsx
import LinguaMascot from '@/components/mascot/LinguaMascot'
// ...
<LinguaMascot />
```

### Internal state
| State | Type | Purpose |
|---|---|---|
| `isExpanded` | `boolean` | Controls bubble visible vs circle |
| `tipIndex` | `number` | Which tip is currently showing (0–5) |
| `displayIndex` | `number` | Current displayed tip (0–5). Initialised from `lingua_tip_index`. ‹ › arrows mutate this in-session only — never written back to localStorage. |
| `mounted` | `boolean` | SSR guard — no rendering until client hydrated |

### localStorage keys
| Key | Value | Purpose |
|---|---|---|
| `lingua_last_seen` | ISO date string (`2026-03-28`) | Tracks last auto-expand date |
| `lingua_tip_index` | number string (`"0"`–`"5"`) | Persisted tip rotation index |

### Routing
Uses `usePathname()` from `next/navigation` to detect `pathname === '/'` for auto-expand logic.

### SSR safety
- All `localStorage` access inside `useEffect` only
- Component renders `null` until `mounted === true` (avoids hydration mismatch)
- `typeof window !== 'undefined'` guard on any direct window access

---

## Asset

- **Source:** `lingua.png` (currently at project root `D:\Project\flc-website\lingua.png`)
- **Move to:** `public/lingua.png`
- **Usage:** `<Image src="/lingua.png" alt="Lingua the deer mascot" />` via `next/image`

---

## Files Changed

| File | Change |
|---|---|
| `public/lingua.png` | **Move** from project root |
| `src/components/mascot/LinguaMascot.tsx` | **Create** — full widget component |
| `src/app/layout.tsx` | **Edit** — add `<LinguaMascot />` after `{children}` |

---

## Out of Scope

- No mobile rendering
- No backend / API — all state is localStorage only
- No user-configurable tip content (hardcoded)
- No analytics tracking on tip clicks
- Widget does not appear on `/languages/[slug]`, `/articles/[slug]`, or any other route differently — same circle behaviour everywhere
