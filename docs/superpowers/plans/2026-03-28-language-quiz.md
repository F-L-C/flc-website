# Language Quiz Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a 4-question stepped-card quiz to the home page that recommends one of FLC's five languages, with localStorage persistence.

**Architecture:** Quiz questions and scoring logic live in `src/lib/quiz.ts` as typed constants and a pure function. The `LanguageQuiz` client component receives the `languages` array as a prop (passed from the server-rendered `page.tsx`) and handles all interactivity. The result card flips in place when all 4 questions are answered.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Vitest

---

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `src/lib/quiz.ts` | Create | Quiz questions, WHY_BLURBS, `computeQuizResult()` |
| `src/lib/quiz.test.ts` | Create | Unit tests for scoring logic and question structure |
| `src/components/home/LanguageQuiz.tsx` | Create | Stepped card quiz + result card client component |
| `src/app/page.tsx` | Modify | Insert `<LanguageQuiz>` between LatestArticles and StatsBar |

---

## Task 1: Create quiz data and scoring logic

**Files:**
- Create: `src/lib/quiz.ts`
- Create: `src/lib/quiz.test.ts`

- [ ] **Step 1: Write the failing tests**

Create `src/lib/quiz.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { QUIZ_QUESTIONS, computeQuizResult, WHY_BLURBS } from './quiz'

describe('QUIZ_QUESTIONS', () => {
  it('has exactly 4 questions', () => {
    expect(QUIZ_QUESTIONS).toHaveLength(4)
  })

  it('each question has a unique id', () => {
    const ids = QUIZ_QUESTIONS.map(q => q.id)
    expect(new Set(ids).size).toBe(4)
  })

  it('each question has exactly 5 options', () => {
    QUIZ_QUESTIONS.forEach(q => expect(q.options).toHaveLength(5))
  })

  it('each question covers all 5 language ids exactly once', () => {
    const LANGS = ['spanish', 'french', 'japanese', 'german', 'italian']
    QUIZ_QUESTIONS.forEach(q => {
      const langs = q.options.map(o => o.language).sort()
      expect(langs).toEqual([...LANGS].sort())
    })
  })
})

describe('WHY_BLURBS', () => {
  it('has a blurb for all 5 languages', () => {
    const LANGS = ['spanish', 'french', 'japanese', 'german', 'italian']
    LANGS.forEach(l => expect(WHY_BLURBS[l]).toBeTruthy())
  })
})

describe('computeQuizResult', () => {
  const qIds = ['destination', 'content', 'vibe', 'motivation']

  it('returns the language with the most votes', () => {
    const answers = {
      destination: 'japanese',
      content: 'japanese',
      vibe: 'japanese',
      motivation: 'spanish',
    }
    expect(computeQuizResult(answers, qIds)).toBe('japanese')
  })

  it('breaks a tie by the last answer in question order', () => {
    // japanese answers Q1+Q3, french answers Q2+Q4 — tie, last answer is french (Q4)
    const answers = {
      destination: 'japanese',
      content: 'french',
      vibe: 'japanese',
      motivation: 'french',
    }
    expect(computeQuizResult(answers, qIds)).toBe('french')
  })

  it('returns the sole answer when only one question answered', () => {
    const answers = { destination: 'italian' }
    expect(computeQuizResult(answers, qIds)).toBe('italian')
  })

  it('clear winner beats tie-break logic', () => {
    const answers = {
      destination: 'german',
      content: 'german',
      vibe: 'spanish',
      motivation: 'spanish',
    }
    // 2-2 tie; last answer is spanish (Q4)
    expect(computeQuizResult(answers, qIds)).toBe('spanish')
  })
})
```

- [ ] **Step 2: Run tests — verify they fail**

```bash
npx vitest run src/lib/quiz.test.ts
```

Expected: FAIL — `Cannot find module './quiz'`

- [ ] **Step 3: Create `src/lib/quiz.ts`**

