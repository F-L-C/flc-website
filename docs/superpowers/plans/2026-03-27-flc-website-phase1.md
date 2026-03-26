# FLC Website — Phase 1: Foundation + Data

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Install all dependencies, configure the project, write all TypeScript types, all 7 JSON seed data files, all typed data helpers, and layout components (Navbar, Footer, SmoothScroll placeholder, PageTransition placeholder).

**Architecture:** Next.js 16 App Router with src/ directory. Tailwind v4 uses CSS-based config via `@theme` in globals.css — no tailwind.config.ts. Fonts loaded via next/font/google as CSS variables. Data layer: flat JSON in /data/, typed interfaces in src/lib/types.ts, helper functions in src/lib/data.ts. No test framework yet exists — install vitest for data helper tests only.

**Tech Stack:** Next.js 16.2.1, React 19, TypeScript, Tailwind CSS v4, Cormorant Garamond + DM Sans (next/font), GSAP, Lenis, Framer Motion, Three.js, react-markdown, yet-another-react-lightbox, vitest

**Spec:** `docs/superpowers/specs/2026-03-26-flc-website-design.md`

---

### Task 1: Install Dependencies + Configure Project

**Files:**
- Modify: `package.json`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `tsconfig.json`

- [ ] **Step 1: Install all runtime dependencies**

```bash
npm install gsap @gsap/react lenis framer-motion three react-markdown yet-another-react-lightbox
```

- [ ] **Step 2: Install dev dependencies**

```bash
npm install -D @types/three vitest
```

- [ ] **Step 3: Add vitest config to package.json**

Open `package.json` and add a `"test"` script and vitest config:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "test": "vitest run"
  },
  "vitest": {
    "environment": "node"
  }
}
```

- [ ] **Step 4: Replace globals.css with Tailwind v4 theme + CSS variables**

Tailwind v4 uses `@import "tailwindcss"` and `@theme {}` — no tailwind.config.ts needed.

```css
/* src/app/globals.css */
@import "tailwindcss";

@theme {
  --color-primary: #145a62;
  --color-accent: #1d7a87;
  --color-muted: #f0f7f8;
  --color-text-dark: #0f1f21;
  --color-text-light: #ffffff;
  --font-heading: var(--font-cormorant);
  --font-body: var(--font-dm-sans);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: auto; /* Lenis handles smooth scroll in Phase 3 */
}

body {
  font-family: var(--font-body), sans-serif;
  color: var(--color-text-dark);
  background: #ffffff;
}

h1, h2, h3, h4 {
  font-family: var(--font-heading), serif;
}

/* Focus rings */
:focus-visible {
  outline: 2px solid #145a62;
  outline-offset: 2px;
}
```

- [ ] **Step 5: Update layout.tsx with fonts and CSS variables**

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Foreign Language Club — MITAOE',
  description: 'Life Long Language Learning — MIT Academy of Engineering, Alandi',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 6: Verify tsconfig.json has @/* path alias**

Open `tsconfig.json`. Confirm `paths` includes `"@/*": ["./src/*"]`. If missing, add it under `compilerOptions`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

- [ ] **Step 7: Run dev server to confirm no errors**

```bash
npm run dev
```

Expected: Server starts at http://localhost:3000, no TypeScript or import errors.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json src/app/globals.css src/app/layout.tsx tsconfig.json
git commit -m "feat: install dependencies and configure project foundation"
```

---

### Task 2: TypeScript Types

**Files:**
- Create: `src/lib/types.ts`

- [ ] **Step 1: Create src/lib/types.ts with all interfaces**

```ts
// src/lib/types.ts

export interface StudyMaterial {
  title: string
  type: 'Book' | 'App' | 'YouTube' | 'Website'
  link: string
  description: string
}

export interface Scholarship {
  title: string
  description: string
  link: string
  deadline: string
}

export interface QuizQuestion {
  question: string
  options: string[]
  answer: string
}

export interface Language {
  id: string
  name: string
  slug: string
  nativeScript: string
  flag: string
  tagline: string
  about: string
  facts: string[]
  studyMaterial: StudyMaterial[]
  scholarships: Scholarship[]
  quizzes: QuizQuestion[]
}

export interface Member {
  id: string
  name: string
  photo: string
  gifPhoto: string
  role: 'President' | 'Secretary' | 'Language Lead' | 'General Member'
  languages: string[]
  bio: string
  funFact: string
  joinedYear: number
}

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  language: string
  coverImage: string
  tags: string[]
}

export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  type: 'Workshop' | 'Cultural Night' | 'Competition' | 'Social' | 'Talk' | 'Other'
  coverImage: string
  gallery: string[]
}

export interface TimelineEntry {
  id: string
  year: number
  month: string
  title: string
  description: string
  image?: string
}

export interface GalleryImage {
  src: string
  caption: string
}

export interface Gallery {
  id: string
  title: string
  date: string
  event: string
  images: GalleryImage[]
}

export interface Announcement {
  id: string
  text: string
  link: string
  linkLabel: string
  active: boolean
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add src/lib/types.ts
git commit -m "feat: add TypeScript interfaces for all data types"
```

---

### Task 3: Seed JSON Data

**Files:**
- Create: `data/languages.json`
- Create: `data/members.json`
- Create: `data/articles.json`
- Create: `data/events.json`
- Create: `data/timeline.json`
- Create: `data/gallery.json`
- Create: `data/announcements.json`

- [ ] **Step 1: Create data/languages.json**

5 languages: Spanish, French, Japanese, German, Italian. Each needs: id, name, slug, nativeScript, flag, tagline, about (2-3 sentences), facts (5 items), studyMaterial (4 items), scholarships (2 items), quizzes (5 questions).

