# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: Next.js Version

This project runs **Next.js 16.2.1** with **React 19**. APIs, conventions, and file structure differ from what you know — read `node_modules/next/dist/docs/` before writing any Next.js code. Key breaking changes:

- All request APIs are **async**: `await cookies()`, `await headers()`, `await params`, `await searchParams`
- `middleware.ts` is renamed to `proxy.ts` (Node.js runtime only, place alongside `app/`)
- Turbopack config is **top-level** in `next.config.ts`, not under `experimental.turbopack`

## Commands

```bash
npm run dev      # start dev server (localhost:3000)
npm run build    # production build
npm run lint     # ESLint
npm test         # vitest run (all tests)
npx vitest run src/lib/data.test.ts   # run single test file
```

## Architecture

**Fully static site** — no database, no API routes, no server actions. All data is loaded at build time from JSON files.

### Data Flow

```
data/*.json  →  src/lib/data.ts (typed accessors)  →  page.tsx (Server Component)  →  client components
```

All JSON is cast to types defined in `src/lib/types.ts` and consumed through named accessor functions in `src/lib/data.ts`. Pages are Server Components by default; only add `'use client'` when a component needs browser APIs or interactivity.

Dynamic routes use `generateStaticParams` for full static generation:
- `/languages/[slug]` — slugs from `getLanguages()`
- `/articles/[slug]` — slugs from `getArticles()`
- `/events/[id]/gallery` — ids from `getEvents()`

### Styling

**Tailwind CSS v4** — configured entirely in CSS, not via `tailwind.config.ts`:

```css
/* src/app/globals.css */
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme {
  --color-primary: #145a62;
  --color-accent:  #1d7a87;
  --color-muted:   #f0f7f8;
  --color-text-dark: #0f1f21;
  --font-heading: var(--font-cormorant);   /* Cormorant Garamond */
  --font-body:    var(--font-dm-sans);     /* DM Sans */
}
```

Use `font-heading` / `font-body` utility classes, not raw font-family values. Custom CSS classes (`.btn-clip`, `.ticker-track`, `.member-card*`) are defined in `globals.css` — check there before adding new CSS.

### Animation Stack

| Library | Used for |
|---------|----------|
| **Lenis** | Smooth scroll — `SmoothScroll` component synced to GSAP ticker, returns `null` |
| **GSAP + ScrollTrigger** | Scroll-driven reveals (`SectionHeading`, `HighlightsGrid`, `TimelineEntry`, `ReadingProgress`, `CountUp`), carousel (`LanguageSpotlight`) |
| **Framer Motion** | Route transitions (`PageTransition`), UI state animations (`MemberCard`, `QuizWidget`, `EventsTabs`, `GalleryGrid`) |
| **Three.js** | Hero background particles (`ScriptParticles`, dynamically imported with `ssr: false`) |

All GSAP components must `gsap.registerPlugin(ScrollTrigger)` at module level and clean up with `tl.kill()` / `cancelAnimationFrame` in the `useEffect` return.

**Gotcha:** `SectionHeading` animates with `clipPath: inset(0 0 100% 0)`. Cormorant Garamond has tall descenders ('g', 'p', 'y') that fall below the text baseline — they get clipped unless the animated element has bottom padding. Add `pb-2` to any heading element inside a GSAP clip-path container.

### Path Alias

`@/*` maps to `./src/*`. Always use this alias for imports from `src/`.

### Image Placeholders

All image fields in `data/*.json` currently point to `/sample-image.png`. When real images are ready, update the JSON paths — no component code changes needed.

## Git Commits

Never add `Co-Authored-By` lines to commit messages.
