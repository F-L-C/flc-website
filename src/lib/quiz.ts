// src/lib/quiz.ts

export interface QuizOption {
  label: string
  language: string
}

export interface MatchQuestion {
  id: string
  text: string
  options: QuizOption[]
}

export const QUIZ_QUESTIONS: MatchQuestion[] = [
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
