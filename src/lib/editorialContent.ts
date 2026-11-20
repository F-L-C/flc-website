// Editorial content — mock data for /editorial.
// Every item has slug, author, date (ISO), image, category, type.

export type EditorialType = 'article' | 'newsletter' | 'recommendation'
export type RecKind = 'book' | 'movie'

export interface QuizQuestion {
  question: string
  options: string[]
  answer: string
}

export interface EditorialItem {
  slug: string
  type: EditorialType
  title: string
  excerpt: string
  body: string          // Shown on the detail page.
  author: string
  date: string          // ISO yyyy-mm-dd (used for sort + filter + display).
  image: string
  category: string
  // Flagged items appear in the Corner of the Week hero.
  cornerOfTheWeek?: boolean
  // Newsletters only.
  issueNumber?: number
  country?: string      // "Italy", "Japan"… drives the detail page hero
  countryCode?: string  // ISO-2 (e.g. "IT", "JP") for the flag SVG
  fullImage?: string    // tall vertical infographic (right-side reader)
  quiz?: QuizQuestion[]
  // Recommendations only.
  recKind?: RecKind
}

export const EDITORIAL_ITEMS: EditorialItem[] = [
  // ─── Articles ───────────────────────────────────────────────────────────
  {
    slug: 'the-vanishing-verbs-of-kyoto',
    type: 'article',
    title: 'The Vanishing Verbs of Kyoto',
    excerpt: 'An elderly dialect in central Japan is quietly losing verbs older than the English language itself.',
    body: 'In the hills around Kyoto, a handful of fluent speakers still use verb forms recorded in the eleventh century. This piece traces what disappears when a dialect retreats to the family dinner table — and what is kept.',
    author: 'Aditi Rao',
    date: '2026-10-18',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=80',
    category: 'Culture',
    cornerOfTheWeek: true,
  },
  {
    slug: 'why-spanish-won-the-internet',
    type: 'article',
    title: 'Why Spanish Won the Internet',
    excerpt: 'In 2026, more Spanish-language content was posted than English for the first time. The story is older than TikTok.',
    body: 'A long look at the twenty-year arc that put Spanish ahead of English in daily content creation on major platforms.',
    author: 'Rhea Menon',
    date: '2026-10-11',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=80',
    category: 'Language',
  },
  {
    slug: 'rilkes-letters-translated-twice',
    type: 'article',
    title: 'Rilke’s Letters, Translated Twice',
    excerpt: 'Two translators, forty years apart, reach for the same German sentence — and come away with two different books.',
    body: 'What happens when a translator revisits a canonical text that another translator has already made famous? A conversation about Rilke, obligation, and the dignity of a second attempt.',
    author: 'Sameer Khanna',
    date: '2026-10-04',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
    category: 'Literature',
    cornerOfTheWeek: true,
  },
  {
    slug: 'the-last-fluent-speaker-of-dolpo',
    type: 'article',
    title: 'The Last Fluent Speaker of Dolpo',
    excerpt: 'A linguist travels into the Himalayas to record a language with one remaining native speaker.',
    body: 'Reporting from the high-altitude valley of Dolpo, where a seventy-year-old shepherd carries a grammar nobody else alive can produce.',
    author: 'Maya Iyer',
    date: '2026-09-27',
    image: 'https://images.unsplash.com/photo-1486591038127-fb0f8d7fbe59?auto=format&fit=crop&w=1200&q=80',
    category: 'Reporting',
    cornerOfTheWeek: true,
  },
  {
    slug: 'reading-dante-without-a-dictionary',
    type: 'article',
    title: 'Reading Dante Without a Dictionary',
    excerpt: 'An argument for staying confused — and what you keep when you stop reaching for the gloss.',
    body: 'A personal essay on the pleasure of reading seven-hundred-year-old Italian in the dark.',
    author: 'Dev Kapoor',
    date: '2026-09-20',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1200&q=80',
    category: 'Essay',
  },
  {
    slug: 'what-dubbing-did-to-studio-ghibli',
    type: 'article',
    title: 'What Dubbing Did to Studio Ghibli',
    excerpt: 'The English voice-overs that made Totoro famous also quietly rewrote him.',
    body: 'A close read of three decades of Ghibli dubs and the small decisions that turned Japanese cinema into American family films.',
    author: 'Anya Fernandes',
    date: '2026-09-13',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    category: 'Film',
  },

  // ─── Newsletters ────────────────────────────────────────────────────────
  {
    slug: 'issue-07-italian-edition',
    type: 'newsletter',
    title: 'Italian Edition',
    excerpt: 'Historic universities, culinary wonders, student life in Milan — a dispatch from the peninsula.',
    body: 'Issue #2.2.1 of our newsletter — a visual guide to Italy, from the University of Bologna (est. 1088) to the Amalfi Coast.',
    author: 'Ananya Varma',
    date: '2026-10-21',
    image: '/newsletters/italian-edition.jpg',
    fullImage: '/newsletters/italian-edition.jpg',
    category: 'Newsletter',
    issueNumber: 7,
    country: 'Italy',
    countryCode: 'IT',
    cornerOfTheWeek: true,
    quiz: [
      {
        question: 'What makes the University of Bologna remarkable?',
        options: [
          'Founded in 1088 — the world’s oldest in continuous operation',
          'Largest campus in Europe',
          'Where Dante taught literature',
          'First to teach engineering',
        ],
        answer: 'Founded in 1088 — the world’s oldest in continuous operation',
      },
      {
        question: 'How many FIFA World Cups has Italy won?',
        options: ['Two', 'Three', 'Four', 'Five'],
        answer: 'Four',
      },
      {
        question: 'What was Italy’s share of world wine production in 2021?',
        options: ['Second largest', 'Third largest', 'Largest', 'Fourth largest'],
        answer: 'Largest',
      },
      {
        question: 'Which Italian festival is the world’s oldest film festival?',
        options: ['Carnival of Venice', 'Venice Film Festival', 'Palio di Siena', 'Milan Fashion Week'],
        answer: 'Venice Film Festival',
      },
      {
        question: 'What monthly rent should a student in Italy expect?',
        options: ['€100 – 200', '€300 – 600', '€700 – 1000', '€1000+'],
        answer: '€300 – 600',
      },
    ],
  },
  {
    slug: 'issue-06-the-hangul-experiment',
    type: 'newsletter',
    title: 'The Hangul Experiment',
    excerpt: 'A king, a committee, and the only major writing system ever designed by a single person.',
    body: 'Hangul was engineered in 1443 by Sejong the Great. Six centuries later, it is still the only alphabet with a known inventor.',
    author: 'Kabir Shah',
    date: '2026-10-14',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=85',
    category: 'Newsletter',
    issueNumber: 6,
  },
  {
    slug: 'issue-05-monolingual-no-more',
    type: 'newsletter',
    title: 'Monolingual No More',
    excerpt: 'What a generation of app-based learners is doing to the global language map.',
    body: 'The slow, strange effect of fifteen years of Duolingo on who speaks what, where.',
    author: 'Lara Pinto',
    date: '2026-10-07',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=85',
    category: 'Newsletter',
    issueNumber: 5,
  },
  {
    slug: 'issue-04-songs-without-translation',
    type: 'newsletter',
    title: 'Songs Without Translation',
    excerpt: 'Why some lyrics refuse to cross languages — and what happens when they do anyway.',
    body: 'An argument for leaving some songs alone, and a short list of the ones nobody has translated well.',
    author: 'Meher Kapoor',
    date: '2026-09-30',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=85',
    category: 'Newsletter',
    issueNumber: 4,
  },

  // ─── Recommendations (books + movies) ───────────────────────────────────
  {
    slug: 'rec-the-dictionary-of-lost-words',
    type: 'recommendation',
    recKind: 'book',
    title: 'The Dictionary of Lost Words',
    excerpt: 'Pip Williams, 2020. A novel about the women left out of the first Oxford English Dictionary.',
    body: 'Williams excavates a quiet lineage of lexicographers’ assistants and the words they rescued from omission.',
    author: 'Ira Shah',
    date: '2026-10-19',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=85',
    category: 'Book',
  },
  {
    slug: 'rec-drive-my-car',
    type: 'recommendation',
    recKind: 'movie',
    title: 'Drive My Car',
    excerpt: 'Ryūsuke Hamaguchi, 2021. Three hours of grief, translation, and Chekhov in a red Saab.',
    body: 'A multilingual production of Uncle Vanya becomes the slow spine of this film. Essential for anyone who thinks about what gets carried across languages.',
    author: 'Tanvi Rao',
    date: '2026-10-12',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85',
    category: 'Film',
  },
  {
    slug: 'rec-babel',
    type: 'recommendation',
    recKind: 'book',
    title: 'Babel',
    excerpt: 'R.F. Kuang, 2022. A fantasy of nineteenth-century Oxford, built on silverwork and translation.',
    body: 'Kuang imagines a world where translation is literal magic, and the British Empire is a logistics problem solved with pairs of near-synonyms.',
    author: 'Sanjay Pillai',
    date: '2026-10-05',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=85',
    category: 'Book',
  },
  {
    slug: 'rec-amelie',
    type: 'recommendation',
    recKind: 'movie',
    title: 'Amélie',
    excerpt: 'Jean-Pierre Jeunet, 2001. The most-watched French film of the century, for a reason.',
    body: 'Still the best argument for learning French through a single film. Watch it with the subtitles off and see how far you get.',
    author: 'Nitya Khanna',
    date: '2026-09-28',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=85',
    category: 'Film',
  },
  {
    slug: 'rec-the-possessed',
    type: 'recommendation',
    recKind: 'book',
    title: 'The Possessed',
    excerpt: 'Elif Batuman, 2010. Essays on Russian literature by a graduate student who cannot quite leave it alone.',
    body: 'Funny, intimate, and the best contemporary writing on what it means to spend a decade inside somebody else’s language.',
    author: 'Zoya Kapur',
    date: '2026-09-21',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=85',
    category: 'Book',
  },
  {
    slug: 'rec-la-haine',
    type: 'recommendation',
    recKind: 'movie',
    title: 'La Haine',
    excerpt: 'Mathieu Kassovitz, 1995. Twenty-four hours of banlieue French you will not find in a textbook.',
    body: 'A primer on the French that French classes don’t teach. Watch twice: once for the slang, once for the film.',
    author: 'Rohit Mehta',
    date: '2026-09-14',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=85',
    category: 'Film',
  },
]

