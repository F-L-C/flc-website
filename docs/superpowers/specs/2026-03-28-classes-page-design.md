# "Learn With Us" Classes Page — Design Spec

## Goal

Add a `/classes` page that shows per-language class schedules (day, time, location, level) and a sign-up button linking to an external URL. Each language can have multiple sessions. Surface the feature from three entry points: a CTA banner on the home page (below the quiz), a detailed mini-preview section on the languages page (below the languages grid), and a link in the footer. All data is static JSON with placeholder values.

## Architecture

**New files:**
- `data/classes.json` — per-language class data (sessions array, level, sign-up URL)
- `src/app/classes/page.tsx` — Server Component page
- `src/components/classes/ClassCard.tsx` — individual language class card (used on `/classes` and languages page)
- `src/components/classes/ClassesTeaser.tsx` — simple CTA banner for the home page
- `src/components/classes/ClassesPreview.tsx` — detailed mini-preview section for the languages page

**Modified files:**
- `src/lib/types.ts` — add `ClassSession` and `ClassInfo` types
- `src/lib/data.ts` — add `getClasses()` accessor
- `src/components/layout/Footer.tsx` — add Classes link to Explore column
- `src/app/page.tsx` — add `<ClassesTeaser />` below `<LanguageQuiz>`
- `src/app/languages/page.tsx` — add `<ClassesPreview classes={classes} />` below the languages grid

**Data flow:**
```
data/classes.json ──► getClasses() ──► page.tsx ──► ClassCard (props)
```

---

## Data: `data/classes.json`

```json
[
  {
    "languageId": "spanish",
    "flag": "🇪🇸",
    "sessions": [
      { "day": "Monday", "time": "5:00 PM – 6:30 PM", "location": "Room 204, Block C" },
      { "day": "Thursday", "time": "4:00 PM – 5:30 PM", "location": "Room 204, Block C" }
    ],
    "level": "Beginner – Intermediate",
    "signUpUrl": "#"
  },
  {
    "languageId": "french",
    "flag": "🇫🇷",
    "sessions": [
      { "day": "Tuesday", "time": "5:00 PM – 6:30 PM", "location": "Room 101, Block A" }
    ],
    "level": "All levels",
    "signUpUrl": "#"
  },
  {
    "languageId": "japanese",
    "flag": "🇯🇵",
    "sessions": [
      { "day": "Wednesday", "time": "4:30 PM – 6:00 PM", "location": "Room 305, Block B" },
      { "day": "Saturday", "time": "10:00 AM – 11:30 AM", "location": "Room 305, Block B" }
    ],
    "level": "Beginner",
    "signUpUrl": "#"
  },
  {
    "languageId": "german",
    "flag": "🇩🇪",
    "sessions": [
      { "day": "Monday", "time": "6:00 PM – 7:30 PM", "location": "Room 202, Block C" }
    ],
    "level": "Beginner – Intermediate",
    "signUpUrl": "#"
  },
  {
    "languageId": "italian",
    "flag": "🇮🇹",
    "sessions": [
      { "day": "Friday", "time": "4:00 PM – 5:30 PM", "location": "Room 103, Block A" },
      { "day": "Sunday", "time": "11:00 AM – 12:30 PM", "location": "Room 103, Block A" }
    ],
    "level": "Beginner",
    "signUpUrl": "#"
  }
]
```

---

## Types: `src/lib/types.ts` additions

```ts
export interface ClassSession {
  day: string
  time: string
  location: string
}

export interface ClassInfo {
  languageId: string
  flag: string
  sessions: ClassSession[]
  level: string
  signUpUrl: string
}
```

---

## Data accessor: `src/lib/data.ts`

```ts
export function getClasses(): ClassInfo[] {
  return classesData as ClassInfo[]
}
```

Import `classesData` from `'../../data/classes.json'`.

---

## Page: `src/app/classes/page.tsx`

Server Component. Calls `getClasses()`, renders `SectionHeading` + grid of `ClassCard`.

