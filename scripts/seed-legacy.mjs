#!/usr/bin/env node
// Seed the backend with content pulled from the legacy
// foreignlanguageclub.vercel.app site (5 articles, 2 reviews, 18 newsletters,
// 32 alumni members). Idempotent — skips rows whose slug/name already exists.
//
// Local:   node scripts/seed-legacy.mjs
// Prod:    FLC_API=... FLC_EMAIL=... FLC_PASSWORD=... node scripts/seed-legacy.mjs

const BASE     = process.env.FLC_API      ?? 'http://localhost:8080'
const EMAIL    = process.env.FLC_EMAIL    ?? 'admin@flc.local'
const PASSWORD = process.env.FLC_PASSWORD ?? 'admin1234'
const AUTH     = `Basic ${Buffer.from(`${EMAIL}:${PASSWORD}`).toString('base64')}`

async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { Authorization: AUTH, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const txt = await res.text().catch(() => '')
    throw new Error(`${method} ${path} → ${res.status} ${txt.slice(0, 300)}`)
  }
  return res.status === 204 ? null : res.json()
}

const nowIso = () => new Date().toISOString().replace(/\.\d+Z$/, '')
const dateIso = (ymd) => `${ymd}T12:00:00`

// ─── Articles + Reviews ───────────────────────────────────────────────────