```json
[
  {
    "id": "spanish",
    "name": "Spanish",
    "slug": "spanish",
    "nativeScript": "Español",
    "flag": "🇪🇸",
    "tagline": "The language of passion, poetry, and over 500 million speakers.",
    "about": "Spanish is a Romance language that originated in the Iberian Peninsula. With over 500 million native speakers across 20+ countries, it is the second most spoken language in the world by native speakers. Its rich literary tradition spans centuries, from Cervantes to García Márquez.",
    "facts": [
      "Spanish is the official language of 20 countries.",
      "It is the second most studied language in the world after English.",
      "Spanish has two genders for nouns: masculine and feminine.",
      "The Real Academia Española has regulated the Spanish language since 1713.",
      "Spanish-speaking countries produce some of the world's most celebrated literature."
    ],
    "studyMaterial": [
      { "title": "Duolingo Spanish", "type": "App", "link": "https://duolingo.com", "description": "Gamified daily Spanish lessons for beginners." },
      { "title": "Dreaming Spanish", "type": "YouTube", "link": "https://youtube.com/@DreamingSpanish", "description": "Comprehensible input videos from beginner to advanced." },
      { "title": "Short Stories in Spanish", "type": "Book", "link": "#", "description": "Bilingual short stories for intermediate learners by Olly Richards." },
      { "title": "SpanishDict", "type": "Website", "link": "https://spanishdict.com", "description": "Dictionary, conjugator, and grammar reference all in one." }
    ],
    "scholarships": [
      { "title": "ICCR Spanish Language Scholarship", "description": "Government of India scholarship for Spanish language studies abroad.", "link": "#", "deadline": "March 31, 2026" },
      { "title": "Instituto Cervantes Grant", "description": "Grants for Hindi-speaking students to study Spanish culture and language.", "link": "#", "deadline": "June 15, 2026" }
    ],
    "quizzes": [
      { "question": "How do you say 'Good morning' in Spanish?", "options": ["Buenos días", "Buenas noches", "Buenas tardes", "Hola"], "answer": "Buenos días" },
      { "question": "Which country has the most Spanish speakers?", "options": ["Mexico", "Spain", "Colombia", "Argentina"], "answer": "Mexico" },
      { "question": "What is the Spanish word for 'library'?", "options": ["Librería", "Biblioteca", "Libro", "Librero"], "answer": "Biblioteca" },
      { "question": "How many letters are in the Spanish alphabet?", "options": ["26", "27", "28", "25"], "answer": "27" },
      { "question": "What does 'Mucho gusto' mean?", "options": ["Thank you very much", "Nice to meet you", "You're welcome", "Goodbye"], "answer": "Nice to meet you" }
    ]
  },
  {
    "id": "french",
    "name": "French",
    "slug": "french",
    "nativeScript": "Français",
    "flag": "🇫🇷",
    "tagline": "The language of diplomacy, art, and gastronomy.",
    "about": "French is a Romance language spoken by approximately 300 million people across 5 continents. It is an official language of 29 countries and one of the six official languages of the United Nations. French culture has deeply influenced art, cuisine, fashion, and philosophy worldwide.",
    "facts": [
      "French is an official language in 29 countries — more than any other language.",
      "About 45% of modern English words have French origins.",
      "French was the international language of diplomacy until the 20th century.",
      "The Académie française, founded in 1635, is the official authority on the French language.",
      "French is the fastest-growing language in Africa by number of speakers."
    ],
    "studyMaterial": [
      { "title": "Babbel French", "type": "App", "link": "https://babbel.com", "description": "Structured lessons focused on conversational French." },
      { "title": "Français avec Pierre", "type": "YouTube", "link": "https://youtube.com/@francaisavecpierre", "description": "Clear explanations of French grammar and vocabulary." },
      { "title": "Le Petit Prince", "type": "Book", "link": "#", "description": "Antoine de Saint-Exupéry's classic — perfect for intermediate readers." },
      { "title": "TV5Monde", "type": "Website", "link": "https://tv5monde.com/langue-francaise", "description": "Free French language learning resources from a global broadcaster." }
    ],
    "scholarships": [
      { "title": "French Government Excellence Scholarship", "description": "Full scholarship for Indian students to pursue higher education in France.", "link": "#", "deadline": "January 31, 2027" },
      { "title": "Alliance Française Grant", "description": "Partial scholarship for DELF/DALF certification courses.", "link": "#", "deadline": "April 30, 2026" }
    ],
    "quizzes": [
      { "question": "What does 'Bonjour' mean?", "options": ["Goodbye", "Good morning/Hello", "Good night", "See you soon"], "answer": "Good morning/Hello" },
      { "question": "Which language family does French belong to?", "options": ["Germanic", "Slavic", "Romance", "Celtic"], "answer": "Romance" },
      { "question": "How do you say 'water' in French?", "options": ["Eau", "Feu", "Air", "Terre"], "answer": "Eau" },
      { "question": "Which country has the most French speakers?", "options": ["France", "Belgium", "DR Congo", "Canada"], "answer": "DR Congo" },
      { "question": "What is the French word for 'book'?", "options": ["Buch", "Livre", "Libro", "Liber"], "answer": "Livre" }
    ]
  },
  {
    "id": "japanese",
    "name": "Japanese",
    "slug": "japanese",
    "nativeScript": "日本語",
    "flag": "🇯🇵",
    "tagline": "A language of precision, poetry, and three writing systems.",
    "about": "Japanese is spoken by approximately 125 million people, primarily in Japan. It uses three writing systems: hiragana, katakana, and kanji. Japanese culture — from anime and manga to cuisine and technology — has made the language increasingly popular worldwide among learners of all ages.",
    "facts": [
      "Japanese has three writing systems used simultaneously: hiragana, katakana, and kanji.",
      "There are over 50,000 kanji characters, though about 2,000 are used in daily life.",
      "Japanese has no plural forms — context determines singular or plural.",
      "Honorific speech (keigo) changes verb forms and vocabulary based on social hierarchy.",
      "Japan has the highest density of vending machines in the world — over 5 million!"
    ],
    "studyMaterial": [
      { "title": "Genki Textbook Series", "type": "Book", "link": "#", "description": "The gold standard beginner-to-intermediate Japanese textbook used in universities worldwide." },
      { "title": "WaniKani", "type": "Website", "link": "https://wanikani.com", "description": "SRS-based kanji and vocabulary learning platform." },
      { "title": "JapanesePod101", "type": "YouTube", "link": "https://youtube.com/@japanesepod101", "description": "Video lessons from absolute beginner to advanced." },
      { "title": "Anki", "type": "App", "link": "https://apps.ankiweb.net", "description": "Spaced-repetition flashcard app — essential for kanji memorization." }
    ],
    "scholarships": [
      { "title": "MEXT Japanese Government Scholarship", "description": "Fully-funded scholarship by the Japanese government for undergraduate and graduate study in Japan.", "link": "#", "deadline": "May 15, 2026" },
      { "title": "Japan Foundation Language Fellowship", "description": "Fellowship for intensive Japanese language training at institutions in Japan.", "link": "#", "deadline": "February 28, 2027" }
    ],
    "quizzes": [
      { "question": "What does 'ありがとう' (Arigatou) mean?", "options": ["Hello", "Goodbye", "Thank you", "Sorry"], "answer": "Thank you" },
      { "question": "How many hiragana characters are there?", "options": ["26", "46", "52", "64"], "answer": "46" },
      { "question": "What is the Japanese word for 'mountain'?", "options": ["川 (Kawa)", "山 (Yama)", "海 (Umi)", "空 (Sora)"], "answer": "山 (Yama)" },
      { "question": "Which writing system is used for foreign loanwords in Japanese?", "options": ["Hiragana", "Kanji", "Katakana", "Romaji"], "answer": "Katakana" },
      { "question": "What does 'Konnichiwa' mean?", "options": ["Good morning", "Good evening", "Hello / Good afternoon", "Goodbye"], "answer": "Hello / Good afternoon" }
    ]
  },
  {
    "id": "german",
    "name": "German",
    "slug": "german",
    "nativeScript": "Deutsch",
    "flag": "🇩🇪",
    "tagline": "The language of thinkers, engineers, and compound words.",
    "about": "German is spoken by approximately 100 million native speakers across Germany, Austria, Switzerland, and other countries. It is the most widely spoken native language in the European Union. German is renowned for its compound words, grammatical precision, and its central role in philosophy, science, and engineering.",
    "facts": [
      "German is famous for extremely long compound words — 'Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz' is a real word.",
      "German has three grammatical genders: masculine, feminine, and neuter.",
      "About 26% of English words have Germanic roots.",
      "German is the most widely spoken native language in the European Union.",
      "Germany is the world's second-largest book market after the US."
    ],
    "studyMaterial": [
      { "title": "Deutsche Welle Learn German", "type": "Website", "link": "https://dw.com/en/learn-german/s-2055", "description": "Free, high-quality German lessons from Germany's international broadcaster." },
      { "title": "Nicos Weg", "type": "YouTube", "link": "https://youtube.com/@deutschmitmarija", "description": "A narrative video course following a character through daily German life." },
      { "title": "Pimsleur German", "type": "App", "link": "https://pimsleur.com", "description": "Audio-focused language learning — ideal for pronunciation." },
      { "title": "Hammer's German Grammar", "type": "Book", "link": "#", "description": "The definitive reference grammar for serious German learners." }
    ],
    "scholarships": [
      { "title": "DAAD Scholarship", "description": "Germany's most prestigious scholarship for international students — covers tuition, living expenses, and health insurance.", "link": "#", "deadline": "October 15, 2026" },
      { "title": "Goethe-Institut Language Scholarship", "description": "Scholarship for intensive German language courses at Goethe-Institut centers.", "link": "#", "deadline": "March 1, 2027" }
    ],
    "quizzes": [
      { "question": "How do you say 'Thank you' in German?", "options": ["Bitte", "Danke", "Entschuldigung", "Gern geschehen"], "answer": "Danke" },
      { "question": "How many grammatical genders does German have?", "options": ["2", "3", "4", "1"], "answer": "3" },
      { "question": "What does 'Weltanschauung' mean?", "options": ["World travel", "Worldview / philosophy of life", "World language", "World heritage"], "answer": "Worldview / philosophy of life" },
      { "question": "Which country has the most native German speakers?", "options": ["Austria", "Switzerland", "Germany", "Luxembourg"], "answer": "Germany" },
      { "question": "What is the German word for 'school'?", "options": ["Schule", "Schal", "Schloss", "Schiff"], "answer": "Schule" }
    ]
  },
  {
    "id": "italian",
    "name": "Italian",
    "slug": "italian",
    "nativeScript": "Italiano",
    "flag": "🇮🇹",
    "tagline": "The language of art, opera, cuisine, and la dolce vita.",
    "about": "Italian is spoken by approximately 85 million people worldwide and is the official language of Italy, San Marino, and one of the official languages of Switzerland. As the closest modern language to Latin, Italian is considered one of the most musical and beautiful languages in the world, with a rich heritage in art, music, and literature.",
    "facts": [
      "Italian is the closest living language to Latin.",
      "Italian is the official language of classical music — terms like piano, forte, and allegro are all Italian.",
      "Italy has more UNESCO World Heritage Sites than any other country.",
      "The Italian alphabet has only 21 letters — it lacks J, K, W, X, and Y.",
      "Pizza, pasta, and espresso are Italian words adopted globally."
    ],
    "studyMaterial": [
      { "title": "Italiano con Elisa", "type": "YouTube", "link": "https://youtube.com/@italianoconelisa", "description": "Entertaining grammar and vocabulary lessons from a native speaker." },
      { "title": "Assimil Italian", "type": "Book", "link": "#", "description": "The classic self-study method using natural dialogues and progressive learning." },
      { "title": "Clozemaster", "type": "App", "link": "https://clozemaster.com", "description": "Context-based vocabulary practice with thousands of Italian sentences." },
      { "title": "RAI Learn Italian", "type": "Website", "link": "https://rai.it", "description": "Free Italian learning resources from Italy's public broadcasting service." }
    ],
    "scholarships": [
      { "title": "Italian Government Scholarship (MAECI)", "description": "Full scholarship from the Italian Ministry of Foreign Affairs for study, research, and language courses in Italy.", "link": "#", "deadline": "February 10, 2027" },
      { "title": "Società Dante Alighieri Grant", "description": "Scholarship for Italian language certification courses (PLIDA) offered in India.", "link": "#", "deadline": "September 30, 2026" }
    ],
    "quizzes": [
      { "question": "How do you say 'Good evening' in Italian?", "options": ["Buongiorno", "Buona sera", "Buona notte", "Ciao"], "answer": "Buona sera" },
      { "question": "Which language is Italian closest to?", "options": ["Spanish", "French", "Latin", "Portuguese"], "answer": "Latin" },
      { "question": "What does 'Grazie' mean?", "options": ["Please", "Goodbye", "Thank you", "Hello"], "answer": "Thank you" },
      { "question": "How many letters are in the Italian alphabet?", "options": ["26", "21", "23", "24"], "answer": "21" },
      { "question": "What is the Italian word for 'beautiful'?", "options": ["Bello", "Bravo", "Bene", "Buono"], "answer": "Bello" }
    ]
  }
]
```