```ts
// src/lib/quiz.ts

export interface QuizOption {
  label: string
  language: string
}

export interface QuizQuestion {
  id: string
  text: string
  options: QuizOption[]
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'destination',
    text: 'Where would you spend a perfect week?',
    options: [
      { label: '🌮 Exploring street markets in Mexico City', language: 'spanish' },
      { label: '🗼 Strolling boulevards in Paris',           language: 'french'   },
      { label: '🌸 Cherry blossoms in Kyoto',                language: 'japanese' },
      { label: '🏰 Castle road through Bavaria',             language: 'german'   },
      { label: '🍕 Eating your way through Rome',            language: 'italian'  },
    ],
  },
  {
    id: 'content',
    text: 'What kind of content pulls you in?',
    options: [
      { label: '💃 Telenovelas, reggaeton & soccer',         language: 'spanish'  },
      { label: '🎬 Art house films & haute couture',         language: 'french'   },
      { label: '🎮 Anime, manga & J-pop',                   language: 'japanese' },
      { label: '📚 Philosophy, engineering & podcasts',      language: 'german'   },
      { label: '🎭 Opera, fashion weeks & food shows',       language: 'italian'  },
    ],
  },
  {
    id: 'vibe',
    text: "Pick a vibe that's most you:",
    options: [
      { label: '🔥 Passionate & spontaneous',                language: 'spanish'  },
      { label: '✨ Refined & sophisticated',                  language: 'french'   },
      { label: '🌸 Thoughtful & aesthetic',                  language: 'japanese' },
      { label: '🎯 Detail-oriented & methodical',            language: 'german'   },
      { label: '☀️ Warm, creative & expressive',             language: 'italian'  },
    ],
  },
  {
    id: 'motivation',
    text: 'What draws you to a new language?',
    options: [
      { label: "🌍 It's spoken everywhere — practical",      language: 'spanish'  },
      { label: '🏛️ Its history & literary tradition',        language: 'french'   },
      { label: '🎌 The writing system fascinates me',        language: 'japanese' },
      { label: '🔬 The logic & precision of it',             language: 'german'   },
      { label: '🎵 It sounds like music',                    language: 'italian'  },
    ],
  },
]

export const WHY_BLURBS: Record<string, string> = {
  spanish:  "You're passionate, social, and love culture in full volume — Spanish is your language.",
  french:   "You're drawn to elegance, ideas, and beauty — French was made for you.",
  japanese: "You appreciate depth, precision, and visual storytelling — Japanese is your match.",
  german:   "You love logic, structure, and getting to the root of things — German suits you perfectly.",
  italian:  "You're warm, expressive, and live for beauty in everyday life — Italian is calling you.",
}

/**
 * Given a map of { questionId → languageId } answers and the ordered question ids,
 * returns the language id with the highest score.
 * Ties are broken by the last answered question in question order.
 */
export function computeQuizResult(
  answers: Record<string, string>,
  questionIds: string[],
): string {
  const scores: Record<string, number> = {}
  for (const qId of questionIds) {
    const lang = answers[qId]
    if (lang) scores[lang] = (scores[lang] ?? 0) + 1
  }

  const maxScore = Math.max(...Object.values(scores), 0)

  // Among tied languages, pick the one whose answer appeared latest
  for (let i = questionIds.length - 1; i >= 0; i--) {
    const lang = answers[questionIds[i]]
    if (lang && (scores[lang] ?? 0) === maxScore) return lang
  }

  return 'spanish' // fallback, should never reach here if answers is non-empty
}
```

- [ ] **Step 4: Run tests — verify they pass**

```bash
npx vitest run src/lib/quiz.test.ts
```

Expected: PASS — 10 tests pass

- [ ] **Step 5: Commit**

```bash
git add src/lib/quiz.ts src/lib/quiz.test.ts
git commit -m "feat: add quiz questions, WHY_BLURBS, and computeQuizResult"
```

---

## Task 2: Create the LanguageQuiz component

**Files:**
- Create: `src/components/home/LanguageQuiz.tsx`

- [ ] **Step 1: Create the component**

Create `src/components/home/LanguageQuiz.tsx`:

```tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import { QUIZ_QUESTIONS, WHY_BLURBS, computeQuizResult } from '@/lib/quiz'
import type { Language } from '@/lib/types'

const STORAGE_KEY = 'flc_quiz_result'

interface Props {
  languages: Language[]
}

export default function LanguageQuiz({ languages }: Props) {
  const [step, setStep]         = useState<'quiz' | 'result'>('quiz')
  const [current, setCurrent]   = useState(0)
  const [answers, setAnswers]   = useState<Record<string, string>>({})
  const [result, setResult]     = useState<Language | null>(null)
  const [revealed, setRevealed] = useState(false)

  // On mount: restore saved result from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return
    const lang = languages.find(l => l.id === saved)
    if (lang) {
      setResult(lang)
      setStep('result')
      setRevealed(true)
    }
  }, [languages])

  function handleAnswer(questionId: string, languageId: string) {
    const newAnswers = { ...answers, [questionId]: languageId }
    setAnswers(newAnswers)

    if (current < QUIZ_QUESTIONS.length - 1) {
      setCurrent(current + 1)
      return
    }

    // Last question answered — compute and show result
    const winnerId = computeQuizResult(
      newAnswers,
      QUIZ_QUESTIONS.map(q => q.id),
    )
    const winner = languages.find(l => l.id === winnerId) ?? languages[0]
    setResult(winner)
    localStorage.setItem(STORAGE_KEY, winner.id)
    setStep('result')
    // Small delay so the opacity/scale transition is visible
    setTimeout(() => setRevealed(true), 50)
  }

  function handleRetake() {
    localStorage.removeItem(STORAGE_KEY)
    setStep('quiz')
    setCurrent(0)
    setAnswers({})
    setResult(null)
    setRevealed(false)
  }

  const question = QUIZ_QUESTIONS[current]

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="What Language Suits You?"
          subtitle="Four quick questions to find your perfect match."
          center
        />

        <div className="max-w-xl mx-auto mt-12">

          {/* ── Quiz view ── */}
          {step === 'quiz' && (
            <div className="bg-white border border-primary/20 rounded-2xl shadow-sm p-8">
              {/* Progress */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-body text-text-dark/40 uppercase tracking-widest">
                  Question {current + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <div className="h-1.5 w-32 bg-primary/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <p className="font-heading text-xl font-semibold text-text-dark mb-6">
                {question.text}
              </p>

              <div className="flex flex-col gap-2">
                {question.options.map(option => (
                  <button
                    key={option.language}
                    onClick={() => handleAnswer(question.id, option.language)}
                    className="w-full text-left px-4 py-3 rounded-xl border border-primary/10 font-body text-sm text-text-dark hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-text-dark/30 text-center mt-5">
                Click an answer to continue →
              </p>
            </div>
          )}

          {/* ── Result view ── */}
          {step === 'result' && result && (
            <div
              className="bg-white border border-primary/20 rounded-2xl shadow-sm p-8 text-center transition-all duration-500"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'scale(1)' : 'scale(0.95)',
              }}
            >
              <div className="text-5xl mb-3">{result.flag}</div>
              <p className="text-xs font-body uppercase tracking-widest text-text-dark/40 mb-1">
                Your language match
              </p>
              <h3 className="font-heading text-3xl font-bold text-primary mb-3">
                {result.name}
              </h3>
              <p className="font-body text-text-dark/70 text-sm mb-6 max-w-xs mx-auto">
                {WHY_BLURBS[result.id] ?? result.tagline}
              </p>

              {/* Cultural highlights */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { emoji: '🍽️', label: result.recommendations.food[0].name },
                  { emoji: '📍', label: result.recommendations.places[0].name },
                  { emoji: '🎵', label: result.recommendations.music[0].name },
                ].map(item => (
                  <div key={item.label} className="bg-muted rounded-xl p-3">
                    <div className="text-xl mb-1">{item.emoji}</div>
                    <p className="text-xs font-body text-text-dark/70 leading-tight">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href={`/languages/${result.slug}`}
                className="inline-block w-full py-3 px-6 bg-primary text-white font-body text-sm font-medium rounded-xl hover:bg-accent transition-colors mb-3"
              >
                Explore {result.name} →
              </Link>
              <button
                onClick={handleRetake}
                className="text-xs font-body text-text-dark/40 hover:text-primary transition-colors"
              >
                ↩ Retake quiz
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 3: Commit**

```bash
git add src/components/home/LanguageQuiz.tsx
git commit -m "feat: add LanguageQuiz stepped card component"
```

---

## Task 3: Wire LanguageQuiz into the home page

**Files:**
- Modify: `src/app/page.tsx`

Current `src/app/page.tsx` (lines 1–30):

```tsx
import { getLanguages, getArticles, getMembers, getActiveAnnouncements, getUpcomingEvents } from '@/lib/data'
import HeroSection from '@/components/home/HeroSection'
import AnnouncementTicker from '@/components/home/AnnouncementTicker'
import HighlightsGrid from '@/components/home/HighlightsGrid'
import LanguageSpotlight from '@/components/home/LanguageSpotlight'
import UpcomingEvents from '@/components/home/UpcomingEvents'
import LatestArticles from '@/components/home/LatestArticles'
import StatsBar from '@/components/home/StatsBar'

