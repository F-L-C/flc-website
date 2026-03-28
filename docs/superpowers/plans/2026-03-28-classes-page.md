# Learn With Us — Classes Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a `/classes` page showing per-language class schedules with sign-up links, plus entry points on the home page (CTA banner), languages page (detailed preview), and footer.

**Architecture:** Static JSON data (`data/classes.json`) is typed in `src/lib/types.ts` and accessed via `getClasses()` in `src/lib/data.ts`. A shared `ClassCard` component renders on `/classes`; a lightweight `ClassesPreview` renders the row-list on `/languages`; a `ClassesTeaser` CTA banner sits on the home page.

**Tech Stack:** Next.js 16 (Server Components), Tailwind CSS v4, TypeScript, Vitest

---

## File Map

| File | Action | Responsibility |
|------|--------|----------------|
| `data/classes.json` | Create | Static class schedule data |
| `src/lib/types.ts` | Modify | `ClassSession` + `ClassInfo` types |
| `src/lib/data.ts` | Modify | `getClasses()` accessor |
| `src/lib/classes.test.ts` | Create | Unit tests for data accessor |
| `src/components/classes/ClassCard.tsx` | Create | Full class card (used on `/classes`) |
| `src/components/classes/ClassesTeaser.tsx` | Create | Home page CTA banner |
| `src/components/classes/ClassesPreview.tsx` | Create | Languages page row-list preview |
| `src/app/classes/page.tsx` | Create | `/classes` Server Component page |
| `src/app/page.tsx` | Modify | Add `<ClassesTeaser />` below `<LanguageQuiz>` |
| `src/app/languages/page.tsx` | Modify | Add `<ClassesPreview />` below the languages grid |
| `src/components/layout/Footer.tsx` | Modify | Add Classes link in Explore column |

---

### Task 1: Data layer — JSON, types, accessor, tests

**Files:**
- Create: `data/classes.json`
- Modify: `src/lib/types.ts`
- Modify: `src/lib/data.ts`
- Create: `src/lib/classes.test.ts`

- [ ] **Step 1: Create `data/classes.json`**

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

- [ ] **Step 2: Write the failing tests in `src/lib/classes.test.ts`**

```ts
import { describe, it, expect } from 'vitest'
import { getClasses } from './data'

describe('getClasses', () => {
  it('returns 5 classes — one per language', () => {
    expect(getClasses()).toHaveLength(5)
  })

  it('each class has required top-level fields', () => {
    for (const c of getClasses()) {
      expect(c).toHaveProperty('languageId')
      expect(c).toHaveProperty('flag')
      expect(c).toHaveProperty('sessions')
      expect(c).toHaveProperty('level')
      expect(c).toHaveProperty('signUpUrl')
    }
  })

  it('each class has at least one session with day, time, location', () => {
    for (const c of getClasses()) {
      expect(c.sessions.length).toBeGreaterThan(0)
      for (const s of c.sessions) {
        expect(s).toHaveProperty('day')
        expect(s).toHaveProperty('time')
        expect(s).toHaveProperty('location')
      }
    }
  })

  it('contains the five expected language ids', () => {
    const ids = getClasses().map(c => c.languageId)
    expect(ids).toContain('spanish')
    expect(ids).toContain('french')
    expect(ids).toContain('japanese')
    expect(ids).toContain('german')
    expect(ids).toContain('italian')
  })

  it('multi-session languages have the correct count', () => {
    const byId = Object.fromEntries(getClasses().map(c => [c.languageId, c]))
    expect(byId['spanish'].sessions).toHaveLength(2)
    expect(byId['french'].sessions).toHaveLength(1)
    expect(byId['japanese'].sessions).toHaveLength(2)
    expect(byId['german'].sessions).toHaveLength(1)
    expect(byId['italian'].sessions).toHaveLength(2)
  })
})
```

- [ ] **Step 3: Run tests — expect FAIL (getClasses not defined yet)**

```bash
npx vitest run src/lib/classes.test.ts
```

Expected: FAIL — `getClasses is not a function` or similar.

- [ ] **Step 4: Add `ClassSession` and `ClassInfo` to `src/lib/types.ts`**

Append to the end of the file:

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

- [ ] **Step 5: Add `getClasses()` to `src/lib/data.ts`**

Add the import at the top (after the existing imports):

```ts
import type { Language, Member, Article, Event, TimelineEntry, Gallery, Announcement, About, ClassInfo } from './types'
```

Add the raw import alongside the other JSON imports:

