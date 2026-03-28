# Data Structure Reference

All content lives in flat JSON files under `/data/`. There is no database. Every file is imported through `src/lib/data.ts`, which exposes typed accessor functions consumed by Server Components at build time.

---

## How data flows

```
data/*.json
  └── src/lib/data.ts       (typed accessor functions)
        └── app/**/page.tsx  (Server Components — pass props down)
              └── components  (render the data)
```

Types for every shape are defined in `src/lib/types.ts`.

---

## Files

### `data/about.json`

Club overview content for the `/about` page.

```ts
{
  tagline: string
  whoWeAre: string
  stats: { label: string; value: string }[]
  whatWeDo: { icon: string; title: string; description: string }[]
  goals: string[]
}
```

**Accessor:** `getAbout()`
**Used by:** `src/app/about/page.tsx`

---

### `data/announcements.json`

Scrolling ticker announcements shown at the top of the home page.

```ts
{
  id: string
  text: string
  link: string | null
  linkLabel: string | null
  active: boolean
}[]
```

Only entries with `active: true` are shown.

**Accessor:** `getActiveAnnouncements()`
**Used by:** `src/components/home/AnnouncementTicker.tsx`

---

### `data/articles.json`

Blog articles written by club members.

```ts
{
  id: string
  slug: string           // URL segment → /articles/[slug]
  title: string
  excerpt: string
  content: string        // Markdown-formatted body
  author: string         // Member ID — matches members.json id
  date: string           // ISO date (YYYY-MM-DD)
  language: string       // Language ID (spanish, french, …)
  coverImage: string     // Path relative to /public
  tags: string[]
}[]
```

**Accessors:** `getArticles()`, `getArticleBySlug(slug)`, `getArticlesByLanguage(language)`
**Used by:** `src/app/articles/page.tsx`, `src/app/articles/[slug]/page.tsx`, `src/components/home/LatestArticles.tsx`

---

### `data/classes.json`

Weekly language class schedule.

```ts
{
  languageId: string     // Matches languages.json id
  name: string
  flag: string           // Emoji
  level: string          // e.g. "Beginner", "Intermediate"
  sessions: {
    day: string
    time: string
    location: string
  }[]
  signUpUrl: string
}[]
```

**Accessor:** `getClasses()`
**Used by:** `src/app/classes/page.tsx`, `src/components/home/ClassesTeaser.tsx`, `src/components/languages/ClassesPreview.tsx`

---

### `data/countries.json`

195-entry dataset powering the interactive world language map.

```ts
{
  iso: string            // ISO 3166-1 alpha-2 (e.g. "JP")
  isoNumeric: string     // ISO 3166-1 numeric — used to match TopoJSON features
  name: string
  flag: string           // Emoji
  continent: string      // "Asia" | "Europe" | "Americas" | "Africa" | "Oceania"
  languages: {
    name: string
    native: string       // Name in the language's own script
    family: string       // Language family (see colour key below)
    speakers: string     // Human-readable count (e.g. "125 million")
    facts: string[]      // Two facts per language
  }[]
}[]
```

**Language families** (used for map colouring):
`Romance` · `Germanic` · `Slavic` · `Semitic` · `Turkic` · `Sino-Tibetan` · `Japonic` · `Dravidian` · `Indo-Iranian` · `Austronesian` · `Other`

**Accessor:** `getCountries()`
**Used by:** `src/components/languages/WorldLanguageMap.tsx`

---

### `data/events.json`

Club events — both upcoming and past.

```ts
{
  id: string
  title: string
  date: string           // ISO date
  time: string
  location: string
  description: string
  type: string           // "Cultural Night" | "Workshop" | "Social" | "Talk"
  coverImage: string
  gallery: string[]      // Gallery IDs from gallery.json (may be empty)
}[]
```

**Accessors:** `getEvents()`, `getUpcomingEvents()`, `getPastEvents()`, `getEventById(id)`
**Used by:** `src/app/events/page.tsx`, `src/components/home/UpcomingEvents.tsx`, `src/components/home/HighlightsGrid.tsx`

---

### `data/gallery.json`

Photo galleries linked to specific events.

```ts
{
  id: string
  title: string
  date: string
  event: string          // Event ID from events.json
  images: {
    src: string          // Path relative to /public
    caption: string
  }[]
}[]
```

**Accessors:** `getGalleries()`, `getGalleryByEventId(eventId)`
**Used by:** `src/app/events/[id]/gallery/page.tsx`, `src/components/events/GalleryGrid.tsx`

---

### `data/languages.json`

Full detail for each of the five FLC languages.

```ts
{
  id: string             // Slug-safe ID (spanish, french, japanese, german, italian)
  name: string
  slug: string           // URL segment → /languages/[slug]
  nativeScript: string   // Name written in its own script
  flag: string           // Emoji
  tagline: string
  about: string          // Multi-sentence description

  facts: string[]        // 5 fun facts shown in FactsCarousel

  studyMaterial: {
    title: string
    type: string         // "App" | "Book" | "Website" | "YouTube"
    link: string
    description: string
  }[]

  scholarships: {
    title: string
    description: string
    link: string
    deadline: string
  }[]

  quizzes: {
    question: string
    options: string[]
    answer: string       // Must match one of options[]
  }[]

  recommendations: {
    food:   { name: string; description: string; image: string }[]
    places: { name: string; description: string; image: string }[]
    music:  { name: string; artist: string; genre: string; image: string }[]
    movies: { name: string; year: number; description: string; image: string }[]
  }
}[]
```

**Accessors:** `getLanguages()`, `getLanguageBySlug(slug)`
**Used by:** `src/app/languages/page.tsx`, `src/app/languages/[slug]/page.tsx`, and multiple home page components

---

### `data/members.json`

Club member profiles.

```ts
{
  id: string             // Slug-safe (e.g. "tanvi-sharma") — referenced by articles.json author
  name: string
  photo: string          // Path relative to /public
  gifPhoto: string       // Animated variant for hover (path relative to /public)
  role: string           // "President" | "Secretary" | "Language Lead" | "General Member"
  languages: string[]    // Language IDs this member focuses on
  bio: string
  funFact: string
  joinedYear: number
}[]
```

**Accessors:** `getMembers()`, `getMemberById(id)`
**Used by:** `src/app/members/page.tsx`, `src/app/articles/[slug]/page.tsx` (author card), `src/components/home/HighlightsGrid.tsx`

---

### `data/timeline.json`

Chronological milestones in the club's history.

```ts
{
  id: string
  year: number
  month: string
  title: string
  description: string
  image: string | null   // Path relative to /public, or null
}[]
```

**Accessor:** `getTimeline()`
**Used by:** `src/app/timeline/page.tsx`, `src/components/timeline/TimelineList.tsx`

---

## Adding content

Edit the relevant JSON file directly — no component changes needed. Images currently use `/sample-image.png` as a placeholder; replace the path in the JSON when real assets are available.

Run `npm test` after edits to catch shape mismatches caught by the accessor tests in `src/lib/data.test.ts`.
