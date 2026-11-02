// Per-language resource library.
// The club uploads new picks weekly — this file is the source of truth.
// Mark anything added in the last 14 days with `newThisWeek: true` and it
// shows up in the "Weekly Picks" tab on the language page.

export type ResourceKind = 'Book' | 'App' | 'Website' | 'Podcast' | 'YouTube' | 'Film' | 'Paper'

export interface LangResource {
  title: string
  kind: ResourceKind
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'All'
  blurb: string
  link: string
  newThisWeek?: boolean
  curator?: string           // "picked by ..."
  added?: string             // ISO date
}

type Pack = { picks: LangResource[] }

export const LANG_RESOURCES: Record<string, Pack> = {
  japanese: {
    picks: [
      { title: 'Genki I (3rd ed.) + Workbook',        kind: 'Book',    level: 'A1', blurb: 'The gold-standard beginner textbook used in uni programmes worldwide.', link: '#',                                                        curator: 'Meher Kapoor' },
      { title: 'Tofugu — Learn Hiragana Guide',       kind: 'Website', level: 'A1', blurb: 'A famously good single-page guide — all 46 characters in a day.',      link: 'https://www.tofugu.com/japanese/learn-hiragana',          curator: 'Aditi Rao' },
      { title: 'WaniKani',                            kind: 'App',     level: 'A2', blurb: 'SRS-based kanji + vocabulary. 60 levels, 2000 kanji.',                 link: 'https://wanikani.com' },
      { title: 'Nihongo con Teppei',                  kind: 'Podcast', level: 'A2', blurb: 'Short daily episodes in simple Japanese for beginners.',               link: '#',                                                        newThisWeek: true, curator: 'Dev Shah', added: '2026-10-26' },
      { title: 'Anki — Japanese Core 10k',            kind: 'App',     level: 'B1', blurb: 'The classic spaced-repetition deck. Covers the first 10k common words.', link: 'https://apps.ankiweb.net' },
      { title: 'Natively — graded readers',           kind: 'Website', level: 'B1', blurb: 'Browse Japanese books rated by difficulty, with reviews from learners.', link: '#',                                                       curator: 'Sameer Khanna' },
      { title: 'Nihongo no Mori (YouTube)',           kind: 'YouTube', level: 'B2', blurb: 'JLPT N3 → N1 grammar lectures from teachers in Japan.',                link: 'https://youtube.com' },
      { title: 'The Tale of Genji — Royall Tyler',    kind: 'Book',    level: 'C1', blurb: 'The most readable modern English translation of the 11th-century classic.', link: '#' },
      { title: 'Shōgun (2024)',                       kind: 'Film',    level: 'All', blurb: 'The 2024 series with Hiroyuki Sanada — mostly in subtitled Japanese.', link: '#',                                                       newThisWeek: true, added: '2026-10-28' },
      { title: 'JLPT N5 Mock Papers Archive',         kind: 'Paper',   level: 'A1', blurb: 'Past JLPT N5 question papers (2010 — 2024) with answer keys.',          link: '#',                                                        newThisWeek: true, curator: 'Vikram Pillai', added: '2026-10-24' },
    ],
  },

  german: {
    picks: [
      { title: 'Deutsche Welle — Nicos Weg',          kind: 'Website', level: 'A1', blurb: 'Free narrative course from A1 to B1, with video + exercises.',          link: 'https://learngerman.dw.com/en/overview', curator: 'Rhea Menon' },
      { title: 'Hammer\'s German Grammar',            kind: 'Book',    level: 'B1', blurb: 'The definitive reference grammar for serious learners.',               link: '#' },
      { title: 'Easy German (YouTube)',               kind: 'YouTube', level: 'A2', blurb: 'Street interviews in slow, clearly-subtitled German.',                 link: 'https://youtube.com/easygerman', newThisWeek: true, added: '2026-10-27' },
      { title: 'Coffee Break German',                 kind: 'Podcast', level: 'A1', blurb: 'Weekly short lessons in English about German fundamentals.',           link: '#' },
      { title: 'Linguster — Deutsch lernen',          kind: 'App',     level: 'A2', blurb: 'Phrase-drilling flashcards with native-speaker audio.',                link: '#' },
      { title: 'Berliner Zeitung — Leicht Deutsch',   kind: 'Website', level: 'B1', blurb: 'News articles rewritten in simplified German for learners.',            link: '#',                               newThisWeek: true, curator: 'Kabir Shah', added: '2026-10-23' },
      { title: 'Siddhartha — Hermann Hesse',          kind: 'Book',    level: 'B2', blurb: 'Short, lyrical and famously accessible for intermediate readers.',     link: '#' },
      { title: 'Goethe-Zertifikat A1 Mock Set',       kind: 'Paper',   level: 'A1', blurb: 'Past A1 exam papers from Goethe-Institut, 2018-24.',                   link: '#',                               curator: 'Lara Pinto' },
      { title: 'Das Leben der Anderen (2006)',        kind: 'Film',    level: 'B2', blurb: 'Essential German cinema. Cold War Berlin, award-winning.',             link: '#' },
    ],
  },

  french: {
    picks: [
      { title: 'TV5Monde — Apprendre',                kind: 'Website', level: 'A1', blurb: 'Free structured lessons from Francophone broadcasters.',               link: 'https://apprendre.tv5monde.com', curator: 'Nitya Khanna' },
      { title: 'Français avec Pierre (YouTube)',      kind: 'YouTube', level: 'A2', blurb: 'Clear grammar explanations in slow French.',                           link: 'https://youtube.com' },
      { title: 'InnerFrench Podcast',                 kind: 'Podcast', level: 'B1', blurb: 'A hugely popular podcast using only intermediate French.',             link: '#',                                  newThisWeek: true, added: '2026-10-28' },
      { title: 'Le Petit Prince — Saint-Exupéry',     kind: 'Book',    level: 'B1', blurb: 'The classic — short chapters, timeless vocabulary.',                   link: '#' },
      { title: 'Reverso Context',                     kind: 'Website', level: 'All', blurb: 'Find French words in real sentence-pair contexts.',                   link: 'https://context.reverso.net' },
      { title: 'Babbel French',                       kind: 'App',     level: 'A1', blurb: 'Structured conversational French lessons.',                            link: 'https://babbel.com' },
      { title: 'DELF B2 Practice Papers',             kind: 'Paper',   level: 'B2', blurb: 'Past B2 exam sets from France Education International.',               link: '#',                                  newThisWeek: true, curator: 'Simran Oberoi', added: '2026-10-25' },
      { title: 'La Haine (1995)',                     kind: 'Film',    level: 'B2', blurb: 'The French the textbook doesn\'t teach — banlieue slang + rhythm.',    link: '#' },
      { title: 'L\'Étranger — Camus',                 kind: 'Book',    level: 'B2', blurb: 'Simple sentences, enormous philosophical weight. Perfect for B2.',     link: '#' },
    ],
  },

  italian: {
    picks: [
      { title: 'ItalianPod101',                       kind: 'Podcast', level: 'A1', blurb: 'Short daily lessons from absolute beginner to advanced.',              link: '#' },
      { title: 'Lucrezia Oddone (YouTube)',           kind: 'YouTube', level: 'B1', blurb: 'A Rome-based teacher doing deep-dive grammar in Italian.',             link: 'https://youtube.com',  newThisWeek: true, curator: 'Tanvi Rao', added: '2026-10-26' },
      { title: 'Dizionario De Mauro',                 kind: 'Website', level: 'All', blurb: 'The best free monolingual Italian dictionary online.',                link: '#' },
      { title: 'Il Nome della Rosa — Umberto Eco',    kind: 'Book',    level: 'C1', blurb: 'A dense classic — reward for finishing it is enormous.',                link: '#' },
      { title: 'Il Postino (1994)',                   kind: 'Film',    level: 'B1', blurb: 'Beautiful Italian + a tour of poetry. Watch twice.',                   link: '#' },
      { title: 'CILS B1 Preparation Set',             kind: 'Paper',   level: 'B1', blurb: 'University of Siena past exam set with audio.',                        link: '#',                       newThisWeek: true, curator: 'Dev Kapoor', added: '2026-10-24' },
      { title: 'Memrise — Italian 1-7',               kind: 'App',     level: 'A1', blurb: 'Playful vocabulary drills from community-made decks.',                 link: '#' },
      { title: 'Short Stories in Italian — Olly Richards', kind: 'Book', level: 'A2', blurb: 'Bilingual short stories designed for intermediate learners.',        link: '#' },
    ],
  },

  spanish: {
    picks: [
      { title: 'Dreaming Spanish (YouTube)',          kind: 'YouTube', level: 'A1', blurb: 'Comprehensible input videos from beginner to advanced.',               link: 'https://youtube.com/@DreamingSpanish', curator: 'Rhea Menon' },
      { title: 'SpanishDict',                         kind: 'Website', level: 'All', blurb: 'The gold-standard dictionary + conjugator + grammar reference.',       link: 'https://spanishdict.com' },
      { title: 'Duolingo Spanish',                    kind: 'App',     level: 'A1', blurb: 'Fun gamified daily lessons — great for building a habit.',             link: 'https://duolingo.com' },
      { title: 'Radio Ambulante (NPR)',               kind: 'Podcast', level: 'B2', blurb: 'Beautiful long-form Latin American journalism in Spanish.',             link: '#',                                     newThisWeek: true, added: '2026-10-27' },
      { title: 'Cien Años de Soledad — García Márquez', kind: 'Book', level: 'C1', blurb: 'The novel that defines magical realism. Essential.',                     link: '#' },
      { title: 'DELE B2 Past Papers Archive',         kind: 'Paper',   level: 'B2', blurb: 'Instituto Cervantes past B2 exam papers, 2015-24.',                     link: '#',                                     newThisWeek: true, curator: 'Priya Sinha', added: '2026-10-25' },
      { title: 'Y Tu Mamá También (2001)',            kind: 'Film',    level: 'B1', blurb: 'Mexican road-movie classic, naturalistic contemporary Spanish.',         link: '#' },
      { title: 'Olly Richards — Spanish Short Stories', kind: 'Book', level: 'A2', blurb: 'Bilingual intermediate reader with built-in comprehension.',             link: '#' },
      { title: 'News in Slow Spanish',                kind: 'Podcast', level: 'B1', blurb: 'Weekly news podcast at a deliberately slow pace.',                      link: '#' },
    ],
  },
}