```
┌────────────────────────────────────────────────────┐
│            Learn With Us              (heading)     │
│  Join our language classes and start speaking today.│
│                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ 🇪🇸 Spanish│  │ 🇫🇷 French │  │ 🇯🇵 Japanese│         │
│  │ Mon 5pm  │  │ Tue 5pm  │  │ Wed 4:30 │          │
│  │ Thu 4pm  │  │          │  │ Sat 10am │          │
│  │ Beginner │  │ All lvls │  │ Beginner │          │
│  │[Sign Up→]│  │[Sign Up→]│  │[Sign Up→]│          │
│  └──────────┘  └──────────┘  └──────────┘          │
│  ┌──────────┐  ┌──────────┐                         │
│  │ 🇩🇪 German │  │ 🇮🇹 Italian│                        │
│  │ Mon 6pm  │  │ Fri 4pm  │                         │
│  │          │  │ Sun 11am │                         │
│  │ Beginner │  │ Beginner │                         │
│  │[Sign Up→]│  │[Sign Up→]│                         │
│  └──────────┘  └──────────┘                         │
└────────────────────────────────────────────────────┘
```

Layout: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`

Wrapper: `max-w-5xl mx-auto px-6 py-20`

---

## Component: `ClassCard`

Props: `{ classInfo: ClassInfo }`

Card: `bg-white border border-primary/20 rounded-2xl shadow-sm p-6 flex flex-col gap-4`

Sections:
1. **Header** — flag emoji (text-4xl) + language name (font-heading text-2xl text-primary, capitalised)
2. **Sessions list** — for each session:
   - Day in bold + time on same line (`font-semibold`)
   - Location below in muted text (`text-sm text-muted-foreground`)
   - Divider between sessions if more than one
3. **Level badge** — small pill: `bg-muted text-primary text-xs font-medium px-3 py-1 rounded-full w-fit`
4. **Sign Up button** — `<a href={signUpUrl} target="_blank">` styled as primary teal button: `btn-clip` class or `bg-primary text-white hover:bg-accent`

---

## Footer update

In `src/components/layout/Footer.tsx`, add to the Explore links array:

```ts
{ label: 'Classes', href: '/classes' }
```

Place it after the existing "Languages" link.

---

---

## Entry Points

### 1. Home page — `ClassesTeaser` (below `<LanguageQuiz>`)

Simple CTA banner. Server Component (no data needed).

```
┌─────────────────────────────────────────────┐
│         Ready to start speaking?             │
│  Join our language classes — free for all   │
│  college students.                          │
│                                             │
│         [ Explore Classes → ]               │
└─────────────────────────────────────────────┘
```

- `bg-muted rounded-2xl px-8 py-12 text-center max-w-2xl mx-auto`
- Heading: `font-heading text-3xl text-primary`
- Subtitle: `text-muted-foreground`
- Button: `bg-primary text-white` linking to `/classes`

### 2. Languages page — `ClassesPreview` (below the languages grid)

Detailed preview showing mini class info for every language, then redirects to `/classes`.

Props: `{ classes: ClassInfo[] }`

```
┌─────────────────────────────────────────────────┐
│           Join Our Classes            (heading)  │
│  We run weekly sessions for all five languages.  │
│                                                  │
│  🇪🇸 Spanish    Mon · 5:00–6:30 PM  Beginner    │
│  🇫🇷 French     Tue · 5:00–6:30 PM  All levels  │
│  🇯🇵 Japanese   Wed · 4:30–6:00 PM  Beginner    │
│  🇩🇪 German     Mon · 6:00–7:30 PM  Beginner    │
│  🇮🇹 Italian    Fri · 4:00–5:30 PM  Beginner    │
│                                                  │
│         [ See all classes & sign up → ]         │
└─────────────────────────────────────────────────┘
```

- Each row: flag + language name (left) | first session day·time (centre) | level badge (right)
- If a language has multiple sessions, show only the first session here — full details on `/classes`
- CTA button at bottom: `bg-primary text-white` linking to `/classes`
- Section wrapper: `max-w-4xl mx-auto px-6 py-20`
- `SectionHeading` with title `"Join Our Classes"` and subtitle `"We run weekly sessions for all five languages."`

### 3. Footer — link in Explore column

```ts
{ label: 'Classes', href: '/classes' }
```

Place after the existing "Languages" link.

---

## Out of Scope

- No authentication or gated sign-up
- No per-instructor information
- No waitlist or capacity tracking
- No form — sign-up is an external link only
- Data is placeholder — real schedule comes later via JSON update only