```ts
import classesRaw from '../../data/classes.json'
```

Add the cast alongside the other casts:

```ts
const classesData = classesRaw as ClassInfo[]
```

Add the accessor function at the end of the file:

```ts
export function getClasses(): ClassInfo[] {
  return classesData
}
```

- [ ] **Step 6: Run tests — expect PASS**

```bash
npx vitest run src/lib/classes.test.ts
```

Expected: 5 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add data/classes.json src/lib/types.ts src/lib/data.ts src/lib/classes.test.ts
git commit -m "feat: add classes data, types, and getClasses accessor"
```

---

### Task 2: ClassCard component

**Files:**
- Create: `src/components/classes/ClassCard.tsx`

- [ ] **Step 1: Create `src/components/classes/ClassCard.tsx`**

```tsx
import type { ClassInfo } from '@/lib/types'

interface Props {
  classInfo: ClassInfo
}

export default function ClassCard({ classInfo }: Props) {
  const { flag, languageId, sessions, level, signUpUrl } = classInfo
  const languageName = languageId.charAt(0).toUpperCase() + languageId.slice(1)

  return (
    <div className="bg-white border border-primary/20 rounded-2xl shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="text-4xl">{flag}</span>
        <h3 className="font-heading text-2xl text-primary">{languageName}</h3>
      </div>

      <div className="flex flex-col gap-3">
        {sessions.map((session, i) => (
          <div
            key={`${session.day}-${session.time}`}
            className={i > 0 ? 'pt-3 border-t border-primary/10' : ''}
          >
            <p className="font-semibold text-text-dark">
              {session.day} · {session.time}
            </p>
            <p className="text-sm text-text-dark/60">{session.location}</p>
          </div>
        ))}
      </div>

      <span className="bg-muted text-primary text-xs font-medium px-3 py-1 rounded-full w-fit">
        {level}
      </span>

      <a
        href={signUpUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-accent transition-colors text-center"
      >
        Sign Up →
      </a>
    </div>
  )
}
```

- [ ] **Step 2: Verify it type-checks**

```bash
npm run build 2>&1 | head -30
```

Expected: No TypeScript errors related to `ClassCard.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/components/classes/ClassCard.tsx
git commit -m "feat: add ClassCard component"
```

---

### Task 3: `/classes` page + footer link

**Files:**
- Create: `src/app/classes/page.tsx`
- Modify: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Create `src/app/classes/page.tsx`**

```tsx
import type { Metadata } from 'next'
import { getClasses } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import ClassCard from '@/components/classes/ClassCard'

export const metadata: Metadata = {
  title: 'Classes — FLC MITAOE',
  description: 'Join our weekly language classes in Spanish, French, Japanese, German, and Italian.',
}

export default function ClassesPage() {
  const classes = getClasses()

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <SectionHeading
        title="Learn With Us"
        subtitle="Join our language classes and start speaking today."
        center
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {classes.map(c => (
          <ClassCard key={c.languageId} classInfo={c} />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Add Classes link to footer**

In `src/components/layout/Footer.tsx`, find the Explore links array. The current list ends with `['/events', 'Events']`. Add the Classes entry after `['/languages', 'Languages']`:

Replace:
```ts
['/languages', 'Languages'],
['/articles', 'Articles'],
```

With:
```ts
['/languages', 'Languages'],
['/classes', 'Classes'],
['/articles', 'Articles'],
```

- [ ] **Step 3: Build to verify**

```bash
npm run build 2>&1 | tail -20
```

Expected: Build succeeds, `/classes` route appears in the output.

- [ ] **Step 4: Commit**

```bash
git add src/app/classes/page.tsx src/components/layout/Footer.tsx
git commit -m "feat: add /classes page and footer link"
```

---

### Task 4: ClassesTeaser — home page CTA banner

**Files:**
- Create: `src/components/classes/ClassesTeaser.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create `src/components/classes/ClassesTeaser.tsx`**

```tsx
import Link from 'next/link'

export default function ClassesTeaser() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <div className="bg-muted rounded-2xl px-8 py-12 text-center">
        <h2 className="font-heading text-3xl text-primary mb-3">
          Ready to start speaking?
        </h2>
        <p className="text-text-dark/70 mb-8">
          Join our language classes — free for all college students.
        </p>
        <Link
          href="/classes"
          className="inline-block bg-primary text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-accent transition-colors"
        >
          Explore Classes →
        </Link>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Wire into `src/app/page.tsx`**

Add the import at the top of the file with the other home component imports:

```ts
import ClassesTeaser from '@/components/classes/ClassesTeaser'
```

Add `<ClassesTeaser />` between `<LanguageQuiz languages={languages} />` and `<StatsBar />`:

```tsx
<LanguageQuiz languages={languages} />
<ClassesTeaser />
<StatsBar />
```

- [ ] **Step 3: Build to verify**

```bash
npm run build 2>&1 | tail -20
```

Expected: Build succeeds with no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/classes/ClassesTeaser.tsx src/app/page.tsx
git commit -m "feat: add ClassesTeaser CTA banner to home page"
```

---

### Task 5: ClassesPreview — languages page detailed preview

**Files:**
- Create: `src/components/classes/ClassesPreview.tsx`
- Modify: `src/app/languages/page.tsx`

- [ ] **Step 1: Create `src/components/classes/ClassesPreview.tsx`**

```tsx
import Link from 'next/link'
import type { ClassInfo } from '@/lib/types'
import SectionHeading from '@/components/ui/SectionHeading'

interface Props {
  classes: ClassInfo[]
}

export default function ClassesPreview({ classes }: Props) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeading
        title="Join Our Classes"
        subtitle="We run weekly sessions for all five languages."
        center
      />
      <div className="mt-10 bg-white border border-primary/20 rounded-2xl shadow-sm overflow-hidden">
        {classes.map((c, i) => {
          const first = c.sessions[0]
          const languageName = c.languageId.charAt(0).toUpperCase() + c.languageId.slice(1)
          return (
            <div
              key={c.languageId}
              className={`flex items-center gap-4 px-6 py-4${i > 0 ? ' border-t border-primary/10' : ''}`}
            >
              <span className="text-2xl w-8 shrink-0">{c.flag}</span>
              <span className="font-heading text-lg text-primary w-28 shrink-0">{languageName}</span>
              <span className="text-sm text-text-dark flex-1">
                {first.day} · {first.time}
              </span>
              <span className="bg-muted text-primary text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap">
                {c.level}
              </span>
            </div>
          )
        })}
      </div>
      <div className="mt-8 text-center">
        <Link
          href="/classes"
          className="inline-block bg-primary text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-accent transition-colors"
        >
          See all classes & sign up →
        </Link>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Wire into `src/app/languages/page.tsx`**

The current file is:

```tsx
import type { Metadata } from 'next'
import { getLanguages } from '@/lib/data'
import LanguageCard from '@/components/languages/LanguageCard'
import SectionHeading from '@/components/ui/SectionHeading'
import LanguageFamilyTree from '@/components/languages/LanguageFamilyTree'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

export default function LanguagesPage() {
  const languages = getLanguages()

  return (
    <div>
      <LanguageFamilyTree />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeading
          title="Our Languages"
          subtitle="Explore Spanish, French, Japanese, German, and Italian — with study materials, scholarships, and interactive quizzes."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {languages.map(language => (
            <LanguageCard key={language.id} language={language} />
          ))}
        </div>
      </div>
    </div>
  )
}
```

Replace the entire file with:

```tsx
import type { Metadata } from 'next'
import { getLanguages, getClasses } from '@/lib/data'
import LanguageCard from '@/components/languages/LanguageCard'
import SectionHeading from '@/components/ui/SectionHeading'
import LanguageFamilyTree from '@/components/languages/LanguageFamilyTree'
import ClassesPreview from '@/components/classes/ClassesPreview'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

export default function LanguagesPage() {
  const languages = getLanguages()
  const classes = getClasses()

  return (
    <div>
      <LanguageFamilyTree />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeading
          title="Our Languages"
          subtitle="Explore Spanish, French, Japanese, German, and Italian — with study materials, scholarships, and interactive quizzes."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {languages.map(language => (
            <LanguageCard key={language.id} language={language} />
          ))}
        </div>
      </div>

      <ClassesPreview classes={classes} />
    </div>
  )
}
```

- [ ] **Step 3: Run full test suite**

```bash
npm test
```

Expected: All tests pass (including the 5 new classes tests from Task 1).

- [ ] **Step 4: Build to verify**

```bash
npm run build 2>&1 | tail -20
```

Expected: Build succeeds. Routes `/`, `/languages`, `/classes` all appear in output.

- [ ] **Step 5: Commit**

```bash
git add src/components/classes/ClassesPreview.tsx src/app/languages/page.tsx
git commit -m "feat: add ClassesPreview to languages page"
```
