# Language Quiz — "What Language Suits You?" — Design Spec

## Goal

Add a short personality-meets-interest quiz to the home page (between Latest Articles and Stats Bar) that recommends one of the five FLC languages to the user. Result persists in localStorage so returning visitors land straight on their result.

## Architecture

**New files:**
- `data/quiz.json` — question bank with scoring map
- `src/components/home/LanguageQuiz.tsx` — stepped card quiz component (`'use client'`)

**Modified files:**
- `src/app/page.tsx` — add `<LanguageQuiz languages={languages} />` between `<LatestArticles>` and `<StatsBar>`

**Data flow:**
```
data/quiz.json (static) ──► LanguageQuiz (client component)
data/languages.json ──► getLanguages() ──► page.tsx ──► LanguageQuiz (prop)
```

No new data accessor needed — `getLanguages()` already exists and returns the full language objects including `recommendations`.

---

## Data: `data/quiz.json`

```json
{
  "questions": [
    {
      "id": "destination",
      "text": "Where would you spend a perfect week?",
      "options": [
        { "label": "🌮 Exploring street markets in Mexico City", "language": "spanish" },
        { "label": "🗼 Strolling boulevards in Paris", "language": "french" },
        { "label": "🌸 Cherry blossoms in Kyoto", "language": "japanese" },
        { "label": "🏰 Castle road through Bavaria", "language": "german" },
        { "label": "🍕 Eating your way through Rome", "language": "italian" }
      ]
    },
    {
      "id": "content",
      "text": "What kind of content pulls you in?",
      "options": [
        { "label": "💃 Telenovelas, reggaeton & soccer", "language": "spanish" },
        { "label": "🎬 Art house films & haute couture", "language": "french" },
        { "label": "🎮 Anime, manga & J-pop", "language": "japanese" },
        { "label": "📚 Philosophy, engineering & podcasts", "language": "german" },
        { "label": "🎭 Opera, fashion weeks & food shows", "language": "italian" }
      ]
    },
    {
      "id": "vibe",
      "text": "Pick a vibe that's most you:",
      "options": [
        { "label": "🔥 Passionate & spontaneous", "language": "spanish" },
        { "label": "✨ Refined & sophisticated", "language": "french" },
        { "label": "🌸 Thoughtful & aesthetic", "language": "japanese" },
        { "label": "🎯 Detail-oriented & methodical", "language": "german" },
        { "label": "☀️ Warm, creative & expressive", "language": "italian" }
      ]
    },
    {
      "id": "motivation",
      "text": "What draws you to a new language?",
      "options": [
        { "label": "🌍 It's spoken everywhere — practical", "language": "spanish" },
        { "label": "🏛️ Its history & literary tradition", "language": "french" },
        { "label": "🎌 The writing system fascinates me", "language": "japanese" },
        { "label": "🔬 The logic & precision of it", "language": "german" },
        { "label": "🎵 It sounds like music", "language": "italian" }
      ]
    }
  ]
}
```

---

## Component: `LanguageQuiz`

### Props
```ts
interface Props {
  languages: Language[]  // from getLanguages(), typed in src/lib/types.ts
}
```

### State
```ts
const [step, setStep]       = useState<'quiz' | 'result'>('quiz')
const [current, setCurrent] = useState(0)           // question index 0–3
const [scores, setScores]   = useState<Record<string, number>>({})
const [result, setResult]   = useState<Language | null>(null)
```

### Behaviour

**On mount:**
1. Check `localStorage.getItem('flc_quiz_result')` for a stored language id
2. If found, look it up in `languages` prop, set `result` and `step = 'result'`
3. If not found, show quiz from question 0