const articles = [
  {
    slug: 'jp-language-learning-legacy',
    title: 'Learning Japanese language: benefits in career and personal growth',
    author: 'Pranav Pawar',
    date: '2024-12-20',
    category: 'Language',
    body: `Konnichiwa minnasan!!! Genki desu ka? It's been nearly 4-5 months since I started learning Japanese. I began my journey through Duolingo (I still hate that owl); initial stages were easy but as days passed, it became tougher and tougher, but I still enjoy learning it (only to watch anime without subs).

Jokes aside, in an increasingly globalized world, learning a new language is more than just a skill; it's a gateway to cultural understanding, career advancements, and personal enrichment. Among the myriad of languages to choose from, Japanese stands out as a particularly rewarding option — whether you're captivated by anime, fascinated by Japan's rich history, or drawn to its reputation as a technological powerhouse.

**Professional benefits**

- High demand in the job market: Japan, the 3rd largest economy in the world, is home to Toyota, Sony, Nintendo. Proficiency opens doors across all of them. Japanese has 5 levels (N1 to N5); even N5 opens up opportunities.
- Stand out in competitive fields: knowing Japanese gives entrepreneurs an edge entering the Japanese market.
- Tap the business market: very few learn Japanese for professional reasons, so competition is low.

**Personal growth**

- Japanese literature — a rich history of folklore, plays and prose. Recommended reads: *Norwegian Wood* and *A Wild Sheep Chase* by Haruki Murakami, *Kitchen* by Yoshimoto, *No Longer Human* by Osamu Dazai, *Kokoro* by Natsume Sōseki.
- Cognitive and interpersonal skills: kanji, hiragana and katakana challenge your brain; Japanese etiquette fosters empathy and adaptability.

**Tips to learn Japanese with ease**

- Modern tools such as Duolingo, Anki and WaniKani build verbal skills.
- Join communities — the most efficient way to learn any language.
- Watch Japanese movies, anime, podcasts and music to keep up the interest.

Trust me when I say learning Japanese is a great and useful flex. Enjoy your learning journey and Gambatte!!!`,
  },
  {
    slug: 'my-journey-with-french-legacy',
    title: 'My Journey with French',
    author: 'Parth Wani',
    date: '2024-03-21',
    category: 'Language',
    body: `Bonjour readers! I have been learning French for 3 years now (and no, that doesn't equal proficiency), and would like to share my journey through this post.

My journey with French started with food (kinda obvious, I guess). I was introduced to French cuisine through internet and TV shows — the blend of simple and complex flavours, the energy of famous French chefs, got me hooked on the language. When I heard them speak, I was intrigued by the tone. And during the pandemic, I manifested that curiosity.

I started with Duolingo. It was mind-bending; some sounds didn't even make sense. As an English speaker, those sounds were difficult, but the Marathi speaker in me nailed the tone. I used all three (Marathi, Hindi, English) to think and make French sounds — that's how I learnt the intonation. Daily 15–20 minutes worked miracles; I was reading basic French by the end of the month.

YouTube channels like *Learn French with Alexa*, *FrenchPod101* and *Easy French* were real game changers. Each video gave me 10–15 ideation points I could use in conversations.

Then came *Enter Grammar*. French grammar is a 'necessary evil' — the difference between 'forming sentences' and 'forming grammatically correct sentences'. YouTube and apps helped. I began reading children's books: *Petit Poulet*, *Le Petit Prince*, *Les Aventures de Tintin*. Then French music (Indila), series (*Lupin*), movies (*Les Intouchables*), and vlogs from *Piece of French*, *innerFrench* and *Gregsway*.

And… I am still not fluent. That's the sad part — it's never enough. You need to keep up with the base of the language and current trends. Hope this was a useful sneak-peek of my journey.`,
  },
  {
    slug: 'international-mother-language-day-2024-legacy',
    title: 'International Mother Language Day 2024',
    author: 'Sachin Chavan',
    date: '2024-02-21',
    category: 'Culture',
    body: `International Mother Language Day, celebrated annually on February 21st, stands as a testament to the rich tapestry of languages that shape our world. It was Bangladesh that first proposed the idea, later approved at the 1999 UNESCO General Conference. Since its inception in 2000, this day has been a reminder of the importance of linguistic diversity and the need to preserve and celebrate our mother tongues.

Many languages are at risk of disappearing due to lack of documentation and usage. Preserving them is essential for maintaining the cultural heritage and knowledge they carry. Embracing multilingualism not only enhances communication but also fosters understanding and appreciation of different cultures.

The theme for International Mother Language Day 2024 is *"Multilingual education is a pillar of intergenerational learning."* This underscores the crucial role mother-tongue education plays in promoting literacy, facilitating learning, and preserving cultural heritage. Despite progress in education, millions of children and adults still lack access to quality learning opportunities, highlighting the urgent need for multilingual education initiatives.

Meaningful ways to celebrate International Mother Language Day: volunteer at cultural centers or community organizations dedicated to preserving linguistic diversity; take the initiative to learn a new language — your ancestral tongue or one from a different cultural background; explore the rich history and evolution of languages through events, workshops and discussions.

As we commemorate this day, let us reaffirm our commitment to celebrating linguistic diversity and promoting inclusive educational practices.`,
  },
  {
    slug: 'holocaust-unpardonable-atrocities-legacy',
    title: 'Holocaust: Unpardonable Atrocities',
    author: 'FLC Editorial Team',
    date: '2024-01-27',
    category: 'History',
    body: `This piece offers a visual journey through pivotal moments in history. The Nazi flag symbolises the beginning of a dark era. At rallies, the seeds of hatred were sown, laying the foundation for unimaginable atrocities.

Contributors: Yash Sawant, Vaishnavi Eklaspur, Dishant Khairnar, Deep Raut.`,
  },
  {
    slug: 'tapestry-of-liberty-constitution-of-india-legacy',
    title: 'The Tapestry of Liberty: Weaving the Constitution of India',
    author: 'Arya Khobragade',
    date: '2024-01-26',
    category: 'History',
    body: `In the quiet corridors of history, a whisper echoed in 1934 as Manabendra Nath Roy dared to dream of a constitution for India. Unbeknownst to him, this whisper would swell into a symphony of freedom. The melody gained resonance in 1935 when the Indian National Congress embraced the idea. Jawaharlal Nehru, a stalwart in the quest for independence, declared, "There should be only Indians, no British," setting the tone for a narrative of self-governance.

Amidst the tumult of World War II (1939–1945), an unexpected chord struck in 1940. The British, in a twist of fate, extended an olive branch — the "August Offer" to garner Indian support for the war. The offer was drowned in the crescendo of the "Quit India Movement" in 1942, marked by Gandhi's call, "Do or Die."

The dust of war settled in 1945, casting a new light on India's destiny. In 1947, the curtain finally rose on an independent India. As tensions soared in June 1947, Lord Mountbatten proposed partition — a poignant moment, reflective of the complexities of the time and the inevitable birth of two nations.

The Indian Independence Act of July 1947 granted autonomy to the Constituent Assembly. Elections unfolded; 389 seats each echoed the voices of a diverse nation — Muslims, Sikhs, Hindus, Buddhists, Jains. Dr. Rajendra Prasad assumed the mantle of first permanent president. In 1946, Nehru unfurled the Objective Resolution — a canvas sketching justice, equality and public morality — unanimously accepted on 22 January 1947.

The odyssey commenced on 9 December 1946. After 2 years, 11 months and 18 days, the grand revelation transpired on 26 January 1950. Why that date? On 26 January 1930 the INC had declared Purna Swaraj; the two-month wait was a reflective pause before the culmination of a vision into the Constitution of India.

Today, the Constitution of India is not a mere parchment; it's a living, breathing saga — a testament to the relentless spirit and unity of a nation that wove an idea into the vibrant tapestry of freedom.`,
  },
  // Reviews → recommendations
  {
    slug: 'mans-search-for-meaning-review-legacy',
    title: "Man's Search For Meaning — Review",
    author: 'Atharva Rachmale',
    date: '2025-02-22',
    category: 'Book',
    isRecommendation: true,
    recKind: 'book',
    body: `"We who lived in concentration camps can remember the men who walked through the huts comforting others, giving away their last piece of bread. They may have been few in number, but they offer sufficient proof that everything can be taken from a man but one thing: the last of human freedoms — to choose one's own attitude in any given set of circumstances." — Viktor E. Frankl

In 1944 Frankl was transported to Auschwitz, where he endured an unspeakable experience. In 1945 his camp was liberated, and he returned to Vienna, where he engaged in groundbreaking research on logotherapy and gained international fame for his teachings on finding meaning in life.

**Surviving through meaning.** In the camps Frankl observed that those who found meaning were more likely to endure unimaginable hardships. He highlighted the human ability to choose one's attitude in any circumstance.

**The philosophy of logotherapy.** Meaning can be discovered through:
- Work: creating or contributing something valuable.
- Love: building deep connections with others.
- Suffering: transforming pain into personal growth.

Frankl's idea that "suffering ceases to be suffering at the moment it finds meaning" offers hope to those facing adversity.

**Timeless lessons.** Take responsibility for our choices. Reframe challenges as opportunities for growth. Focus on acts of kindness and service to others.

At its core, *Man's Search for Meaning* reminds us that meaning is created through our actions, relationships and perspective.`,
  },
  {
    slug: 'the-intouchables-2011-review-legacy',
    title: 'The Intouchables (2011): A Heartwarming French Masterpiece',
    author: 'Sameer Dhurvey',
    date: '2024-04-27',
    category: 'Film',
    isRecommendation: true,
    recKind: 'film',
    body: `Éric Toledano and Olivier Nakache's *The Intouchables* (2011) is a cinematic gem that will warm your heart and leave you with a newfound appreciation for life. With a powerhouse cast featuring Omar Sy and François Cluzet, this French film masterfully blends drama, humour and the beauty of human connection.

The film revolves around the unlikely bond between Philippe, a wealthy quadriplegic, and Driss, a young exuberant man from the projects hired as his caretaker. As their worlds collide, both characters' perspectives on life are forever altered, learning valuable lessons about happiness, empathy and the importance of human connection.

**Overview.** The emotional weight is perfectly complemented by clever camera work and stunning close-ups. Set against the picturesque backdrop of Paris, the cinematography is enhanced by warm lighting; the occasional static shot adds a touch of nostalgia, a nod to classic filmmaking.

The unique choice of background music accentuates the emotional depth of each scene, while exceptional bokeh creates a dreamy, romantic atmosphere. Natural and practical lighting contributes to the story's authenticity.

The standout feature is the acting. Omar Sy and François Cluzet deliver deeply emotional, nuanced performances; the supporting cast adds layers of complexity. The dialogue is modern, stylish and refreshingly non-cliché. While the ending might not provide a clear resolution, it remains true to the real-life story that inspired the film.

**Verdict: a well-deserved 9/10.**`,
  },
]

