# FLC Website — Phase 2: All Pages

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build all 9 routes and ~30 components fully styled with Tailwind. No GSAP/Framer Motion/Three.js yet — those come in Phase 3. The site must be fully navigable and deployable at the end of this phase.

**Architecture:** All pages are Server Components by default. Client components (`'use client'`) only where interactivity is required (search, filter, quiz, tabs, flip cards, lightbox). `generateStaticParams` used for `/languages/[slug]`, `/articles/[slug]`, `/events/[id]/gallery`. Import from `@/lib/data` only — never import JSON directly.

**Prerequisite:** Phase 1 complete. `npm run build` passes. All data helpers and types exist.

**Tech Stack:** Next.js 16 App Router, Tailwind CSS v4, next/image, react-markdown, yet-another-react-lightbox

---

### Task 6: Shared UI Components

**Files:**
- Create: `src/components/ui/Tag.tsx`
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/SectionHeading.tsx`
- Create: `src/components/ui/CountUp.tsx`

- [ ] **Step 1: Create Tag.tsx**

```tsx
// src/components/ui/Tag.tsx
interface TagProps {
  label: string
  className?: string
}

export default function Tag({ label, className = '' }: TagProps) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-body font-semibold uppercase tracking-wider rounded-full border border-primary text-primary ${className}`}
    >
      {label}
    </span>
  )
}
```

- [ ] **Step 2: Create Button.tsx**

```tsx
// src/components/ui/Button.tsx
import Link from 'next/link'

interface ButtonProps {
  href?: string
  onClick?: () => void
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  'aria-label'?: string
}

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const base =
    'relative inline-flex items-center justify-center px-6 py-3 text-sm font-body font-semibold rounded-md transition-colors duration-200 overflow-hidden focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2'
  const variants = {
    primary: 'bg-primary text-white hover:bg-accent',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  }
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
```

- [ ] **Step 3: Create SectionHeading.tsx — static in Phase 2, GSAP added in Phase 3**

```tsx
// src/components/ui/SectionHeading.tsx
interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeading({ title, subtitle, centered = false, className = '' }: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-dark">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 font-body text-text-dark/60 text-lg">{subtitle}</p>
      )}
      <div className={`mt-4 h-1 w-16 bg-primary rounded-full ${centered ? 'mx-auto' : ''}`} />
    </div>
  )
}
```

- [ ] **Step 4: Create CountUp.tsx — static in Phase 2, GSAP added in Phase 3**

```tsx
// src/components/ui/CountUp.tsx
'use client'

interface CountUpProps {
  target: number
  suffix?: string
  label: string
}

export default function CountUp({ target, suffix = '', label }: CountUpProps) {
  // GSAP animated in Phase 3 — shows static value for now
  return (
    <div className="text-center">
      <div className="font-heading text-5xl md:text-6xl font-bold text-primary">
        {target}{suffix}
      </div>
      <div className="mt-2 font-body text-sm uppercase tracking-widest text-text-dark/60">
        {label}
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add shared UI components (Tag, Button, SectionHeading, CountUp)"
```

---