export function getEditorialItem(slug: string): EditorialItem | undefined {
  return EDITORIAL_ITEMS.find(i => i.slug === slug)
}

// ─── Phase 4 — backend-backed fetchers ────────────────────────────────────
//
// Server-only. Pages that want live data await these; EDITORIAL_ITEMS above
// stays as a fallback for local dev when no backend is reachable.

import {
  fetchArticles,
  fetchArticleBySlug,
  fetchNewsletters,
  fetchNewsletterBySlug,
  imageOrPlaceholder,
  type PublicArticle,
  type PublicNewsletter,
} from '@/lib/publicApi'

function excerpt(text: string | null | undefined, max = 180): string {
  if (!text) return ''
  const flat = text.replace(/\s+/g, ' ').trim()
  return flat.length > max ? flat.slice(0, max - 1) + '…' : flat
}

function articleToItem(a: PublicArticle): EditorialItem {
  const isRec = !!a.isRecommendation
  return {
    slug: a.slug,
    type: isRec ? 'recommendation' : 'article',
    title: a.title,
    excerpt: a.description ?? excerpt(a.body),
    body: a.body ?? '',
    author: a.authors?.[0]?.name ?? '',
    date: (a.publishedAt ?? '').slice(0, 10),
    image: imageOrPlaceholder(a.coverAsset?.storageKey),
    category: a.category ?? a.tags?.[0]?.name ?? 'Essay',
    recKind: isRec && (a.recKind === 'book' || a.recKind === 'movie') ? a.recKind : undefined,
  }
}

