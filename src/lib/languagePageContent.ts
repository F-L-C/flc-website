// Per-language content for the individual /languages/[slug] page.
// Everything the editorial template needs that the base JSON doesn't carry.

export interface LangPageContent {
  hook: string
  heritage: {
    title: string
    summary: string
    passages: { heading: string; body: string }[]
  }
  exams: { name: string; levels: string; portal: string }[]
  quirk: string
  // Per-language accent pair from the Bento 5-shade matrix.
  shade: { bg: string; fg: string }
}

export const LANG_PAGE_CONTENT: Record<string, LangPageContent> = {
  japanese: {
    hook: 'Four alphabets. One thousand years of obsessive precision.',
    heritage: {
      title: 'The Heritage',
      summary: 'From Heian court diaries to shōnen manga, Japanese carries a thousand years of literary and visual culture woven into daily speech.',
      passages: [
        {
          heading: 'A thousand-year archive',
          body: 'Japanese is the only language on earth that routinely mixes three native scripts in a single sentence. Hiragana for grammar, katakana for foreign echoes, and kanji — thousands of characters each carrying their own weight of history — braided together without a thought. The Tale of Genji, written in Heian-era hiragana by Murasaki Shikibu in the eleventh century, is often called the world’s first novel. It is still read, still argued over, still alive.',
        },
        {
          heading: 'Keigo: speaking to rank',
          body: 'Beyond grammar, Japanese carries a parallel register called keigo — honorific speech. The verbs you use change depending on who you are talking to, who you are talking about, and how formal the moment is. Learning Japanese is partly learning Japan: the shape of its hierarchies, the architecture of its politeness, the quiet weight of context.',
        },
        {
          heading: 'From ukiyo-e to animation',
          body: 'The same visual sensibility that produced Hokusai’s Great Wave produced Studio Ghibli. There is a continuous thread — flattened planes of colour, confident line, the drama of empty space — that runs from eighteenth-century woodblocks straight into contemporary animation. To learn Japanese is to step inside this visual grammar.',
        },
      ],
    },
    exams: [
      { name: 'JLPT',  levels: 'N5 — N1', portal: 'https://www.jlpt.jp' },
      { name: 'J.TEST', levels: 'A — F',   portal: 'https://j-test.jp' },
      { name: 'NAT-TEST', levels: '5 — 1', portal: 'https://www.nat-test.com' },
    ],
    quirk: 'Japanese has no plural form. Context — not grammar — tells you whether you are talking about one cat or a thousand.',
    shade: { bg: '#091314', fg: '#E0DDD3' },
  },

  german: {
    hook: 'The language that engineered a word for the fear of missing out, in 1796.',
    heritage: {
      title: 'The Heritage',
      summary: 'The language of Kant and Kafka, of the Bauhaus and the printing press — a precision instrument built for ideas that other tongues leave half-finished.',
      passages: [
        {
          heading: 'The language of thinkers',
          body: 'Something about German grammar — its compound nouns, its sentence-final verbs, its willingness to invent a single word for an eight-word idea — made it the preferred instrument of Western philosophy. Kant, Hegel, Nietzsche, Heidegger: all of them wrote in German because German could carry the weight of what they were trying to say.',
        },
        {
          heading: 'Compound words, compound thoughts',
          body: 'Weltanschauung. Zeitgeist. Schadenfreude. Fernweh. Each one a small philosophical argument wearing the clothes of a noun. German treats concepts as if they were Lego: you snap them together, and the result is a word nobody has used before but everybody understands immediately.',
        },
        {
          heading: 'From Gutenberg to the Bauhaus',
          body: 'The printing press, modern philosophy, the symphony, the design school — the German-speaking world has an unusually consistent habit of inventing the forms that other cultures then adopt. Learning German is learning the operating system behind a disproportionate share of modern thought.',
        },
      ],
    },
    exams: [
      { name: 'Goethe-Zertifikat', levels: 'A1 — C2', portal: 'https://www.goethe.de' },
      { name: 'TestDaF',           levels: 'TDN 3 — 5', portal: 'https://www.testdaf.de' },
      { name: 'telc Deutsch',      levels: 'A1 — C2', portal: 'https://www.telc.net' },
    ],
    quirk: 'German has three grammatical genders — and no reliable rule tells you which one any given noun belongs to.',
    shade: { bg: '#0D1C1E', fg: '#EAE8E1' },
  },

  french: {
    hook: 'The official language of diplomacy — because nothing else sounded serious enough.',
    heritage: {
      title: 'The Heritage',
      summary: 'For three centuries French was the language of European courts, of science, of letters. The weight is still there in the syntax, waiting.',
      passages: [
        {
          heading: 'The language that shaped Europe',
          body: 'From the court of Louis XIV through the Enlightenment and into the twentieth century, French was the lingua franca of diplomacy, science, and high culture across Europe. Treaties were signed in French. Love letters were composed in French. Russians at the court of St. Petersburg spoke French to each other, not Russian.',
        },
        {
          heading: 'A grammar built for argument',
          body: 'French carries an obsession with precision — the Académie française, founded in 1635, still rules on what counts as a legitimate word. The result is a language unusually suited to philosophy and polemic: Descartes, Voltaire, Sartre, de Beauvoir, Barthes all leaned on French grammar as a scalpel for their ideas.',
        },
        {
          heading: 'The gastronomy of the tongue',
          body: 'There is a reason French dominates the vocabulary of food: cuisine, sauté, julienne, à la carte, mise en place. The language carries a culture that treats cooking as architecture. Learning French is also learning how to describe pleasure with more precision than you thought was possible.',
        },
      ],
    },
    exams: [
      { name: 'DELF',    levels: 'A1 — B2', portal: 'https://www.france-education-international.fr' },
      { name: 'DALF',    levels: 'C1 — C2', portal: 'https://www.france-education-international.fr' },
      { name: 'TCF',     levels: 'A1 — C2', portal: 'https://www.france-education-international.fr' },
    ],
    quirk: 'French uses the same word — "personne" — to mean both "a person" and "nobody." Context decides.',
    shade: { bg: '#122629', fg: '#F4F3EF' },
  },

  italian: {
    hook: 'A language that treats a conversation like an opera and a meal like a cathedral.',
    heritage: {
      title: 'The Heritage',
      summary: 'From Dante’s Divine Comedy to Fellini’s cinema, Italian is the language of beauty formalised — Latin, warmed up, set to music.',
      passages: [
        {
          heading: 'The vernacular that became literature',
          body: 'In the early 1300s, Dante did something radical: he wrote his great poem not in Latin but in his own Florentine dialect. That decision — to treat the vernacular as fit for serious art — effectively invented modern Italian and gave the Renaissance its working language. Petrarch and Boccaccio followed. The dialect of Florence became the standard tongue of a peninsula.',
        },
        {
          heading: 'From opera to cinema',
          body: 'Italian is the native language of opera — the technical vocabulary of music is still Italian everywhere in the world: allegro, adagio, forte, piano, crescendo. And in the twentieth century it became the native language of cinema’s most inventive moment: De Sica, Fellini, Antonioni, Pasolini, Rossellini. The sound of Italian is wrapped around a century of modern aesthetic.',
        },
        {
          heading: 'A dialect map, not a language',
          body: 'What we call "Italian" is really an umbrella over dozens of regional languages that are often mutually unintelligible. Sicilian, Venetian, Neapolitan, Sardinian — each with its own literature, its own grammar, its own stubborn pride. To learn standard Italian is to open a door onto a whole peninsula of parallel voices.',
        },
      ],
    },
    exams: [
      { name: 'CELI',  levels: 'A1 — C2', portal: 'https://www.unistrapg.it/en/learn-italian/certifications-celi' },
      { name: 'CILS',  levels: 'A1 — C2', portal: 'https://cils.unistrasi.it' },
      { name: 'PLIDA', levels: 'A1 — C2', portal: 'https://plida.it' },
    ],
    quirk: 'Standard Italian has only one word for "nephew" and "grandson" — nipote. Family trees fend for themselves.',
    shade: { bg: '#17474E', fg: '#F8F7F4' },
  },

  spanish: {
    hook: 'Five hundred million speakers across twenty countries — and still every one of them hears their own accent as the normal one.',
    heritage: {
      title: 'The Heritage',
      summary: 'From medieval Castile to magical realism in Latin America, Spanish carries one of the broadest literary traditions in any living language.',
      passages: [
        {
          heading: 'A language that crossed an ocean',
          body: 'Spanish began as a Romance dialect spoken in a corner of Iberia and ended up, within two centuries, as the dominant language of an entire continent. The result is a single tongue stretched across twenty-plus countries, each of which has made it its own. There is no "neutral" Spanish — only Mexican Spanish, Argentine Spanish, Castilian, Andalusian, Caribbean, Chilean.',
        },
        {
          heading: 'From Cervantes to García Márquez',
          body: 'Don Quixote, published in 1605, is often called the first modern novel. Four centuries later, Gabriel García Márquez did it again with One Hundred Years of Solitude. In between: Lorca, Neruda, Borges, Allende, Bolaño, Vargas Llosa. Few languages carry so many major writers across so wide a geography.',
        },
        {
          heading: 'The rhythm of the Spanish sentence',
          body: 'Spanish is a language built around rhythm — the open vowels, the rolled Rs, the stress patterns that let the language sing even in casual speech. It is why Spanish songs travel. It is why reading poetry aloud in Spanish feels different from reading it in English: the sound is already doing half the work.',
        },
      ],
    },
    exams: [
      { name: 'DELE',  levels: 'A1 — C2', portal: 'https://examenes.cervantes.es' },
      { name: 'SIELE', levels: 'A1 — C1', portal: 'https://siele.org' },
      { name: 'CELU',  levels: 'B2 — C1', portal: 'https://www.celu.edu.ar' },
    ],
    quirk: 'In Spanish, the verb changes to match who is doing the action — so pronouns are usually optional. You can drop "I" entirely and still be understood.',
    shade: { bg: '#1B3B40', fg: '#FBFBF9' },
  },
}