**On answer click:**
1. Add +1 to `scores[option.language]`
2. If not the last question: `setCurrent(current + 1)`
3. If last question: compute winner (language id with highest score; tie broken by the last answer's language), look up in `languages`, set `result`, set `step = 'result'`, save to `localStorage.setItem('flc_quiz_result', winner.id)`

**Retake:**
1. `localStorage.removeItem('flc_quiz_result')`
2. Reset all state to initial values

### Quiz View

```
┌─────────────────────────────────────┐
│  Question 2 of 4          ████░░░░  │  ← progress bar (50%)
│                                     │
│  "What kind of content pulls you in?"│
│                                     │
│  ┌─────────────────────────────┐    │
│  │ 💃 Telenovelas, reggaeton…  │    │
│  ├─────────────────────────────┤    │
│  │ 🎬 Art house films…         │    │
│  ├─────────────────────────────┤    │
│  │ 🎮 Anime, manga & J-pop     │    │ ← teal highlight on hover
│  ├─────────────────────────────┤    │
│  │ 📚 Philosophy & engineering │    │
│  ├─────────────────────────────┤    │
│  │ 🎭 Opera, fashion weeks…    │    │
│  └─────────────────────────────┘    │
│  Click an answer to continue →      │
└─────────────────────────────────────┘
```

- Single card, `bg-white border border-primary/20 rounded-2xl shadow-sm`
- Progress bar: `bg-primary/10` track, `bg-primary` fill, width = `(current / questions.length) * 100%`
- Each option: full-width button, `hover:bg-primary/10 hover:text-primary` transition
- Clicking an option triggers immediate advance (no Next button)

### Result View (flip in place — same card dimensions)

```
┌─────────────────────────────────────┐
│              🇯🇵                    │
│       YOUR LANGUAGE MATCH           │
│           Japanese                  │  ← teal, font-heading
│                                     │
│  You're drawn to depth and visual   │
│  storytelling — Japanese is for you.│
│                                     │
│  ┌───────┐  ┌───────┐  ┌───────┐  │
│  │  🍜   │  │  🗻   │  │  🎵   │  │
│  │ Ramen │  │Mt.Fuji│  │YOASOBI│  │
│  └───────┘  └───────┘  └───────┘  │
│                                     │
│        [  Explore Japanese  →  ]   │  ← primary teal button
│           ↩ Retake quiz             │  ← small muted text link
└─────────────────────────────────────┘
```

**"Why" blurbs** (one per language, hardcoded in component):
| Language | Blurb |
|----------|-------|
| Spanish | You're passionate, social, and love culture in full volume — Spanish is your language. |
| French | You're drawn to elegance, ideas, and beauty — French was made for you. |
| Japanese | You appreciate depth, precision, and visual storytelling — Japanese is your match. |
| German | You love logic, structure, and getting to the root of things — German suits you perfectly. |
| Italian | You're warm, expressive, and live for beauty in everyday life — Italian is calling you. |

**Cultural highlights** pulled from `language.recommendations`:
- Food: `recommendations.food[0].name`
- Place: `recommendations.places[0].name`
- Music: `recommendations.music[0].name` (+ artist)

**Transition**: `opacity-0 scale-95` → `opacity-100 scale-100` CSS transition on result reveal (Tailwind + inline style, no Framer Motion needed).

---

## Section Placement

`src/app/page.tsx` — insert between `<LatestArticles>` and `<StatsBar>`:

```tsx
<LatestArticles articles={articles} />
<LanguageQuiz languages={languages} />
<StatsBar />
```

Section has its own `max-w-4xl mx-auto px-6 py-20` wrapper inside the component, with a `<SectionHeading>` using:
- title: `"What Language Suits You?"`
- subtitle: `"Four quick questions to find your perfect match."`
- `center`

---

## localStorage

- Key: `flc_quiz_result`
- Value: language id string (e.g. `"japanese"`)
- Set: on quiz completion
- Cleared: on "Retake quiz" click

---

## Out of Scope

- No server-side persistence — localStorage only
- No animations beyond the simple opacity/scale reveal
- No "share your result" feature
- Quiz questions are not randomised — always same order