- [ ] **Step 2: Create data/members.json**

8 members. Use `/images/members/name.jpg` and `/images/members/name.gif` as placeholders.

```json
[
  {
    "id": "tanvi-sharma",
    "name": "Tanvi Sharma",
    "photo": "/images/members/tanvi-sharma.jpg",
    "gifPhoto": "/images/members/tanvi-sharma.gif",
    "role": "President",
    "languages": ["french", "italian"],
    "bio": "Tanvi has been studying French since high school and picked up Italian during the pandemic. She leads the club with a focus on cultural exchange and making language learning fun for everyone.",
    "funFact": "She once watched an entire French film series without subtitles and understood 90% of it.",
    "joinedYear": 2022
  },
  {
    "id": "arjun-mehta",
    "name": "Arjun Mehta",
    "photo": "/images/members/arjun-mehta.jpg",
    "gifPhoto": "/images/members/arjun-mehta.gif",
    "role": "Secretary",
    "languages": ["japanese"],
    "bio": "Arjun started learning Japanese out of love for anime and ended up becoming obsessed with the writing system. He manages club communications and events.",
    "funFact": "He can write his name in kanji, hiragana, and katakana in under 10 seconds.",
    "joinedYear": 2022
  },
  {
    "id": "priya-nair",
    "name": "Priya Nair",
    "photo": "/images/members/priya-nair.jpg",
    "gifPhoto": "/images/members/priya-nair.gif",
    "role": "Language Lead",
    "languages": ["spanish"],
    "bio": "Priya leads the Spanish cohort and organizes weekly conversation sessions. She is passionate about Latin American culture and cuisine.",
    "funFact": "She has memorized the lyrics to over 50 Spanish songs.",
    "joinedYear": 2023
  },
  {
    "id": "rohan-desai",
    "name": "Rohan Desai",
    "photo": "/images/members/rohan-desai.jpg",
    "gifPhoto": "/images/members/rohan-desai.gif",
    "role": "Language Lead",
    "languages": ["german"],
    "bio": "Rohan leads the German cohort and is preparing for his DAAD scholarship application. He finds German grammar logically satisfying.",
    "funFact": "He can pronounce 'Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz' without pausing.",
    "joinedYear": 2023
  },
  {
    "id": "aisha-khan",
    "name": "Aisha Khan",
    "photo": "/images/members/aisha-khan.jpg",
    "gifPhoto": "/images/members/aisha-khan.gif",
    "role": "Language Lead",
    "languages": ["french", "italian"],
    "bio": "Aisha leads both the French and Italian cohorts, drawing on the similarities between the two Romance languages. She dreams of studying literature in Paris.",
    "funFact": "She once confused her French and Italian accents mid-sentence and invented a new dialect.",
    "joinedYear": 2022
  },
  {
    "id": "siddharth-joshi",
    "name": "Siddharth Joshi",
    "photo": "/images/members/siddharth-joshi.jpg",
    "gifPhoto": "/images/members/siddharth-joshi.gif",
    "role": "General Member",
    "languages": ["japanese"],
    "bio": "Sid joined the club after his JLPT N5 success and now aims for N3. He loves how learning Japanese changed the way he thinks about structure and context.",
    "funFact": "He has watched over 200 anime series — all in Japanese with Japanese subtitles.",
    "joinedYear": 2024
  },
  {
    "id": "meera-pillai",
    "name": "Meera Pillai",
    "photo": "/images/members/meera-pillai.jpg",
    "gifPhoto": "/images/members/meera-pillai.gif",
    "role": "General Member",
    "languages": ["spanish", "french"],
    "bio": "Meera is learning both Spanish and French simultaneously, fascinated by how similar yet distinct they are. She blogs about her language learning journey.",
    "funFact": "She once accidentally ordered food in Spanish at a French restaurant and still got what she wanted.",
    "joinedYear": 2024
  },
  {
    "id": "dev-kulkarni",
    "name": "Dev Kulkarni",
    "photo": "/images/members/dev-kulkarni.jpg",
    "gifPhoto": "/images/members/dev-kulkarni.gif",
    "role": "General Member",
    "languages": ["german"],
    "bio": "Dev is a German learner who approaches the language like an engineer — breaking down grammar rules into systems and patterns. He built a custom Anki deck for German cases.",
    "funFact": "He uses German as his phone language to immerse himself daily.",
    "joinedYear": 2024
  }
]
```