// ─── Newsletters ──────────────────────────────────────────────────────────

const LEGACY_IMG = (s) => `https://foreignlanguageclub.vercel.app/assets/Newsletters/i${s}.png`

const newsletters = [
  { slug: 'issue-2-3-3-flc-2024-edition-legacy',    title: 'FLC 2024 Edition',     issueNumber: 18, volume: '2.3.3', date: '2025-01-01', image: LEGACY_IMG('2_3_3') },
  { slug: 'issue-2-3-2-turkey-edition-legacy',       title: 'Turkey Edition',       issueNumber: 17, volume: '2.3.2', date: '2024-12-20', image: LEGACY_IMG('2_3_2'), country: 'Turkey',  countryCode: 'TR' },
  { slug: 'issue-2-3-1-mexico-edition-legacy',       title: 'Mexico Edition',       issueNumber: 16, volume: '2.3.1', date: '2024-12-10', image: LEGACY_IMG('2_3_1'), country: 'Mexico',  countryCode: 'MX' },
  { slug: 'issue-2-2-3-china-edition-legacy',        title: 'China Edition',        issueNumber: 15, volume: '2.2.3', date: '2024-11-30', image: LEGACY_IMG('2_2_3'), country: 'China',   countryCode: 'CN' },
  { slug: 'issue-2-2-2-spain-edition-legacy',        title: 'Spain Edition',        issueNumber: 14, volume: '2.2.2', date: '2024-11-20', image: LEGACY_IMG('2_2_2'), country: 'Spain',   countryCode: 'ES' },
  { slug: 'issue-2-2-1-italy-edition-legacy',        title: 'Italy Edition',        issueNumber: 13, volume: '2.2.1', date: '2024-11-10', image: LEGACY_IMG('2_2_1'), country: 'Italy',   countryCode: 'IT' },
  { slug: 'issue-2-1-2-brazil-edition-legacy',       title: 'Brazil Edition',       issueNumber: 12, volume: '2.1.2', date: '2024-10-20', image: LEGACY_IMG('2_1_2'), country: 'Brazil',  countryCode: 'BR' },
  { slug: 'issue-2-1-1-the-uk-edition-legacy',       title: 'The UK Edition',       issueNumber: 11, volume: '2.1.1', date: '2024-10-10', image: LEGACY_IMG('2_1_1'), country: 'United Kingdom', countryCode: 'GB' },
  { slug: 'issue-4-3-south-korea-edition-legacy',    title: 'South Korea Edition',  issueNumber: 10, volume: '4.3',   date: '2024-07-30', image: LEGACY_IMG('4_3'),   country: 'South Korea', countryCode: 'KR' },
  { slug: 'issue-4-2-australia-edition-legacy',      title: 'Australia Edition',    issueNumber:  9, volume: '4.2',   date: '2024-07-20', image: LEGACY_IMG('4_2'),   country: 'Australia',   countryCode: 'AU' },
  { slug: 'issue-4-1-new-zealand-edition-legacy',    title: 'New Zealand Edition',  issueNumber:  8, volume: '4.1',   date: '2024-07-10', image: LEGACY_IMG('4_1'),   country: 'New Zealand', countryCode: 'NZ' },
  { slug: 'issue-3-3-denmark-edition-legacy',        title: 'Denmark Edition',      issueNumber:  7, volume: '3.3',   date: '2024-06-30', image: LEGACY_IMG('3_3'),   country: 'Denmark',    countryCode: 'DK' },
  { slug: 'issue-3-2-singapore-edition-legacy',      title: 'Singapore Edition',    issueNumber:  6, volume: '3.2',   date: '2024-06-20', image: LEGACY_IMG('3_2'),   country: 'Singapore',  countryCode: 'SG' },
  { slug: 'issue-3-1-sweden-edition-legacy',         title: 'Sweden Edition',       issueNumber:  5, volume: '3.1',   date: '2024-06-10', image: LEGACY_IMG('3_1'),   country: 'Sweden',     countryCode: 'SE' },
  { slug: 'issue-2-3-norway-edition-legacy',         title: 'Norway Edition',       issueNumber:  4, volume: '2.3',   date: '2024-05-30', image: LEGACY_IMG('2_3'),   country: 'Norway',     countryCode: 'NO' },
  { slug: 'issue-2-2-france-edition-legacy',         title: 'France Edition',       issueNumber:  3, volume: '2.2',   date: '2024-05-20', image: LEGACY_IMG('2_2'),   country: 'France',     countryCode: 'FR' },
  { slug: 'issue-2-1-germany-edition-legacy',        title: 'Germany Edition',      issueNumber:  2, volume: '2.1',   date: '2024-05-10', image: LEGACY_IMG('2_1'),   country: 'Germany',    countryCode: 'DE' },
  { slug: 'issue-1-japan-edition-legacy',            title: 'Japan Edition',        issueNumber:  1, volume: '1',     date: '2024-04-30', image: LEGACY_IMG('1_1'),   country: 'Japan',      countryCode: 'JP' },
]