export default function HomePage() {
  const languages = getLanguages()
  const announcements = getActiveAnnouncements()
  const allEvents = getUpcomingEvents()
  const articles = getArticles()
  const members = getMembers()
  const president = members.find(m => m.role === 'President') ?? members[0]
  const recentEvents = allEvents.slice(0, 2)

  return (
    <>
      <HeroSection />
      <AnnouncementTicker announcements={announcements} />
      <HighlightsGrid events={recentEvents} articles={articles} featuredMember={president} />
      <LanguageSpotlight languages={languages} />
      <UpcomingEvents events={allEvents} />
      <LatestArticles articles={articles} />
      <StatsBar />
    </>
  )
}
```

- [ ] **Step 1: Add the import and component**

Replace the content of `src/app/page.tsx` with:

```tsx
import { getLanguages, getArticles, getMembers, getActiveAnnouncements, getUpcomingEvents } from '@/lib/data'
import HeroSection from '@/components/home/HeroSection'
import AnnouncementTicker from '@/components/home/AnnouncementTicker'
import HighlightsGrid from '@/components/home/HighlightsGrid'
import LanguageSpotlight from '@/components/home/LanguageSpotlight'
import UpcomingEvents from '@/components/home/UpcomingEvents'
import LatestArticles from '@/components/home/LatestArticles'
import LanguageQuiz from '@/components/home/LanguageQuiz'
import StatsBar from '@/components/home/StatsBar'

export default function HomePage() {
  const languages = getLanguages()
  const announcements = getActiveAnnouncements()
  const allEvents = getUpcomingEvents()
  const articles = getArticles()
  const members = getMembers()
  const president = members.find(m => m.role === 'President') ?? members[0]
  const recentEvents = allEvents.slice(0, 2)

  return (
    <>
      <HeroSection />
      <AnnouncementTicker announcements={announcements} />
      <HighlightsGrid events={recentEvents} articles={articles} featuredMember={president} />
      <LanguageSpotlight languages={languages} />
      <UpcomingEvents events={allEvents} />
      <LatestArticles articles={articles} />
      <LanguageQuiz languages={languages} />
      <StatsBar />
    </>
  )
}
```

- [ ] **Step 2: Run the dev server and manually verify**

```bash
npm run dev
```

Open http://localhost:3000 and scroll down past Latest Articles. Verify:
- [ ] Quiz section appears with heading "What Language Suits You?"
- [ ] "Question 1 of 4" label and progress bar visible
- [ ] 5 answer buttons show with emoji labels
- [ ] Clicking an answer advances to question 2 (progress bar grows)
- [ ] After question 4, result card fades in with flag, name, "why" blurb, 3 highlights, explore button
- [ ] "Explore [Language] →" button links to `/languages/[slug]`
- [ ] Refresh page → result card loads immediately (localStorage)
- [ ] Click "↩ Retake quiz" → quiz resets to question 1

- [ ] **Step 3: Run full test suite**

```bash
npm test
```

Expected: all tests pass (including the new quiz tests)

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: wire LanguageQuiz into home page between LatestArticles and StatsBar"
```
