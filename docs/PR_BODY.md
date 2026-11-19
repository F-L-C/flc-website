## Summary

Full redesign across the site, plus the groundwork for backend integration.

- New homepage composition (hero globe, Club Intro, cursor layer, pinned What We Do, Languages, Editorial, Events, Community strips)
- Rebuilt `/editorial` with Volume Spines shelf, Editor's Desk, Magazine Rack, Vinyl Wall recommendations, newsletter reader with quiz, and per-article reader with scrub pullquote and reading progress
- Rebuilt `/community` with Yearbook hero, Decade Scrubber milestones, Signature Wall, Plinth Gallery of patrons
- Rebuilt `/events` with Departure Board hero, Ticket Stubs for upcoming, Rubber Stamp Archive, and `/events/[id]` detail page
- Rebuilt `/languages` (Star Map, Bento, Quiz, Untranslatable Marquee) and all 5 `/languages/[slug]` sub-pages with per-language signature modules (Keigo Dial, Chansons Jukebox, Flamenco Fan, Compound Builder, Vespa Gestures), Culture Clock, Rotating Native Script, Native Pull Quote
- Site-wide: global ClosingFooter in root layout, nav underline fixed to only the current section, theme-reactive accent system
- Backend integration doc at `docs/backend-handoff.md` covering schemas, endpoints, admin dashboard requirements, and page mapping

## Fixes

- React 19 `removeChild on <section>` on route navigation: `useLayoutEffect` cleanup for GSAP ScrollTrigger pins; dropped `AnimatePresence` exit races in RotatingScript, LanguageQuiz, and PageTransition curtain
- Dead-code removal (14 unused components)
- Build + static generation pass clean for all 30+ routes

## Test plan

- [ ] Hard-reload `/` and navigate to `/languages`, `/community`, `/events`, `/editorial` — no console errors
- [ ] Toggle dark/light theme on every page
- [ ] Visit each `/languages/[slug]` and interact with the signature module
- [ ] Open an `/editorial/newsletter/[slug]`, take the quiz, confirm confetti fires
- [ ] Open `/events/[id]` for a past and an upcoming event
