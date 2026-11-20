#!/usr/bin/env node
// Seed the Languages section of the FLC backend (words, resources,
// recommendations) with the original hardcoded content. Idempotent — skips
// duplicates by word+language / title+language.
//
// Local:
//   node scripts/seed-languages.mjs
//
// Production (replace with the real values):
//   FLC_API=https://flc-backend.onrender.com \
//   FLC_EMAIL=admin@yourdomain.com \
//   FLC_PASSWORD=yourpassword \
//     node scripts/seed-languages.mjs

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const BASE     = process.env.FLC_API      ?? 'http://localhost:8085'
const EMAIL    = process.env.FLC_EMAIL    ?? 'admin@flc.local'
const PASSWORD = process.env.FLC_PASSWORD ?? 'admin1234'
const TOKEN    = Buffer.from(`${EMAIL}:${PASSWORD}`).toString('base64')
const AUTH     = `Basic ${TOKEN}`

async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { Authorization: AUTH, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const txt = await res.text().catch(() => '')
    throw new Error(`${method} ${path} → ${res.status} ${txt.slice(0, 200)}`)
  }
  if (res.status === 204) return null
  return res.json()
}

// ─── Untranslatable Words ─────────────────────────────────────────────────

const WORDS = [
  { word: 'Schadenfreude',   language: 'German',     translation: 'Joy at another\u2019s misfortune.',                     pronunciation: 'SHAH-den-froy-duh' },
  { word: 'Tsundoku',        language: 'Japanese',   translation: 'Buying books but never reading them.',                  pronunciation: 'tsoon-DOH-koo' },
  { word: 'Sobremesa',       language: 'Spanish',    translation: 'The lingering talk at the table after a meal.',         pronunciation: 'so-breh-MEH-sah' },
  { word: 'D\u00e9paysement',language: 'French',     translation: 'The disorientation of being far from home.',            pronunciation: 'day-pay-eez-MAHN' },
  { word: 'Dolce far niente',language: 'Italian',    translation: 'The sweetness of doing nothing.',                       pronunciation: 'DOL-cheh far nee-EN-teh' },
  { word: 'Komorebi',        language: 'Japanese',   translation: 'Sunlight filtering through leaves.',                    pronunciation: 'ko-MO-reh-bee' },
  { word: 'Hygge',           language: 'Danish',     translation: 'Cozy contentment in simple pleasures.',                 pronunciation: 'HOO-guh' },
  { word: 'Saudade',         language: 'Portuguese', translation: 'A deep longing for something lost.',                    pronunciation: 'sow-DAH-je' },
  { word: 'Fernweh',         language: 'German',     translation: 'An ache for distant places you\u2019ve never seen.',     pronunciation: 'FERN-vey' },
  { word: 'Fl\u00e2neur',    language: 'French',     translation: 'One who wanders a city aimlessly, observing.',          pronunciation: 'flah-NUHR' },
]

async function seedWords() {
  const existing = await api('/api/admin/untranslatable-words?pageNumber=0&pageSize=500')
  const have = new Set(existing.content.map(w => `${w.word}|${w.language}`.toLowerCase()))
  let added = 0, skipped = 0
  for (const w of WORDS) {
    const key = `${w.word}|${w.language}`.toLowerCase()
    if (have.has(key)) { skipped++; continue }
    await api('/api/admin/untranslatable-words', { method: 'POST', body: w })
    added++
  }
  console.log(`words: +${added}, skipped ${skipped}`)
}

// ─── Language Resources ───────────────────────────────────────────────────
// Map frontend ResourceKind -> backend type. Skip links === '#'.

const KIND_TO_TYPE = {
  Book: 'article', App: 'app', Website: 'article', Podcast: 'podcast',
  YouTube: 'video', Film: 'video', Paper: 'pdf',
}