- [ ] **Step 3: Create data/articles.json**

5 articles, one per language. Use `/images/articles/slug.jpg` for cover images.

```json
[
  {
    "id": "art-1",
    "slug": "why-spanish-is-the-perfect-first-language",
    "title": "Why Spanish Is the Perfect First Foreign Language",
    "excerpt": "From its phonetic spelling to its global reach, Spanish offers language learners the fastest path to real-world fluency.",
    "content": "# Why Spanish Is the Perfect First Foreign Language\n\nIf you've ever wondered which language to learn first, the answer for most English speakers is surprisingly simple: Spanish.\n\n## It's Phonetically Consistent\n\nUnlike English, Spanish is spelled almost exactly as it sounds. Once you learn the sounds of the 27-letter alphabet, you can read any Spanish text aloud — even if you don't understand it.\n\n## Massive Global Community\n\nWith over 500 million native speakers across 20+ countries, the chances of using Spanish in real life — whether traveling, working, or simply making friends — are extraordinarily high.\n\n## Fastest Path to Fluency\n\nThe US Foreign Service Institute classifies Spanish as a Category 1 language for English speakers, requiring roughly 600-750 hours to reach professional proficiency. That's roughly half the time needed for German, and a fraction of what Japanese requires.\n\n## Start Today\n\nThe FLC Spanish cohort meets every Tuesday for conversation practice. Whether you're a complete beginner or brushing up on your skills, everyone is welcome.",
    "author": "priya-nair",
    "date": "2026-02-10",
    "language": "spanish",
    "coverImage": "/images/articles/why-spanish-is-the-perfect-first-language.jpg",
    "tags": ["spanish", "beginners", "tips"]
  },
  {
    "id": "art-2",
    "slug": "the-french-connection-why-english-speakers-already-know-french",
    "title": "The French Connection: Why English Speakers Already Know French",
    "excerpt": "Nearly half of English vocabulary has French roots. You already speak more French than you think.",
    "content": "# The French Connection\n\nHere's a secret most language teachers don't tell you: if you speak English, you already know thousands of French words.\n\n## The Norman Conquest Changed Everything\n\nIn 1066, William the Conqueror brought French to England. For the next 300 years, French was the language of the English court, law, and literature. The result? An estimated 10,000 French words entered English, many of which are still in use today.\n\n## Words You Already Know\n\nConsider: *restaurant, café, ballet, genre, bureau, entrepreneur, naive, résumé, petite, chauffeur.* All French. All used daily in English.\n\n## False Friends to Watch\n\nOf course, some words look similar but mean different things. *Librairie* means bookshop, not library. *Sensible* means sensitive, not sensible. These are called 'faux amis' and are worth learning early.\n\n## Join Our French Sessions\n\nThe FLC French cohort explores these connections every week. Come discover how much French you already speak.",
    "author": "aisha-khan",
    "date": "2026-01-28",
    "language": "french",
    "coverImage": "/images/articles/the-french-connection.jpg",
    "tags": ["french", "etymology", "history"]
  },
  {
    "id": "art-3",
    "slug": "three-writing-systems-one-language-the-beauty-of-japanese-script",
    "title": "Three Writing Systems, One Language: The Beauty of Japanese Script",
    "excerpt": "Japanese uses three writing systems simultaneously. Far from being a burden, this makes the language uniquely expressive.",
    "content": "# Three Writing Systems, One Language\n\nWhen learners discover that Japanese has three writing systems, the reaction is usually panic. But spend a month with the language and you'll begin to see why this complexity is actually one of Japanese's greatest features.\n\n## Hiragana: The Foundation\n\nHiragana is a syllabic alphabet of 46 characters representing every sound in Japanese. Children learn it first; language learners should too. Most beginners can master hiragana in 1-2 weeks.\n\n## Katakana: The Foreign Word Detector\n\nKatakana has the same 46 sounds but is used exclusively for foreign loanwords and emphasis. Once you recognize katakana, you can read loan words directly: コンピューター (*konpyuutaa*) = computer.\n\n## Kanji: The Meaning Carriers\n\nKanji are Chinese-origin characters, each carrying meaning. The character 山 means mountain. 川 means river. 日 means sun or day. Learning 2,000 core kanji takes time, but each one you learn unlocks dozens of vocabulary words.\n\n## Why It Works Together\n\nA sentence in Japanese might use all three systems simultaneously, each serving a different purpose. This layering creates a richness of expression that is genuinely unique among world languages.",
    "author": "arjun-mehta",
    "date": "2026-03-05",
    "language": "japanese",
    "coverImage": "/images/articles/three-writing-systems.jpg",
    "tags": ["japanese", "writing", "kanji"]
  },
  {
    "id": "art-4",
    "slug": "german-grammar-is-not-your-enemy",
    "title": "German Grammar Is Not Your Enemy",
    "excerpt": "German has a reputation for fearsome grammar. But once you see the system behind it, everything clicks.",
    "content": "# German Grammar Is Not Your Enemy\n\nAsk anyone who gave up learning German and they'll probably cite the cases, the genders, or the word order. But here's the truth: German grammar is hard because it's *systematic*, not because it's chaotic.\n\n## The Four Cases\n\nGerman has four grammatical cases: Nominative, Accusative, Dative, and Genitive. Each changes how articles and adjectives look. This sounds daunting but it gives German incredible precision — you always know exactly what role each noun plays in a sentence.\n\n## Three Genders, One Pattern\n\nDer (masculine), die (feminine), das (neuter). Every German noun has a gender. The trick? Learn the gender with the noun from day one, and it becomes natural.\n\n## Word Order as Expression\n\nGerman's flexible word order isn't random — it expresses emphasis. Moving elements to the front of a sentence foregrounds them. This is a feature, not a bug.\n\n## The Engineering Mindset\n\nGerman rewards learners who approach it like a system to be understood rather than rules to be memorized. Once the underlying logic clicks, progress accelerates dramatically.",
    "author": "rohan-desai",
    "date": "2026-02-20",
    "language": "german",
    "coverImage": "/images/articles/german-grammar.jpg",
    "tags": ["german", "grammar", "tips"]
  },
  {
    "id": "art-5",
    "slug": "italian-the-language-that-sounds-like-music",
    "title": "Italian: The Language That Sounds Like Music",
    "excerpt": "Every opera is written in Italian for a reason. The language's phonetics make it one of the most musical sounds in the world.",
    "content": "# Italian: The Language That Sounds Like Music\n\nThere's a reason opera has been composed in Italian for centuries. Something about the phonetics — the open vowels, the flowing consonants, the rhythm — makes Italian sound inherently musical.\n\n## Open Vowels, Musical Tone\n\nItalian words almost always end in vowels, giving speech an open, resonant quality. Compare the clipped endings of English with the flowing cadence of Italian: *la dolce vita*, *amore mio*, *bella Italia.*\n\n## The Musical Vocabulary We Borrowed\n\nEvery classical musician uses Italian daily: *piano, forte, allegro, andante, crescendo, solo, tempo.* The language of music is Italian because Italian was the language of the composers who codified western classical music.\n\n## La Bella Lingua\n\nItalian's reputation as *la bella lingua* — the beautiful language — is well-earned. Even mundane conversations feel poetic when spoken with proper intonation.\n\n## Closest to Latin\n\nFor anyone interested in the roots of language itself, Italian is a window into Latin. Many Italian words are nearly identical to their Latin origins, making it a fascinating study for etymology lovers.\n\n## Join Us\n\nThe FLC Italian cohort explores both the language and the culture — from Renaissance art to modern cinema. All levels welcome.",
    "author": "tanvi-sharma",
    "date": "2026-03-15",
    "language": "italian",
    "coverImage": "/images/articles/italian-music.jpg",
    "tags": ["italian", "culture", "phonetics"]
  }
]
```