function newsletterToItem(n: PublicNewsletter): EditorialItem {
  return {
    slug: n.slug,
    type: 'newsletter',
    title: n.title,
    excerpt: excerpt(n.body),
    body: n.body ?? '',
    author: '',
    date: (n.publishedAt ?? '').slice(0, 10),
    image: imageOrPlaceholder(n.coverAsset?.storageKey),
    category: 'Newsletter',
    issueNumber: n.issueNumber,
    country: n.country ?? undefined,
    countryCode: n.countryCode ?? undefined,
    quiz: n.quiz?.questions?.map(q => ({
      question: q.prompt,
      options: q.options,
      answer: q.options[q.correctIndex] ?? '',
    })),
  }
}

/**
 * Fetch all editorial items (articles + newsletters + recommendations) from
 * the backend. Falls back to the hardcoded EDITORIAL_ITEMS when the backend
 * is unreachable or NEXT_PUBLIC_API_URL is unset.
 *
 * `cornerOfTheWeek` powers the EditorsDesk hero section. Backend articles
 * don't carry that flag yet (would need a column + admin UI toggle), so we
 * auto-promote the top-2 newest non-recommendation articles when nothing is
 * flagged. Admins who want finer control can set `article.priority > 0`.
 */
export async function fetchEditorialItems(): Promise<EditorialItem[]> {
  const [articles, newsletters] = await Promise.all([
    fetchArticles(100),
    fetchNewsletters(100),
  ])
  if (articles.length === 0 && newsletters.length === 0) return EDITORIAL_ITEMS

  const mappedArticles = articles.map(a => ({
    ...articleToItem(a),
    cornerOfTheWeek: (a.priority ?? 0) > 0 || undefined,
  }))
  const mappedNewsletters = newsletters.map(newsletterToItem)
  const items = [...mappedArticles, ...mappedNewsletters]

  // If no admin has explicitly flagged anything, auto-promote the top-2
  // newest regular articles so the EditorsDesk hero isn't empty.
  if (!items.some(i => i.cornerOfTheWeek)) {
    const corner = mappedArticles
      .filter(i => i.type === 'article')
      .slice(0, 2)
      .map(i => i.slug)
    for (const i of items) {
      if (corner.includes(i.slug)) i.cornerOfTheWeek = true
    }
  }

  // Newest first by ISO date string (empty dates sort last).
  return items.sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0))
}

/**
 * Fetch one editorial item by slug. Tries article first, then newsletter.
 * Returns the hardcoded fallback if nothing matches on the backend.
 */
export async function fetchEditorialItem(slug: string): Promise<EditorialItem | undefined> {
  const article = await fetchArticleBySlug(slug)
  if (article) return articleToItem(article)
  const newsletter = await fetchNewsletterBySlug(slug)
  if (newsletter) return newsletterToItem(newsletter)
  return getEditorialItem(slug)
}