### Task 7: Homepage

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/components/home/HeroSection.tsx`
- Create: `src/components/home/AnnouncementTicker.tsx`
- Create: `src/components/home/HighlightsGrid.tsx`
- Create: `src/components/home/LanguageSpotlight.tsx`
- Create: `src/components/home/UpcomingEvents.tsx`
- Create: `src/components/home/LatestArticles.tsx`
- Create: `src/components/home/StatsBar.tsx`

- [ ] **Step 1: Create HeroSection.tsx — Three.js canvas added in Phase 3**

```tsx
// src/components/home/HeroSection.tsx
import Button from '@/components/ui/Button'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-muted">
      {/* ScriptParticles (Three.js) mounted here in Phase 3 */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
          MIT Academy of Engineering, Alandi
        </p>
        <h1 className="font-heading text-6xl md:text-8xl font-bold text-text-dark leading-tight">
          Foreign<br />Language<br />Club
        </h1>
        <p className="mt-6 font-body text-xl text-text-dark/70">
          Life Long Language Learning
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Button href="/languages">Explore Languages</Button>
          <Button href="/members" variant="outline">Meet the Club</Button>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create AnnouncementTicker.tsx**

```tsx
// src/components/home/AnnouncementTicker.tsx
'use client'
import type { Announcement } from '@/lib/types'

export default function AnnouncementTicker({ announcements }: { announcements: Announcement[] }) {
  if (!announcements.length) return null

  const items = [...announcements, ...announcements] // duplicate for seamless loop

  return (
    <div className="bg-primary text-white overflow-hidden py-3 group">
      <div className="flex animate-[ticker_30s_linear_infinite] group-hover:[animation-play-state:paused] whitespace-nowrap">
        {items.map((ann, i) => (
          <span key={`${ann.id}-${i}`} className="flex items-center gap-2 px-8 text-sm font-body shrink-0">
            <span>{ann.text}</span>
            {ann.link && (
              <a
                href={ann.link}
                className="underline underline-offset-2 font-semibold hover:text-white/80 transition-colors"
              >
                {ann.linkLabel} →
              </a>
            )}
            <span className="mx-6 opacity-40">|</span>
          </span>
        ))}
      </div>
    </div>
  )
}
```

Add the ticker keyframe to `src/app/globals.css`:

```css
@keyframes ticker {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```

- [ ] **Step 3: Create HighlightsGrid.tsx**

```tsx
// src/components/home/HighlightsGrid.tsx
import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Event, Article, Member } from '@/lib/types'

interface Props {
  events: Event[]
  articles: Article[]
  featuredMember: Member
}

export default function HighlightsGrid({ events, articles, featuredMember }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Recent Events — span 1 col each */}
        {events.slice(0, 2).map(event => (
          <Link
            key={event.id}
            href="/events"
            className="group relative overflow-hidden rounded-2xl bg-muted border border-muted hover:border-primary transition-colors"
          >
            <div className="relative h-48">
              <Image src={event.coverImage} alt={event.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <Tag label={event.type} className="mb-3" />
              <h3 className="font-heading text-xl font-semibold text-text-dark">{event.title}</h3>
              <p className="mt-1 text-sm font-body text-text-dark/60">{event.date}</p>
            </div>
          </Link>
        ))}

        {/* Featured Member */}
        <div className="rounded-2xl bg-primary text-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/60 mb-2">Featured Member</p>
            <h3 className="font-heading text-2xl font-bold">{featuredMember.name}</h3>
            <p className="mt-1 text-sm text-white/70">{featuredMember.role}</p>
          </div>
          <div className="relative w-20 h-20 rounded-full overflow-hidden mt-4 border-2 border-white/30">
            <Image src={featuredMember.photo} alt={featuredMember.name} fill className="object-cover" />
          </div>
          <p className="mt-4 text-sm text-white/80 italic">"{featuredMember.funFact}"</p>
          <Link href="/members" className="mt-4 text-sm font-semibold underline underline-offset-2 hover:text-white/80 transition-colors">
            Meet all members →
          </Link>
        </div>

        {/* Recent Articles */}
        {articles.slice(0, 3).map(article => (
          <Link
            key={article.id}
            href={`/articles/${article.slug}`}
            className="group rounded-2xl bg-white border border-muted hover:border-primary transition-colors p-5"
          >
            <Tag label={article.language} className="mb-3" />
            <h3 className="font-heading text-lg font-semibold text-text-dark group-hover:text-primary transition-colors">
              {article.title}
            </h3>
            <p className="mt-2 text-sm font-body text-text-dark/60 line-clamp-2">{article.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Create LanguageSpotlight.tsx — static in Phase 2, GSAP carousel in Phase 3**

```tsx
// src/components/home/LanguageSpotlight.tsx
'use client'
import { useState } from 'react'
import Link from 'next/link'
import type { Language } from '@/lib/types'

export default function LanguageSpotlight({ languages }: { languages: Language[] }) {
  const [current, setCurrent] = useState(0)
  const lang = languages[current]

  return (
    <section className="bg-primary text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Language of the Month</p>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="flex-1">
            <div className="text-8xl mb-4">{lang.flag}</div>
            <h2 className="font-heading text-5xl md:text-7xl font-bold">{lang.nativeScript}</h2>
            <p className="mt-2 font-body text-xl text-white/70">{lang.name}</p>
            <p className="mt-4 font-body text-white/80 max-w-lg">{lang.facts[0]}</p>
            <Link
              href={`/languages/${lang.slug}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold border-b border-white/40 pb-1 hover:border-white transition-colors"
            >
              Explore {lang.name} →
            </Link>
          </div>

          {/* Language selector */}
          <div className="flex md:flex-col gap-3 flex-wrap">
            {languages.map((l, i) => (
              <button
                key={l.id}
                onClick={() => setCurrent(i)}
                aria-label={`Show ${l.name}`}
                className={`w-12 h-12 rounded-full text-2xl flex items-center justify-center transition-all ${
                  i === current ? 'bg-white scale-110' : 'bg-white/20 hover:bg-white/40'
                }`}
              >
                {l.flag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Create UpcomingEvents.tsx**

```tsx
// src/components/home/UpcomingEvents.tsx
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Event } from '@/lib/types'

export default function UpcomingEvents({ events }: { events: Event[] }) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-heading text-4xl font-bold text-text-dark">Upcoming Events</h2>
          <Link href="/events" className="text-sm font-body text-primary hover:text-accent transition-colors">
            View all →
          </Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
          {events.slice(0, 4).map(event => (
            <div
              key={event.id}
              className="min-w-72 flex-shrink-0 snap-start rounded-2xl border border-muted bg-muted p-6 hover:border-primary transition-colors"
            >
              <Tag label={event.type} className="mb-3" />
              <h3 className="font-heading text-xl font-semibold text-text-dark">{event.title}</h3>
              <div className="mt-3 space-y-1 text-sm font-body text-text-dark/60">
                <p>📅 {event.date}</p>
                <p>🕐 {event.time}</p>
                <p>📍 {event.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 6: Create LatestArticles.tsx**

```tsx
// src/components/home/LatestArticles.tsx
import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Article } from '@/lib/types'

export default function LatestArticles({ articles }: { articles: Article[] }) {
  return (
    <section className="bg-muted py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-heading text-4xl font-bold text-text-dark">Latest Articles</h2>
          <Link href="/articles" className="text-sm font-body text-primary hover:text-accent transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map(article => (
            <Link
              key={article.id}
              href={`/articles/${article.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-muted hover:border-primary transition-colors"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <Tag label={article.language} className="mb-3" />
                <h3 className="font-heading text-xl font-semibold text-text-dark group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm font-body text-text-dark/60 line-clamp-2">{article.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 7: Create StatsBar.tsx**

```tsx
// src/components/home/StatsBar.tsx
import CountUp from '@/components/ui/CountUp'

const stats = [
  { target: 5, suffix: '', label: 'Languages' },
  { target: 8, suffix: '+', label: 'Members' },
  { target: 5, suffix: '', label: 'Articles' },
  { target: 6, suffix: '+', label: 'Events Held' },
]

export default function StatsBar() {
  return (
    <section className="py-16 border-y border-muted">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(stat => (
          <CountUp key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 8: Assemble src/app/page.tsx**

```tsx
// src/app/page.tsx
import { getLanguages, getEvents, getArticles, getMembers, getActiveAnnouncements, getUpcomingEvents } from '@/lib/data'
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

- [ ] **Step 9: Run dev and verify homepage renders**

```bash
npm run dev
```

Visit http://localhost:3000. Expected: All 7 homepage sections visible, no errors.

- [ ] **Step 10: Commit**

```bash
git add src/app/page.tsx src/components/home/
git commit -m "feat: build homepage with all 7 sections"
```

---

### Task 8: Languages Overview Page

**Files:**
- Create: `src/app/languages/page.tsx`
- Create: `src/components/languages/LanguageCard.tsx`

- [ ] **Step 1: Create LanguageCard.tsx**

```tsx
// src/components/languages/LanguageCard.tsx
import Link from 'next/link'
import type { Language } from '@/lib/types'

export default function LanguageCard({ language }: { language: Language }) {
  return (
    <Link
      href={`/languages/${language.slug}`}
      className="group block rounded-2xl border border-muted bg-white p-6 hover:border-primary hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="text-5xl mb-4">{language.flag}</div>
      <h3 className="font-heading text-2xl font-bold text-text-dark group-hover:text-primary transition-colors">
        {language.name}
      </h3>
      <p className="font-heading text-lg text-text-dark/40 mt-1">{language.nativeScript}</p>
      <p className="mt-3 font-body text-sm text-text-dark/60">{language.tagline}</p>
      <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
        Explore {language.name} →
      </span>
    </Link>
  )
}
```

- [ ] **Step 2: Create languages/page.tsx**

```tsx
// src/app/languages/page.tsx
import type { Metadata } from 'next'
import { getLanguages } from '@/lib/data'
import LanguageCard from '@/components/languages/LanguageCard'
import SectionHeading from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

export default function LanguagesPage() {
  const languages = getLanguages()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading
        title="Our Languages"
        subtitle="Explore Spanish, French, Japanese, German, and Italian — with study materials, scholarships, and interactive quizzes."
        centered
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {languages.map(language => (
          <LanguageCard key={language.id} language={language} />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Verify page renders**

Visit http://localhost:3000/languages. Expected: 5 language cards in a responsive grid.

- [ ] **Step 4: Commit**

```bash
git add src/app/languages/page.tsx src/components/languages/LanguageCard.tsx
git commit -m "feat: add languages overview page"
```

---

### Task 9: Language Detail Page

**Files:**
- Create: `src/app/languages/[slug]/page.tsx`
- Create: `src/components/languages/FactsCarousel.tsx`
- Create: `src/components/languages/StudyMaterialCard.tsx`
- Create: `src/components/languages/ScholarshipCard.tsx`
- Create: `src/components/languages/QuizWidget.tsx`

- [ ] **Step 1: Create FactsCarousel.tsx**

```tsx
// src/components/languages/FactsCarousel.tsx
'use client'
import { useState } from 'react'

export default function FactsCarousel({ facts }: { facts: string[] }) {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent(i => (i - 1 + facts.length) % facts.length)
  const next = () => setCurrent(i => (i + 1) % facts.length)

  return (
    <div className="bg-muted rounded-2xl p-8 text-center">
      <p className="font-body text-sm uppercase tracking-widest text-primary mb-6">Fun Facts</p>
      <p className="font-heading text-2xl md:text-3xl text-text-dark min-h-[80px] flex items-center justify-center">
        {facts[current]}
      </p>
      <div className="flex items-center justify-center gap-4 mt-8">
        <button onClick={prev} aria-label="Previous fact" className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors">
          ←
        </button>
        <span className="font-body text-sm text-text-dark/50">{current + 1} / {facts.length}</span>
        <button onClick={next} aria-label="Next fact" className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors">
          →
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create StudyMaterialCard.tsx**

```tsx
// src/components/languages/StudyMaterialCard.tsx
import type { StudyMaterial } from '@/lib/types'
import Tag from '@/components/ui/Tag'

export default function StudyMaterialCard({ material }: { material: StudyMaterial }) {
  return (
    <div className="rounded-xl border border-muted bg-white p-5 hover:border-primary transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Tag label={material.type} className="mb-2" />
          <h4 className="font-heading text-lg font-semibold text-text-dark">{material.title}</h4>
          <p className="mt-1 font-body text-sm text-text-dark/60">{material.description}</p>
        </div>
      </div>
      <a
        href={material.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors"
        aria-label={`Open ${material.title} (opens in new tab)`}
      >
        Open resource →
      </a>
    </div>
  )
}
```

- [ ] **Step 3: Create ScholarshipCard.tsx**

```tsx
// src/components/languages/ScholarshipCard.tsx
import type { Scholarship } from '@/lib/types'

export default function ScholarshipCard({ scholarship }: { scholarship: Scholarship }) {
  return (
    <div className="rounded-xl border border-muted bg-white p-5 hover:border-primary transition-colors">
      <div className="flex items-start justify-between gap-4">
        <h4 className="font-heading text-lg font-semibold text-text-dark flex-1">{scholarship.title}</h4>
        <span className="shrink-0 px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20">
          {scholarship.deadline}
        </span>
      </div>
      <p className="mt-2 font-body text-sm text-text-dark/60">{scholarship.description}</p>
      <a
        href={scholarship.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors"
        aria-label={`Apply for ${scholarship.title} (opens in new tab)`}
      >
        Apply now →
      </a>
    </div>
  )
}
```

- [ ] **Step 4: Create QuizWidget.tsx**

```tsx
// src/components/languages/QuizWidget.tsx
'use client'
import { useState } from 'react'
import type { QuizQuestion } from '@/lib/types'

export default function QuizWidget({ questions }: { questions: QuizQuestion[] }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = questions[current]

  function handleAnswer(option: string) {
    if (selected) return
    setSelected(option)
    if (option === q.answer) setScore(s => s + 1)
  }

  function handleNext() {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  function handleRestart() {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="bg-muted rounded-2xl p-8 text-center">
        <p className="font-heading text-4xl font-bold text-primary">{score}/{questions.length}</p>
        <p className="mt-2 font-body text-text-dark/60">
          {score === questions.length ? '🎉 Perfect score!' : score >= questions.length / 2 ? '👍 Good effort!' : '📚 Keep studying!'}
        </p>
        <button onClick={handleRestart} className="mt-6 px-6 py-3 bg-primary text-white rounded-md font-body font-semibold hover:bg-accent transition-colors">
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="bg-muted rounded-2xl p-8">
      <p className="font-body text-sm text-text-dark/50 mb-2">Question {current + 1} of {questions.length}</p>
      <p className="font-heading text-xl font-semibold text-text-dark mb-6">{q.question}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map(option => {
          let cls = 'w-full text-left px-4 py-3 rounded-lg border font-body text-sm transition-colors '
          if (!selected) {
            cls += 'border-muted bg-white hover:border-primary hover:text-primary'
          } else if (option === q.answer) {
            cls += 'border-green-500 bg-green-50 text-green-700 font-semibold'
          } else if (option === selected) {
            cls += 'border-red-400 bg-red-50 text-red-600'
          } else {
            cls += 'border-muted bg-white text-text-dark/40'
          }
          return (
            <button key={option} onClick={() => handleAnswer(option)} className={cls} aria-label={option} disabled={!!selected}>
              {option}
            </button>
          )
        })}
      </div>
      {selected && (
        <button onClick={handleNext} className="mt-6 px-6 py-3 bg-primary text-white rounded-md font-body font-semibold hover:bg-accent transition-colors">
          {current + 1 < questions.length ? 'Next →' : 'See Results'}
        </button>
      )}
    </div>
  )
}
```

- [ ] **Step 5: Create languages/[slug]/page.tsx**

```tsx
// src/app/languages/[slug]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getLanguages, getLanguageBySlug } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import FactsCarousel from '@/components/languages/FactsCarousel'
import StudyMaterialCard from '@/components/languages/StudyMaterialCard'
import ScholarshipCard from '@/components/languages/ScholarshipCard'
import QuizWidget from '@/components/languages/QuizWidget'

export async function generateStaticParams() {
  return getLanguages().map(l => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const lang = getLanguageBySlug(slug)
  return { title: lang ? `${lang.name} — FLC MITAOE` : 'Language Not Found' }
}

export default async function LanguagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const language = getLanguageBySlug(slug)
  if (!language) notFound()

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary to-accent text-white py-24 px-6 text-center">
        <div className="text-8xl mb-4">{language.flag}</div>
        <p className="font-body text-sm uppercase tracking-[0.3em] text-white/60 mb-2">{language.name}</p>
        <h1 className="font-heading text-6xl md:text-8xl font-bold">{language.nativeScript}</h1>
        <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">{language.tagline}</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-20 space-y-20">
        {/* About */}
        <section>
          <SectionHeading title={`About ${language.name}`} />
          <p className="font-body text-lg text-text-dark/70 leading-relaxed">{language.about}</p>
        </section>

        {/* Facts */}
        <section>
          <SectionHeading title="Fun Facts" />
          <FactsCarousel facts={language.facts} />
        </section>

        {/* Study Materials */}
        <section>
          <SectionHeading title="Study Materials" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {language.studyMaterial.map((m, i) => (
              <StudyMaterialCard key={i} material={m} />
            ))}
          </div>
        </section>

        {/* Scholarships */}
        <section>
          <SectionHeading title="Scholarships & Opportunities" />
          <div className="space-y-4">
            {language.scholarships.map((s, i) => (
              <ScholarshipCard key={i} scholarship={s} />
            ))}
          </div>
        </section>

        {/* Quiz */}
        <section>
          <SectionHeading title="Test Your Knowledge" subtitle={`A quick ${language.name} quiz`} />
          <QuizWidget questions={language.quizzes} />
        </section>
      </div>
    </div>
  )
}
```

- [ ] **Step 6: Verify pages render**

Visit http://localhost:3000/languages/japanese — confirm hero, facts carousel, study materials, quiz all work. Test the quiz through to completion.

- [ ] **Step 7: Commit**

```bash
git add src/app/languages/ src/components/languages/
git commit -m "feat: add language detail page with quiz, facts, materials, scholarships"
```

---

### Task 10: Articles Page

> **Design note:** The spec lists `ArticleGrid.tsx` (masonry layout) and `SearchFilter.tsx` as separate components. This plan intentionally merges them: `SearchFilter.tsx` owns both the search/filter state and renders the article grid. This avoids an unnecessary extra component for a single-use layout. The articles grid uses CSS `columns` for masonry layout within `SearchFilter.tsx`.

**Files:**
- Create: `src/app/articles/page.tsx`
- Create: `src/components/articles/ArticleCard.tsx`
- Create: `src/components/articles/SearchFilter.tsx` (absorbs ArticleGrid masonry responsibility)

- [ ] **Step 1: Create ArticleCard.tsx**

```tsx
// src/components/articles/ArticleCard.tsx
import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Article, Member } from '@/lib/types'

interface Props {
  article: Article
  author?: Member
}

export default function ArticleCard({ article, author }: Props) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-muted hover:border-primary transition-colors"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <Tag label={article.language} className="mb-3" />
        <h3 className="font-heading text-xl font-semibold text-text-dark group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-2 font-body text-sm text-text-dark/60 line-clamp-2">{article.excerpt}</p>
        {author && (
          <div className="mt-4 flex items-center gap-2 text-xs font-body text-text-dark/50">
            <span>By {author.name}</span>
            <span>·</span>
            <span>{article.date}</span>
          </div>
        )}
      </div>
    </Link>
  )
}
```

- [ ] **Step 2: Create SearchFilter.tsx**

```tsx
// src/components/articles/SearchFilter.tsx
'use client'
import { useState, useMemo } from 'react'
import ArticleCard from './ArticleCard'
import type { Article, Member } from '@/lib/types'

interface Props {
  articles: Article[]
  members: Member[]
  languages: string[]
}

export default function SearchFilter({ articles, members, languages }: Props) {
  const [query, setQuery] = useState('')
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return articles.filter(a => {
      const matchesLanguage = !activeLanguage || a.language === activeLanguage
      const q = query.toLowerCase()
      const matchesSearch = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.tags.some(t => t.toLowerCase().includes(q))
      return matchesLanguage && matchesSearch
    })
  }, [articles, query, activeLanguage])

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <input
          type="search"
          placeholder="Search articles..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="Search articles"
          className="flex-1 px-4 py-3 rounded-lg border border-muted bg-white font-body text-sm focus:outline-none focus:border-primary transition-colors"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by language">
          <button
            onClick={() => setActiveLanguage(null)}
            className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${!activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
          >
            All
          </button>
          {languages.map(lang => (
            <button
              key={lang}
              onClick={() => setActiveLanguage(lang === activeLanguage ? null : lang)}
              aria-pressed={lang === activeLanguage}
              className={`px-4 py-2 rounded-full text-sm font-body border transition-colors capitalize ${lang === activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="text-center font-body text-text-dark/50 py-16">No articles found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(article => (
            <ArticleCard
              key={article.id}
              article={article}
              author={members.find(m => m.id === article.author)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 3: Create articles/page.tsx**

```tsx
// src/app/articles/page.tsx
import type { Metadata } from 'next'
import { getArticles, getMembers, getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import SearchFilter from '@/components/articles/SearchFilter'

export const metadata: Metadata = {
  title: 'Articles — FLC MITAOE',
  description: 'Read articles written by FLC members on language, culture, and linguistics.',
}

export default function ArticlesPage() {
  const articles = getArticles()
  const members = getMembers()
  const languages = getLanguages().map(l => l.slug)

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading title="Articles" subtitle="Language insights, tips, and cultural stories from our members." />
      <SearchFilter articles={articles} members={members} languages={languages} />
    </div>
  )
}
```

- [ ] **Step 4: Verify and commit**

```bash
npm run dev
# Visit http://localhost:3000/articles — test search and language filter
git add src/app/articles/page.tsx src/components/articles/ArticleCard.tsx src/components/articles/SearchFilter.tsx
git commit -m "feat: add articles page with search and language filter"
```

---

### Task 11: Article Detail Page

**Files:**
- Create: `src/app/articles/[slug]/page.tsx`
- Create: `src/components/articles/ReadingProgress.tsx`

- [ ] **Step 1: Create ReadingProgress.tsx — static bar, GSAP scroll in Phase 3**

```tsx
// src/components/articles/ReadingProgress.tsx
'use client'

export default function ReadingProgress() {
  // GSAP ScrollTrigger scrub added in Phase 3
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-muted">
      <div id="reading-progress-bar" className="h-full bg-primary w-0 transition-none" />
    </div>
  )
}
```

- [ ] **Step 2: Create articles/[slug]/page.tsx**

```tsx
// src/app/articles/[slug]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { getArticles, getArticleBySlug, getMemberById, getArticlesByLanguage } from '@/lib/data'
import Tag from '@/components/ui/Tag'
import ArticleCard from '@/components/articles/ArticleCard'
import ReadingProgress from '@/components/articles/ReadingProgress'

export async function generateStaticParams() {
  return getArticles().map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  return { title: article ? `${article.title} — FLC MITAOE` : 'Article Not Found' }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const author = getMemberById(article.author)
  const related = getArticlesByLanguage(article.language).filter(a => a.slug !== slug).slice(0, 3)

  return (
    <>
      <ReadingProgress />
      <article className="max-w-3xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-8">
          <Tag label={article.language} className="mb-4" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-text-dark">{article.title}</h1>
          {author && (
            <div className="mt-4 flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image src={author.photo} alt={author.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-body text-sm font-semibold text-text-dark">{author.name}</p>
                <p className="font-body text-xs text-text-dark/50">{article.date}</p>
              </div>
            </div>
          )}
        </div>

        {/* Cover Image */}
        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-10">
          <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none font-body prose-headings:font-heading prose-a:text-primary">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap gap-2">
          {article.tags.map(tag => <Tag key={tag} label={tag} />)}
        </div>

        {/* Author Card */}
        {author && (
          <div className="mt-12 p-6 rounded-2xl bg-muted border border-muted">
            <p className="font-body text-xs uppercase tracking-widest text-text-dark/50 mb-3">About the Author</p>
            <div className="flex items-start gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                <Image src={author.photo} alt={author.name} fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-text-dark">{author.name}</h3>
                <p className="font-body text-sm text-text-dark/60">{author.role}</p>
                <p className="mt-2 font-body text-sm text-text-dark/70">{author.bio}</p>
              </div>
            </div>
          </div>
        )}
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-muted py-16">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-heading text-3xl font-bold text-text-dark mb-8">More in {article.language}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map(a => <ArticleCard key={a.id} article={a} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
```

- [ ] **Step 3: Install @tailwindcss/typography for prose styles**

```bash
npm install -D @tailwindcss/typography
```

Add to `globals.css`:

```css
@plugin "@tailwindcss/typography";
```

- [ ] **Step 4: Verify and commit**

```bash
npm run dev
# Visit http://localhost:3000/articles/why-spanish-is-the-perfect-first-language
git add src/app/articles/ src/components/articles/ReadingProgress.tsx
git commit -m "feat: add article detail page with author card and related articles"
```

---

### Task 12: Members Page

**Files:**
- Create: `src/app/members/page.tsx`
- Create: `src/components/members/MemberCard.tsx`
- Create: `src/components/members/MembersFilter.tsx`

- [ ] **Step 1: Create MemberCard.tsx — CSS 3D flip**

```tsx
// src/components/members/MemberCard.tsx
'use client'
import Image from 'next/image'
import Tag from '@/components/ui/Tag'
import type { Member } from '@/lib/types'

export default function MemberCard({ member }: { member: Member }) {
  return (
    <div className="group h-72 [perspective:1000px]">
      <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden border border-muted">
          <div className="relative w-full h-2/3">
            <Image src={member.photo} alt={member.name} fill className="object-cover" />
          </div>
          <div className="p-4 bg-white">
            <h3 className="font-heading text-lg font-semibold text-text-dark">{member.name}</h3>
            <p className="font-body text-sm text-text-dark/60">{member.role}</p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden border border-primary"
          style={{ backgroundImage: `url(${member.gifPhoto})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-primary/80 p-5 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-lg font-bold text-white">{member.name}</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {member.languages.map(l => (
                  <Tag key={l} label={l} className="border-white/40 text-white text-[10px]" />
                ))}
              </div>
            </div>
            <p className="font-body text-sm text-white/80 italic">"{member.funFact}"</p>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create MembersFilter.tsx**

```tsx
// src/components/members/MembersFilter.tsx
'use client'
import { useState, useMemo } from 'react'
import MemberCard from './MemberCard'
import type { Member, Language } from '@/lib/types'

interface Props {
  members: Member[]
  languages: Language[]
}

export default function MembersFilter({ members, languages }: Props) {
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null)

  const filtered = useMemo(() => {
    if (!activeLanguage) return members
    return members.filter(m => m.languages.includes(activeLanguage))
  }, [members, activeLanguage])

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter by language">
        <button
          onClick={() => setActiveLanguage(null)}
          className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${!activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
        >
          All
        </button>
        {languages.map(lang => (
          <button
            key={lang.id}
            onClick={() => setActiveLanguage(lang.slug === activeLanguage ? null : lang.slug)}
            aria-pressed={lang.slug === activeLanguage}
            className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${lang.slug === activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
          >
            {lang.flag} {lang.name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map(m => <MemberCard key={m.id} member={m} />)}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create members/page.tsx**

```tsx
// src/app/members/page.tsx
import type { Metadata } from 'next'
import { getMembers, getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import MembersFilter from '@/components/members/MembersFilter'

export const metadata: Metadata = { title: 'Members — FLC MITAOE' }

export default function MembersPage() {
  const members = getMembers()
  const languages = getLanguages()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading title="Meet the Club" subtitle="Hover over a card to flip it." />
      <MembersFilter members={members} languages={languages} />
    </div>
  )
}
```

- [ ] **Step 4: Verify flip cards and filter work**

```bash
# Visit http://localhost:3000/members — hover cards to test flip
git add src/app/members/ src/components/members/
git commit -m "feat: add members page with 3D flip cards and language filter"
```

---

### Task 13: Timeline Page

**Files:**
- Create: `src/app/timeline/page.tsx`
- Create: `src/components/timeline/TimelineEntry.tsx`

- [ ] **Step 1: Create TimelineEntry.tsx — GSAP animation added in Phase 3**

```tsx
// src/components/timeline/TimelineEntry.tsx
'use client'
import Image from 'next/image'
import type { TimelineEntry as TEntry } from '@/lib/types'

interface Props {
  entry: TEntry
  index: number
}

export default function TimelineEntry({ entry, index }: Props) {
  const isLeft = index % 2 === 0

  return (
    <div className={`relative flex items-start gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
      {/* Content */}
      <div className={`flex-1 pb-12 ${isLeft ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block px-3 py-1 rounded-full bg-primary text-white text-xs font-body font-semibold mb-3`}>
          {entry.month} {entry.year}
        </div>
        <h3 className="font-heading text-2xl font-bold text-text-dark">{entry.title}</h3>
        <p className="mt-2 font-body text-text-dark/60">{entry.description}</p>
        {entry.image && (
          <div className={`relative h-40 mt-4 rounded-xl overflow-hidden`}>
            <Image src={entry.image} alt={entry.title} fill className="object-cover" />
          </div>
        )}
      </div>

      {/* Center dot */}
      <div className="relative flex flex-col items-center shrink-0">
        <div className="w-4 h-4 rounded-full bg-primary border-4 border-white shadow-md z-10" />
      </div>

      {/* Spacer for opposite side */}
      <div className="flex-1" />
    </div>
  )
}
```

- [ ] **Step 2: Create timeline/page.tsx**

```tsx
// src/app/timeline/page.tsx
import type { Metadata } from 'next'
import { getTimeline } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import TimelineEntry from '@/components/timeline/TimelineEntry'

export const metadata: Metadata = { title: 'Timeline — FLC MITAOE' }

export default function TimelinePage() {
  const entries = getTimeline()

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeading title="Our Story" subtitle="From a small group of 12 to a thriving multilingual community." centered />
      <div className="relative mt-16">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-muted -translate-x-1/2" />
        {entries.map((entry, i) => (
          <TimelineEntry key={entry.id} entry={entry} index={i} />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/timeline/ src/components/timeline/
git commit -m "feat: add timeline page with alternating entries"
```

---

### Task 14: Events Page

**Files:**
- Create: `src/app/events/page.tsx`
- Create: `src/components/events/EventCard.tsx`
- Create: `src/components/events/EventsTabs.tsx`

- [ ] **Step 1: Create EventCard.tsx**

```tsx
// src/components/events/EventCard.tsx
import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Event, Gallery } from '@/lib/types'

interface Props {
  event: Event
  gallery?: Gallery
  upcoming?: boolean
}

export default function EventCard({ event, gallery, upcoming }: Props) {
  return (
    <div className="rounded-2xl border border-muted bg-white overflow-hidden hover:border-primary transition-colors">
      <div className="relative h-48">
        <Image src={event.coverImage} alt={event.title} fill className="object-cover" />
        <div className="absolute top-3 left-3">
          <Tag label={event.type} className="bg-white/90 backdrop-blur-sm" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-xl font-semibold text-text-dark">{event.title}</h3>
        <div className="mt-2 space-y-1 text-sm font-body text-text-dark/60">
          <p>📅 {event.date}{event.time ? ` · ${event.time}` : ''}</p>
          <p>📍 {event.location}</p>
        </div>
        <p className="mt-3 font-body text-sm text-text-dark/70 line-clamp-2">{event.description}</p>
        {!upcoming && gallery && (
          <Link
            href={`/events/${event.id}/gallery`}
            className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            View Gallery →
          </Link>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create EventsTabs.tsx**

```tsx
// src/components/events/EventsTabs.tsx
'use client'
import { useState } from 'react'
import EventCard from './EventCard'
import type { Event, Gallery } from '@/lib/types'

interface Props {
  upcoming: Event[]
  past: Event[]
  galleries: Gallery[]
}

export default function EventsTabs({ upcoming, past, galleries }: Props) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')

  const events = tab === 'upcoming' ? upcoming : past

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-10 border-b border-muted">
        {(['upcoming', 'past'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            aria-selected={tab === t}
            className={`px-6 py-3 font-body text-sm font-semibold capitalize border-b-2 -mb-px transition-colors ${
              tab === t ? 'border-primary text-primary' : 'border-transparent text-text-dark/50 hover:text-text-dark'
            }`}
          >
            {t} Events
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.length === 0 ? (
          <p className="col-span-3 text-center font-body text-text-dark/50 py-16">No {tab} events.</p>
        ) : (
          events.map(event => (
            <EventCard
              key={event.id}
              event={event}
              gallery={galleries.find(g => g.event === event.id)}
              upcoming={tab === 'upcoming'}
            />
          ))
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create events/page.tsx**

```tsx
// src/app/events/page.tsx
import type { Metadata } from 'next'
import { getUpcomingEvents, getPastEvents, getGalleries } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import EventsTabs from '@/components/events/EventsTabs'

export const metadata: Metadata = { title: 'Events — FLC MITAOE' }

export default function EventsPage() {
  const upcoming = getUpcomingEvents()
  const past = getPastEvents()
  const galleries = getGalleries()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading title="Events" subtitle="Past gatherings and upcoming happenings." />
      <EventsTabs upcoming={upcoming} past={past} galleries={galleries} />
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/events/page.tsx src/components/events/EventCard.tsx src/components/events/EventsTabs.tsx
git commit -m "feat: add events page with upcoming/past tabs"
```

---

### Task 15: Gallery Page

**Files:**
- Create: `src/app/events/[id]/gallery/page.tsx`
- Create: `src/components/events/GalleryGrid.tsx`
- Create: `src/components/events/Lightbox.tsx`

- [ ] **Step 1: Create Lightbox.tsx**

```tsx
// src/components/events/Lightbox.tsx
'use client'
import YARLightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'

interface Props {
  slides: { src: string; alt?: string }[]
  open: boolean
  index: number
  onClose: () => void
}

export default function Lightbox({ slides, open, index, onClose }: Props) {
  return (
    <YARLightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
    />
  )
}
```

- [ ] **Step 2: Create GalleryGrid.tsx**

```tsx
// src/components/events/GalleryGrid.tsx
'use client'
import { useState } from 'react'
import Image from 'next/image'
import Lightbox from './Lightbox'
import type { GalleryImage } from '@/lib/types'

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const slides = images.map(img => ({ src: img.src, alt: img.caption }))

  return (
    <>
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => { setLightboxIndex(i); setLightboxOpen(true) }}
            className="block mb-4 w-full rounded-xl overflow-hidden group focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={`Open photo: ${img.caption}`}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={img.src}
                alt={img.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="mt-1 text-xs font-body text-text-dark/50 text-left px-1">{img.caption}</p>
          </button>
        ))}
      </div>
      <Lightbox
        slides={slides}
        open={lightboxOpen}
        index={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  )
}
```

- [ ] **Step 3: Create events/[id]/gallery/page.tsx**

```tsx
// src/app/events/[id]/gallery/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getEventById, getGalleries, getGalleryByEventId } from '@/lib/data'
import GalleryGrid from '@/components/events/GalleryGrid'
import SectionHeading from '@/components/ui/SectionHeading'

export async function generateStaticParams() {
  return getGalleries().map(g => ({ id: g.event }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const gallery = getGalleryByEventId(id)
  return { title: gallery ? `${gallery.title} — FLC MITAOE` : 'Gallery Not Found' }
}

export default async function GalleryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const gallery = getGalleryByEventId(id)
  if (!gallery) notFound()

  const event = getEventById(id)

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <Link href="/events" className="text-sm font-body text-primary hover:text-accent mb-8 inline-block">
        ← Back to Events
      </Link>
      <SectionHeading title={gallery.title} subtitle={gallery.date} />
      <GalleryGrid images={gallery.images} />
    </div>
  )
}
```

- [ ] **Step 4: Verify gallery and lightbox**

```bash
npm run dev
# Visit http://localhost:3000/events — click "View Gallery" on Italian Film Night — test lightbox
git add src/app/events/ src/components/events/GalleryGrid.tsx src/components/events/Lightbox.tsx
git commit -m "feat: add event gallery page with masonry grid and lightbox"
```

---

### Phase 2 Complete — Final Build Check

- [ ] **Run full build**

```bash
npm run build
```

Expected: Build succeeds. All 9 routes are statically generated. No TypeScript errors.

- [ ] **Run tests**

```bash
npm test
```

Expected: All tests pass.

- [ ] **Commit if any stray changes**

```bash
git add -A
git status
# commit only if there are uncommitted changes
```