- [ ] **Step 4: Create data/events.json**

6 events: 2 upcoming (dates in future), 4 past.

```json
[
  {
    "id": "evt-1",
    "title": "Spring Language Fair 2026",
    "date": "2026-04-12",
    "time": "10:00 AM",
    "location": "MITAOE Amphitheatre",
    "description": "Our biggest event of the year — five language stations, live performances, cultural food stalls, and a flagship language quiz competition open to all students.",
    "type": "Cultural Night",
    "coverImage": "/images/events/spring-language-fair-2026.jpg",
    "gallery": []
  },
  {
    "id": "evt-2",
    "title": "JLPT Preparation Workshop",
    "date": "2026-04-25",
    "time": "2:00 PM",
    "location": "Room 204, Main Building",
    "description": "Intensive preparation session for JLPT N5 and N4 candidates. Covers grammar patterns, vocabulary strategies, and mock listening exercises.",
    "type": "Workshop",
    "coverImage": "/images/events/jlpt-prep-2026.jpg",
    "gallery": []
  },
  {
    "id": "evt-3",
    "title": "Italian Film Night",
    "date": "2026-02-14",
    "time": "6:30 PM",
    "location": "Seminar Hall B",
    "description": "A screening of Cinema Paradiso with live discussion on Italian cinema, culture, and the evolution of the Italian language in film.",
    "type": "Cultural Night",
    "coverImage": "/images/events/italian-film-night.jpg",
    "gallery": ["gallery-1"]
  },
  {
    "id": "evt-4",
    "title": "German Stammtisch",
    "date": "2026-01-18",
    "time": "4:00 PM",
    "location": "FLC Room, 3rd Floor",
    "description": "Monthly informal German conversation table — all levels welcome. No preparation needed, just show up and practice!",
    "type": "Social",
    "coverImage": "/images/events/german-stammtisch.jpg",
    "gallery": ["gallery-2"]
  },
  {
    "id": "evt-5",
    "title": "DELF B1 Certification Talk",
    "date": "2025-11-22",
    "time": "3:00 PM",
    "location": "Room 101, Main Building",
    "description": "Former DELF candidates from MITAOE share their preparation strategies, resources, and exam experience for the B1 French certification.",
    "type": "Talk",
    "coverImage": "/images/events/delf-talk.jpg",
    "gallery": []
  },
  {
    "id": "evt-6",
    "title": "FLC Annual Talent Show",
    "date": "2025-10-10",
    "time": "5:00 PM",
    "location": "MITAOE Auditorium",
    "description": "Members performed songs, poems, skits, and speeches in their target languages. Our most-attended event of 2025.",
    "type": "Cultural Night",
    "coverImage": "/images/events/talent-show-2025.jpg",
    "gallery": []
  }
]
```

