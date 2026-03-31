# Footer Redesign — Implementation Spec

## Goal

Replace the current plain 3-column footer with a "Statement Footer": centered brand block, multilingual watermark background, language pills, icon-based social links, and a contact email.

## Architecture

Single file change: `src/components/layout/Footer.tsx`. No new files, no new dependencies. Language pills are driven by `getLanguages()` from `src/lib/data.ts` so they stay in sync with the data automatically. No `'use client'` needed — purely static markup with CSS.

## Visual Design

### Overall structure (top → bottom)

1. **3px teal top border** (`#1d7a87`)
2. **Main body** — `max-w-7xl mx-auto px-6 py-16`
   - Centered brand block
   - Thin teal divider (48px wide, 1px, centered)
   - 3-column grid
3. **Copyright bar** — `border-t border-white/10 text-center py-4 text-xs text-white/40`

### Background watermark

A single absolutely-positioned `<div>` anchored to the bottom of the footer (inside the `<footer>` which has `position: relative; overflow: hidden`):

```
position: absolute
bottom: 44px  (sits above copyright bar)
left: 0 / right: 0
font-size: clamp(56px, 8vw, 96px)
font-weight: 900
color: white
opacity: 0.05
white-space: nowrap
text-align: center
letter-spacing: -2px
pointer-events: none
user-select: none
```

Text content: `LINGUA · 言語 · LANGUE · SPRACHE · IDIOMA · LINGUA · 언어 · 语言`

Uses `font-heading` (Cormorant Garamond) so it matches the site's type system.

### Centered brand block

```
flex flex-col items-center text-center mb-10
```

- **Logo**: `<Image src="/flc-logo-removebg.png" width={44} height={44} />`
- **Club name**: `font-heading text-[28px] font-bold text-white leading-tight mt-3`
- **Institution**: `font-body text-[10px] uppercase tracking-[4px] text-white/35 mt-1.5`
  - Text: `MIT Academy of Engineering · Alandi`

### Thin divider

```html
<div class="w-12 h-px bg-primary/50 mx-auto mb-10" />
```

### 3-column grid

```
grid grid-cols-1 md:grid-cols-3 gap-10
```

**Column heading style** (shared): `font-body text-[9px] uppercase tracking-[3px] text-primary font-semibold mb-4`

#### Column 1 — Explore

List of all nav links. Each `<Link>`:
```
font-body text-sm text-white/60 hover:text-white transition-colors
```

Links (href → label):
- `/` → Home
- `/about` → About
- `/languages` → Languages
- `/classes` → Classes
- `/articles` → Articles
- `/members` → Members
- `/timeline` → Timeline
- `/events` → Events

#### Column 2 — Languages We Teach

Generated from `getLanguages()`. Each language name rendered as a pill:

```html
<Link href={`/languages/${lang.slug}`}
  class="inline-block font-heading text-[13px] text-[#a8d5dc]
         bg-primary/15 border border-primary/40
         px-3.5 py-1.5 rounded-full
         hover:bg-primary/25 hover:border-primary/60 transition-colors">
  {lang.name}
</Link>
```

Pills display `lang.nativeScript` (e.g. `Español`, `Français`, `日本語`) — not `lang.name` (English). The `Language` type has `nativeScript: string` and `slug: string` available from `getLanguages()`.

Pills wrap naturally (`flex flex-wrap gap-2`).

Below the pills, the club tagline in muted text:
```
font-body text-xs text-white/30 leading-relaxed mt-5
```
Text: `To Foster Lifelong Passion / For Language Learning`

#### Column 3 — Connect

**Social icon tiles** — `flex gap-2.5 mb-5`:

Each social link is a `38×38` square tile:
```
w-[38px] h-[38px] border border-primary/40 rounded-lg
flex items-center justify-center
text-[#a8d5dc] hover:border-primary hover:bg-primary/20
transition-colors
```

No icon library is installed. Use **inline SVG** for all 4 icons (only 16×16 paths — small footprint).

Three tiles:
1. **Instagram** — `aria-label="FLC on Instagram"` — inline SVG (Instagram camera path) — `href="#"` (placeholder)
2. **LinkedIn** — `aria-label="FLC on LinkedIn"` — inline SVG (LinkedIn `in` path) — `href="#"` (placeholder)
3. **Online Store** — `aria-label="FLC Online Store"` — inline SVG (shopping bag path) — `href="#"` (placeholder)

**Email** — below the tiles:
```
flex items-center gap-1.5 font-body text-xs text-white/45 mt-1
```
- Inline SVG envelope icon (`width={12} height={12} className="text-primary"`)
- Text: `flc@mitaoe.ac.in`

### Copyright bar

```html
<div class="border-t border-white/10 text-center py-4 text-xs font-body text-white/40">
  © {new Date().getFullYear()} Foreign Language Club, MITAOE. All rights reserved.
</div>
```

## Dependencies

- **No new packages** — icons are inline SVGs. No icon library is installed in this project.
- **`getLanguages()`** from `src/lib/data.ts` — returns `Language[]` with `{ name, slug, nativeScript, ... }`.

## What does NOT change

- Footer background color (`#0f1f21` / `bg-[#0f1f21]`) — unchanged
- Copyright text format — unchanged
- No animation — footer is a static landmark
- No `'use client'` — no browser APIs or interactivity
- Social `href` values remain `"#"` until real URLs are provided

## Files

| Action | File |
|--------|------|
| Modify | `src/components/layout/Footer.tsx` |