// ─── Members (alumni) ─────────────────────────────────────────────────────

const members = [
  // Alumni 2024
  ['Parth Wani', 'President', 2024], ['Arya Khobragade', 'Secretary', 2024],
  ['Dhawal Turkar', 'Administrator', 2024], ['Vaishnavi Eklaspur', 'German Language Lead', 2024],
  ['Anish Kashyap', 'Japanese Language Lead', 2024], ['Yash Sawant', 'Japanese Language Lead', 2024],
  ['Sameer Dhurvey', 'French Language Lead', 2024], ['Snehal Chavan', 'Korean Language Lead', 2024],
  ['Abhindhayana Patil', 'Korean Language Lead', 2024], ['Arya Kundale', 'Design Team Lead', 2024],
  ['Atharva Rachmale', 'Design Team Member', 2024], ['Sachin Chavan', 'Editorial Team Lead', 2024],
  ['Tirupati Kasare', 'Editorial Team Member', 2024], ['Vinod Dhage', 'Editorial Team Member', 2024],
  ['Utkarsh Shirbate', 'Editorial Team Member', 2024], ['Siddhesh Paithankar', 'Event Team Member', 2024],
  ['Vaibhav Ingle', 'Media Team Lead', 2024], ['Prasanna Bengal', 'Media Team Member', 2024],
  ['Deep Raut', 'Event Team Lead', 2024], ['Viraj Chudasama', 'Event Team Member', 2024],
  // Alumni 2023
  ['Mrunmayee Pawar', 'Vice President', 2023], ['Arti Deshpande', 'Treasurer', 2023],
  ['Soham Parate', 'Event Team Lead', 2023], ['Amit Ovhal', 'Media Team Lead', 2023],
  // Alumni 2022
  ['Shubham Shikhare', 'President', 2022], ['Neha Chitrakar', 'Vice President', 2022],
  ['Karanjot Singh', 'Secretary', 2022], ['Mihir Korde', 'Event Team Lead', 2022],
  ['Parth Gorwadkar', 'German Language Lead', 2022], ['Atharva Kumbhar', 'Japanese Language Lead', 2022],
  ['Nikhil Shegokar', 'Media Lead', 2022],
]