- [ ] **Step 5: Create data/timeline.json**

10 entries from club founding to present.

```json
[
  {
    "id": "tl-1",
    "year": 2018,
    "month": "August",
    "title": "Club Founded",
    "description": "The Foreign Language Club was established at MITAOE by a group of five students passionate about Spanish and French. The founding meeting had 12 attendees.",
    "image": "/images/timeline/founding.jpg"
  },
  {
    "id": "tl-2",
    "year": 2018,
    "month": "December",
    "title": "First Language Fair",
    "description": "The inaugural Language Fair drew over 100 students and featured Spanish and French booths, cultural food, and a quiz competition.",
    "image": null
  },
  {
    "id": "tl-3",
    "year": 2019,
    "month": "March",
    "title": "Japanese Cohort Launched",
    "description": "Growing interest in Japanese culture and anime led to the formation of the Japanese cohort, the club's first non-European language group.",
    "image": "/images/timeline/japanese-launch.jpg"
  },
  {
    "id": "tl-4",
    "year": 2019,
    "month": "September",
    "title": "First DELF Certification Success",
    "description": "Two club members passed the DELF B1 French certification — the first external certifications achieved by FLC members.",
    "image": null
  },
  {
    "id": "tl-5",
    "year": 2020,
    "month": "April",
    "title": "Virtual Sessions During COVID",
    "description": "The club moved entirely online and saw its highest-ever attendance with weekly virtual language meetups and language exchange partnerships.",
    "image": null
  },
  {
    "id": "tl-6",
    "year": 2021,
    "month": "January",
    "title": "German Cohort Launched",
    "description": "Inspired by the DAAD scholarship opportunities, a group of engineering students formed the German cohort to learn the language of engineering.",
    "image": "/images/timeline/german-launch.jpg"
  },
  {
    "id": "tl-7",
    "year": 2022,
    "month": "March",
    "title": "First JLPT Certification",
    "description": "Three members passed JLPT N5, marking the first Japanese proficiency certifications for the club.",
    "image": null
  },
  {
    "id": "tl-8",
    "year": 2023,
    "month": "August",
    "title": "Italian Cohort Launched",
    "description": "The Italian cohort was launched, completing the club's focus on the five major European languages alongside Japanese.",
    "image": "/images/timeline/italian-launch.jpg"
  },
  {
    "id": "tl-9",
    "year": 2024,
    "month": "February",
    "title": "Reached 100 Active Members",
    "description": "FLC crossed 100 active members — a milestone celebrated with a multilingual cultural night featuring all five language cohorts.",
    "image": "/images/timeline/100-members.jpg"
  },
  {
    "id": "tl-10",
    "year": 2025,
    "month": "October",
    "title": "First International Exchange",
    "description": "Four FLC members participated in a virtual language exchange with students from Tokyo University of Foreign Studies and Universidad de Salamanca.",
    "image": null
  }
]
```

- [ ] **Step 6: Create data/gallery.json**