// Trimmed list of real links from languageResources.ts.
const RESOURCES = [
  // Japanese
  { language: 'japanese', type: 'article', title: 'Tofugu — Learn Hiragana Guide', description: 'A famously good single-page guide — all 46 characters in a day.', url: 'https://www.tofugu.com/japanese/learn-hiragana' },
  { language: 'japanese', type: 'app',     title: 'WaniKani', description: 'SRS-based kanji + vocabulary. 60 levels, 2000 kanji.', url: 'https://wanikani.com' },
  { language: 'japanese', type: 'app',     title: 'Anki — Japanese Core 10k', description: 'Classic spaced-repetition deck. 10k common words.', url: 'https://apps.ankiweb.net' },
  { language: 'japanese', type: 'video',   title: 'Nihongo no Mori (YouTube)', description: 'JLPT N3 \u2192 N1 grammar lectures from teachers in Japan.', url: 'https://youtube.com/@nihongonomori2015' },
  // German
  { language: 'german',   type: 'article', title: 'Deutsche Welle — Nicos Weg', description: 'Free narrative course from A1 to B1, with video + exercises.', url: 'https://learngerman.dw.com/en/overview' },
  { language: 'german',   type: 'video',   title: 'Easy German (YouTube)', description: 'Street interviews in slow, clearly-subtitled German.', url: 'https://youtube.com/easygerman' },
  // French
  { language: 'french',   type: 'article', title: 'TV5Monde — Apprendre', description: 'Free structured lessons from Francophone broadcasters.', url: 'https://apprendre.tv5monde.com' },
  { language: 'french',   type: 'article', title: 'Reverso Context', description: 'Find French words in real sentence-pair contexts.', url: 'https://context.reverso.net' },
  { language: 'french',   type: 'app',     title: 'Babbel French', description: 'Structured conversational French lessons.', url: 'https://babbel.com' },
  // Spanish
  { language: 'spanish',  type: 'article', title: 'SpanishDict', description: 'Dictionary, conjugator, and grammar reference all in one.', url: 'https://spanishdict.com' },
  // Italian
  { language: 'italian',  type: 'article', title: 'ItalianPod101', description: 'Audio lessons in structured levels.', url: 'https://italianpod101.com' },
]

async function seedResources() {
  const existing = await api('/api/admin/language-resources?pageNumber=0&pageSize=500')
  const have = new Set(existing.content.map(r => `${r.title}|${r.language}`.toLowerCase()))
  let added = 0, skipped = 0
  for (const r of RESOURCES) {
    const key = `${r.title}|${r.language}`.toLowerCase()
    if (have.has(key)) { skipped++; continue }
    await api('/api/admin/language-resources', { method: 'POST', body: r })
    added++
  }
  console.log(`resources: +${added}, skipped ${skipped}`)
}

// ─── Language Recommendations (food / places / music / movies / shows) ───
// Read directly from the committed data/languages.json for correctness.

async function seedRecommendations(projectRoot) {
  const raw = JSON.parse(fs.readFileSync(`${projectRoot}/data/languages.json`, 'utf8'))
  const existing = await api('/api/admin/language-recommendations?pageNumber=0&pageSize=500')
  const have = new Set(existing.content.map(r => `${r.title}|${r.language}|${r.category}`.toLowerCase()))

  const toPost = []
  for (const lang of raw) {
    const r = lang.recommendations ?? {}
    for (const f of r.food ?? [])   toPost.push({ language: lang.slug, category: 'food',  title: f.name, image: f.image })
    for (const p of r.places ?? []) toPost.push({ language: lang.slug, category: 'place', title: p.name, image: p.image })
    for (const m of r.music ?? [])  toPost.push({ language: lang.slug, category: 'music', title: m.name, description: m.artist ? `by ${m.artist}` : undefined, image: m.image })
    for (const v of r.movies ?? []) toPost.push({ language: lang.slug, category: 'movie', title: v.name, description: v.year ? `(${v.year})` : undefined, image: v.image })
  }

  let added = 0, skipped = 0
  for (const rec of toPost) {
    const key = `${rec.title}|${rec.language}|${rec.category}`.toLowerCase()
    if (have.has(key)) { skipped++; continue }
    await api('/api/admin/language-recommendations', { method: 'POST', body: rec })
    added++
  }
  console.log(`recommendations: +${added}, skipped ${skipped}`)
}

// ─── Main ────────────────────────────────────────────────────────────────

// data/languages.json lives one directory up from this script in the repo.
const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
try {
  console.log(`seeding against ${BASE} as ${EMAIL}`)
  await seedWords()
  await seedResources()
  await seedRecommendations(PROJECT)
  console.log('done')
} catch (ex) {
  console.error('seed failed:', ex.message)
  process.exit(1)
}
