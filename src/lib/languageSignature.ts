// Per-language signature pack — accent colour, signature city, rotating
// native-script phrases, mid-page pull-quote, culture-specific module data.

export interface LangSignature {
  accent: string
  accentSecondary?: string
  city: { name: string; tz: string; weather: string }
  // Shuffled list of ~8 culture-defining native words for the hero backdrop.
  heroScripts: string[]
  // One italic pullquote inserted between Heritage and Resources.
  pullquote: {
    native: string
    translit?: string
    english: string
    attribution: string
  }
  // Phrase-of-the-day for the floating hero chip.
  phrase: {
    native: string
    translit?: string
    english: string
    speechLang: string
  }
}

export const LANG_SIGNATURE: Record<string, LangSignature> = {
  japanese: {
    accent:          '#BC002D',        // hinomaru red
    accentSecondary: '#2E2A28',
    city:  { name: 'Tokyo',  tz: 'Asia/Tokyo',       weather: '15°' },
    heroScripts: ['日本語', '東京', '侘寂', '俳句', '禅', '桜', '刺身', '書道'],
    pullquote: {
      native:   '古池や蛙飛び込む水の音',
      translit: 'furuike ya kawazu tobikomu mizu no oto',
      english:  'An old pond — a frog jumps in — the sound of water.',
      attribution: 'Matsuo Bashō · c. 1686',
    },
    phrase: {
      native:   'いただきます',
      translit: 'itadakimasu',
      english:  'A thanks spoken before eating.',
      speechLang: 'ja-JP',
    },
  },

  french: {
    accent:          '#2A3F8F',        // navy
    accentSecondary: '#D7303A',        // poppy micro-accent
    city:  { name: 'Paris', tz: 'Europe/Paris',     weather: '9°' },
    heroScripts: ['Français', 'Paris', 'Amour', 'Flâneur', 'Dépaysement', 'Chansons', 'Boulangerie', 'Panache'],
    pullquote: {
      native:  '« Il n’y a qu’un héroïsme au monde : c’est de voir le monde tel qu’il est, et de l’aimer. »',
      english: 'There is only one heroism in the world: to see the world as it is, and to love it.',
      attribution: 'Romain Rolland',
    },
    phrase: {
      native:  'Dépaysement',
      english: 'The disorientation of being somewhere unfamiliar.',
      speechLang: 'fr-FR',
    },
  },

  spanish: {
    accent:          '#C05A1C',        // terracotta
    accentSecondary: '#D4A017',        // sunset gold
    city:  { name: 'Madrid', tz: 'Europe/Madrid',   weather: '14°' },
    heroScripts: ['Español', 'Madrid', 'Duende', 'Sobremesa', 'Flamenco', 'Paella', 'Siesta', 'Alma'],
    pullquote: {
      native:  '« Caminante, no hay camino, se hace camino al andar. »',
      english: 'Walker, there is no path. The path is made by walking.',
      attribution: 'Antonio Machado',
    },
    phrase: {
      native:  'Sobremesa',
      english: 'The lingering talk at the table after a meal.',
      speechLang: 'es-ES',
    },
  },

  german: {
    accent:          '#B23B2F',        // Bauhaus brick
    accentSecondary: '#DDA520',        // brass
    city:  { name: 'Berlin', tz: 'Europe/Berlin',   weather: '7°' },
    heroScripts: ['Deutsch', 'Berlin', 'Zeitgeist', 'Weltanschauung', 'Fernweh', 'Gemütlich', 'Waldeinsamkeit', 'Schadenfreude'],
    pullquote: {
      native:  '„Wer immer tut, was er schon kann, bleibt immer das, was er schon ist.“',
      english: 'Whoever always does what they can already do remains always what they already are.',
      attribution: 'Henry Ford, in Peter Dencker’s German retelling',
    },
    phrase: {
      native:  'Fernweh',
      english: 'An ache for distant places you’ve never been.',
      speechLang: 'de-DE',
    },
  },

  italian: {
    accent:          '#005A1F',        // basil green
    accentSecondary: '#8B2A1F',        // chianti
    city:  { name: 'Rome', tz: 'Europe/Rome',       weather: '18°' },
    heroScripts: ['Italiano', 'Roma', 'Sprezzatura', 'Dolce far niente', 'Passeggiata', 'Opera', 'Bellezza', 'Amore'],
    pullquote: {
      native:  '« Nel mezzo del cammin di nostra vita / mi ritrovai per una selva oscura, / ché la diritta via era smarrita. »',
      english: 'Midway upon the journey of our life / I found myself within a dark wood, / for the straight way had been lost.',
      attribution: 'Dante Alighieri · Inferno, Canto I',
    },
    phrase: {
      native:  'Sprezzatura',
      english: 'The art of appearing effortless at something that took enormous practice.',
      speechLang: 'it-IT',
    },
  },
}