```json
[
  {
    "id": "gallery-1",
    "title": "Italian Film Night — February 2026",
    "date": "2026-02-14",
    "event": "evt-3",
    "images": [
      { "src": "/images/events/gallery/italian-film-night-1.jpg", "caption": "Members gathering before the screening" },
      { "src": "/images/events/gallery/italian-film-night-2.jpg", "caption": "Cinema Paradiso projected on the big screen" },
      { "src": "/images/events/gallery/italian-film-night-3.jpg", "caption": "Post-film discussion led by Aisha" },
      { "src": "/images/events/gallery/italian-film-night-4.jpg", "caption": "Italian snacks prepared by club members" },
      { "src": "/images/events/gallery/italian-film-night-5.jpg", "caption": "Q&A about Italian cinema history" },
      { "src": "/images/events/gallery/italian-film-night-6.jpg", "caption": "Group photo at the end of the evening" }
    ]
  },
  {
    "id": "gallery-2",
    "title": "German Stammtisch — January 2026",
    "date": "2026-01-18",
    "event": "evt-4",
    "images": [
      { "src": "/images/events/gallery/stammtisch-1.jpg", "caption": "Rohan leading a conversation exercise" },
      { "src": "/images/events/gallery/stammtisch-2.jpg", "caption": "Members practicing German greetings" },
      { "src": "/images/events/gallery/stammtisch-3.jpg", "caption": "Flashcard activity for German cases" },
      { "src": "/images/events/gallery/stammtisch-4.jpg", "caption": "Group conversation in German" },
      { "src": "/images/events/gallery/stammtisch-5.jpg", "caption": "German cultural trivia round" },
      { "src": "/images/events/gallery/stammtisch-6.jpg", "caption": "End-of-session group photo" }
    ]
  }
]
```

- [ ] **Step 7: Create data/announcements.json**

```json
[
  {
    "id": "ann-1",
    "text": "Spring Language Fair on April 12 — Register your team for the quiz competition!",
    "link": "/events",
    "linkLabel": "View Events",
    "active": true
  },
  {
    "id": "ann-2",
    "text": "New article: 'Italian — The Language That Sounds Like Music' — Read it now.",
    "link": "/articles/italian-the-language-that-sounds-like-music",
    "linkLabel": "Read Article",
    "active": true
  },
  {
    "id": "ann-3",
    "text": "FLC is now accepting new members for the 2026–27 academic year. All languages welcome!",
    "link": "/members",
    "linkLabel": "Meet the Team",
    "active": true
  }
]
```

- [ ] **Step 8: Commit all seed data**

```bash
git add data/
git commit -m "feat: add seed data for all 7 JSON files"
```

---

### Task 4: Data Helpers + Tests

**Files:**
- Create: `src/lib/data.ts`
- Create: `src/lib/data.test.ts`

- [ ] **Step 1: Write the failing tests first**

```ts
// src/lib/data.test.ts
import { describe, it, expect } from 'vitest'
import {
  getLanguages, getLanguageBySlug, getMembers, getMemberById,
  getArticles, getArticleBySlug, getArticlesByLanguage,
  getEvents, getUpcomingEvents, getPastEvents, getEventById,
  getTimeline, getGalleries, getGalleryByEventId, getActiveAnnouncements,
} from './data'

describe('getLanguages', () => {
  it('returns an array of 5 languages', () => {
    const langs = getLanguages()
    expect(langs).toHaveLength(5)
  })
  it('each language has a slug', () => {
    getLanguages().forEach(l => expect(l.slug).toBeTruthy())
  })
})

describe('getLanguageBySlug', () => {
  it('returns the correct language', () => {
    const lang = getLanguageBySlug('japanese')
    expect(lang?.name).toBe('Japanese')
  })
  it('returns undefined for unknown slug', () => {
    expect(getLanguageBySlug('klingon')).toBeUndefined()
  })
})

describe('getMembers', () => {
  it('returns 8 members', () => {
    expect(getMembers()).toHaveLength(8)
  })
})

describe('getMemberById', () => {
  it('returns member by id', () => {
    const m = getMemberById('tanvi-sharma')
    expect(m?.role).toBe('President')
  })
  it('returns undefined for unknown id', () => {
    expect(getMemberById('nobody')).toBeUndefined()
  })
})

describe('getArticles', () => {
  it('returns 5 articles', () => {
    expect(getArticles()).toHaveLength(5)
  })
})

describe('getArticleBySlug', () => {
  it('returns the correct article', () => {
    const a = getArticleBySlug('why-spanish-is-the-perfect-first-language')
    expect(a?.language).toBe('spanish')
  })
})

describe('getArticlesByLanguage', () => {
  it('returns only articles for given language', () => {
    const articles = getArticlesByLanguage('japanese')
    expect(articles.every(a => a.language === 'japanese')).toBe(true)
  })
})

describe('getEvents', () => {
  it('returns 6 events', () => {
    expect(getEvents()).toHaveLength(6)
  })
})

describe('getUpcomingEvents', () => {
  it('returns only future events', () => {
    const now = new Date().toISOString().split('T')[0]
    getUpcomingEvents().forEach(e => expect(e.date >= now).toBe(true))
  })
})

describe('getPastEvents', () => {
  it('returns only past events', () => {
    const now = new Date().toISOString().split('T')[0]
    getPastEvents().forEach(e => expect(e.date < now).toBe(true))
  })
})

describe('getEventById', () => {
  it('finds event by id', () => {
    expect(getEventById('evt-1')?.title).toBeTruthy()
  })
})

describe('getTimeline', () => {
  it('returns 10 entries sorted by year asc', () => {
    const tl = getTimeline()
    expect(tl).toHaveLength(10)
    expect(tl[0].year).toBeLessThanOrEqual(tl[tl.length - 1].year)
  })
})

describe('getGalleries', () => {
  it('returns all gallery entries', () => {
    expect(getGalleries().length).toBeGreaterThan(0)
  })
})

describe('getGalleryByEventId', () => {
  it('finds gallery by event id', () => {
    expect(getGalleryByEventId('evt-3')?.title).toBeTruthy()
  })
  it('returns undefined when no gallery', () => {
    expect(getGalleryByEventId('evt-1')).toBeUndefined()
  })
})

describe('getActiveAnnouncements', () => {
  it('returns only active announcements', () => {
    getActiveAnnouncements().forEach(a => expect(a.active).toBe(true))
  })
})
```

- [ ] **Step 2: Run tests — confirm they all fail**

```bash
npm test
```

Expected: All tests fail with "Cannot find module './data'".

- [ ] **Step 3: Implement src/lib/data.ts**