// ─── Seed logic ───────────────────────────────────────────────────────────

async function seedArticles() {
  console.log(`\n── Articles (${articles.length}) ──`)
  const existing = await api('/api/admin/articles?pageNumber=0&pageSize=200')
  const slugs = new Set((existing.content || []).map(a => a.slug))
  let created = 0, skipped = 0
  for (const a of articles) {
    if (slugs.has(a.slug)) { skipped++; console.log(`  skip  ${a.slug}`); continue }
    await api('/api/admin/articles', {
      method: 'POST',
      body: {
        slug: a.slug,
        title: a.title,
        description: a.body.split('\n')[0].slice(0, 200),
        body: a.body,
        category: a.category,
        status: 'PUBLISHED',
        publishedAt: dateIso(a.date),
        isRecommendation: !!a.isRecommendation,
        recKind: a.recKind ?? null,
        tagNames: [a.category],
      },
    })
    created++
    console.log(`  +     ${a.slug}`)
  }
  console.log(`  → created=${created} skipped=${skipped}`)
}

async function seedNewsletters() {
  console.log(`\n── Newsletters (${newsletters.length}) ──`)
  const existing = await api('/api/admin/newsletters?pageNumber=0&pageSize=200')
  const slugs = new Set((existing.content || []).map(n => n.slug))
  let created = 0, skipped = 0
  for (const n of newsletters) {
    if (slugs.has(n.slug)) { skipped++; console.log(`  skip  ${n.slug}`); continue }
    await api('/api/admin/newsletters', {
      method: 'POST',
      body: {
        slug: n.slug,
        issueNumber: n.issueNumber,
        volume: n.volume,
        title: n.title,
        coverImageUrl: n.image,
        country: n.country ?? null,
        countryCode: n.countryCode ?? null,
        status: 'PUBLISHED',
        publishedAt: dateIso(n.date),
      },
    })
    created++
    console.log(`  +     ${n.slug}`)
  }
  console.log(`  → created=${created} skipped=${skipped}`)
}

async function seedMembers() {
  console.log(`\n── Members (${members.length}) ──`)
  const existing = await api('/api/admin/members?pageNumber=0&pageSize=200')
  const key = (n, y) => `${n.toLowerCase()}#${y}`
  const have = new Set((existing.content || []).map(m => key(m.name, m.year)))
  let created = 0, skipped = 0
  for (const [name, designation, year] of members) {
    if (have.has(key(name, year))) { skipped++; console.log(`  skip  ${name} (${year})`); continue }
    await api('/api/admin/members', {
      method: 'POST',
      body: { name, designation, department: 'N/A', year, image: null, signature: null },
    })
    created++
    console.log(`  +     ${name} — ${designation} (${year})`)
  }
  console.log(`  → created=${created} skipped=${skipped}`)
}

async function main() {
  console.log(`Seeding legacy content → ${BASE}`)
  await seedArticles()
  await seedNewsletters()
  await seedMembers()
  console.log('\nDone.')
}

main().catch(e => { console.error(e); process.exit(1) })