```ts
// src/lib/data.ts
import type { Language, Member, Article, Event, TimelineEntry, Gallery, Announcement } from './types'

import languagesRaw from '../../data/languages.json'
import membersRaw from '../../data/members.json'
import articlesRaw from '../../data/articles.json'
import eventsRaw from '../../data/events.json'
import timelineRaw from '../../data/timeline.json'
import galleryRaw from '../../data/gallery.json'
import announcementsRaw from '../../data/announcements.json'

const languages = languagesRaw as Language[]
const members = membersRaw as Member[]
const articles = articlesRaw as Article[]
const events = eventsRaw as Event[]
const timeline = timelineRaw as TimelineEntry[]
const galleries = galleryRaw as Gallery[]
const announcements = announcementsRaw as Announcement[]

export function getLanguages(): Language[] {
  return languages
}

export function getLanguageBySlug(slug: string): Language | undefined {
  return languages.find(l => l.slug === slug)
}

export function getMembers(): Member[] {
  return members
}

export function getMemberById(id: string): Member | undefined {
  return members.find(m => m.id === id)
}

export function getArticles(): Article[] {
  return articles
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug)
}

export function getArticlesByLanguage(language: string): Article[] {
  return articles.filter(a => a.language === language)
}

export function getEvents(): Event[] {
  return events
}

export function getUpcomingEvents(): Event[] {
  const today = new Date().toISOString().split('T')[0]
  return events.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}

export function getPastEvents(): Event[] {
  const today = new Date().toISOString().split('T')[0]
  return events.filter(e => e.date < today).sort((a, b) => b.date.localeCompare(a.date))
}

export function getEventById(id: string): Event | undefined {
  return events.find(e => e.id === id)
}

export function getTimeline(): TimelineEntry[] {
  return [...timeline].sort((a, b) => a.year - b.year)
}

export function getGalleries(): Gallery[] {
  return galleries
}

export function getGalleryByEventId(eventId: string): Gallery | undefined {
  return galleries.find(g => g.event === eventId)
}

export function getActiveAnnouncements(): Announcement[] {
  return announcements.filter(a => a.active)
}
```

- [ ] **Step 4: Enable JSON imports in tsconfig.json**

Add `"resolveJsonModule": true` to `compilerOptions` in `tsconfig.json`.

- [ ] **Step 5: Run tests — confirm they all pass**

```bash
npm test
```

Expected: All 16 test cases pass.

- [ ] **Step 6: Confirm TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 7: Commit**

```bash
git add src/lib/data.ts src/lib/data.test.ts tsconfig.json
git commit -m "feat: add data helpers with full test coverage"
```

---

### Task 5: Layout Components

**Files:**
- Create: `src/components/layout/Navbar.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/SmoothScroll.tsx`
- Create: `src/components/layout/PageTransition.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create SmoothScroll.tsx — placeholder for Phase 3**

In Phase 1 this is a pass-through. Lenis gets wired in Phase 3.

```tsx
// src/components/layout/SmoothScroll.tsx
'use client'

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  // Lenis smooth scroll initialized in Phase 3
  return <>{children}</>
}
```

- [ ] **Step 2: Create PageTransition.tsx — placeholder for Phase 3**

```tsx
// src/components/layout/PageTransition.tsx
'use client'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  // Framer Motion curtain transition added in Phase 3
  return <>{children}</>
}
```

- [ ] **Step 3: Create Navbar.tsx**

```tsx
// src/components/layout/Navbar.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/languages', label: 'Languages' },
  { href: '/articles', label: 'Articles' },
  { href: '/members', label: 'Members' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/events', label: 'Events' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-muted">
      <nav
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/flc-logo-removebg.png"
            alt="Foreign Language Club logo"
            width={40}
            height={40}
            priority
          />
          <span className="font-heading font-semibold text-text-dark text-lg hidden sm:block">
            FLC
          </span>
        </Link>

        <ul className="flex items-center gap-1" role="list">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative px-3 py-2 text-sm font-body transition-colors hover:text-primary group ${
                    isActive ? 'text-primary' : 'text-text-dark'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                  {/* Teal underline — slides in from left on hover, stays for active */}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
```

- [ ] **Step 4: Create Footer.tsx**

```tsx
// src/components/layout/Footer.tsx
import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-text-dark text-text-light mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Image src="/flc-logo-removebg.png" alt="FLC logo" width={36} height={36} />
            <span className="font-heading text-xl font-semibold">Foreign Language Club</span>
          </div>
          <p className="text-sm text-text-light/70">Life Long Language Learning</p>
          <p className="text-xs text-text-light/50 mt-1">MIT Academy of Engineering, Alandi</p>
        </div>

        {/* Nav Links */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-text-light/50 mb-4">
            Explore
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              ['/', 'Home'],
              ['/languages', 'Languages'],
              ['/articles', 'Articles'],
              ['/members', 'Members'],
              ['/timeline', 'Timeline'],
              ['/events', 'Events'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-text-light/70 hover:text-text-light transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social + Store */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-text-light/50 mb-4">
            Connect
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" aria-label="FLC on Instagram" className="text-text-light/70 hover:text-text-light transition-colors flex items-center gap-2">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" aria-label="FLC on LinkedIn" className="text-text-light/70 hover:text-text-light transition-colors flex items-center gap-2">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" aria-label="FLC Online Store" className="text-text-light/70 hover:text-text-light transition-colors flex items-center gap-2">
                Online Store
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-text-light/10 text-center py-4 text-xs text-text-light/40">
        © {new Date().getFullYear()} Foreign Language Club, MITAOE. All rights reserved.
      </div>
    </footer>
  )
}
```

- [ ] **Step 5: Update layout.tsx to include Navbar, Footer, SmoothScroll, PageTransition**

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SmoothScroll from '@/components/layout/SmoothScroll'
import PageTransition from '@/components/layout/PageTransition'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Foreign Language Club — MITAOE',
  description: 'Life Long Language Learning — MIT Academy of Engineering, Alandi',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <SmoothScroll>
          <Navbar />
          <PageTransition>
            <main className="flex-1">{children}</main>
          </PageTransition>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
```

- [ ] **Step 6: Run dev server and verify layout renders**

```bash
npm run dev
```

Visit http://localhost:3000. Expected: Navbar visible with logo and links, footer visible at bottom, no console errors.

- [ ] **Step 7: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 8: Commit**

```bash
git add src/components/ src/app/layout.tsx
git commit -m "feat: add Navbar, Footer, and layout wrapper components"
```

---

**Phase 1 complete.** Run `npm run build` to confirm a clean build before starting Phase 2.

```bash
npm run build
```

Expected: Build succeeds with no errors. The site has a working layout with Navbar and Footer on all pages.
