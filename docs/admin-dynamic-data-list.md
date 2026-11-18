# Admin dashboard — complete dynamic data list

Every field the public site reads, grouped by section. Each field = one column the database must store and one form control the admin dashboard must expose.

**Backend alignment legend:**
🟢 Backend already has this · 🟡 Small addition to existing module — ask first · 🔴 New module not in backend yet — ask first

**Current backend status:** only Article / Asset / Person / Tag modules exist. Everything else is 🔴 by default.

---

## 🌐 LANGUAGES section

### 1.1 Untranslatable words (main `/languages` marquee)

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `word` | text | The big italic serif word | 🔴 |
| `lang` | enum dropdown (German / Japanese / Spanish / French / Italian / Portuguese / Danish / Dutch / Russian / Korean / Chinese) | Language label under the word **and** picks the BCP47 code used for browser TTS so the play button uses the correct voice | 🔴 |
| `translation` | text | Meaning shown in tooltip | 🔴 |
| `pronounce` | text | Phonetic approximation shown in the tooltip (e.g. `SHAH-den-froy-duh`) | 🔴 |

**Audio behaviour:** no audio files are uploaded or stored. The browser's built-in Web Speech API pronounces the word using the voice matched to `lang`. Any new word added by the admin is auto-pronounced the moment it's saved — zero extra work. The `lang` field is a **closed dropdown**, not free text, so the admin can't type "Chinese (Mandarin)" and break the voice match — they pick from a vetted list.

### 1.2 Resources per language (sub-page block)

Scope: Japanese / French / Spanish / German / Italian.

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `language` | enum (spanish/french/japanese/german/italian) | Which sub-page it appears on | 🔴 |
| `title` | text | Resource headline | 🔴 |
| `kind` | enum (Book / App / Website / Podcast / YouTube / Film / Paper) | Icon + filter | 🔴 |
| `level` | enum (A1 / A2 / B1 / B2 / C1 / C2 / All) | CEFR tag on the card | 🔴 |
| `blurb` | text | One-line description | 🔴 |
| `link` | URL | Outbound link | 🔴 |
| `curator` | text, optional | "Picked by …" line | 🔴 |
| `added` | ISO date | Sort "newest first" + "New this week" badge | 🔴 |

### 1.3 Recommendations per language (sub-page block)

Four buckets per language.

| Bucket | Fields | Backend |
| --- | --- | --- |
| **Food** | `name`, `image` | 🔴 |
| **Places** | `name`, `image` | 🔴 |
| **Music** | `name`, `image`, `artist` | 🔴 |
| **Movies** | `name`, `image`, `year` | 🔴 |

### 1.4 Per-language signature pack — STATIC, not dynamic

Hero copy, heritage passages, exams, quirk, culture clock, hero scripts, pullquote, phrase.
These stay hardcoded in the frontend (`src/lib/languagePageContent.ts` and `src/lib/languageSignature.ts`). Not surfaced in the admin dashboard, not stored in the database. Edits happen via code commits only.

---

## 📰 EDITORIAL section

### 2.1 Articles

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `slug` | text, unique | URL segment `/editorial/[slug]` | 🟢 |
| `title` | text | Article title everywhere | 🟢 |
| `excerpt` | text | Card preview / list summary | 🟡 (use `description`) |
| `body` | text (markdown) | Article detail page content | 🟢 |
| `author` | text OR relation to Person | Author line on the card + detail | 🟢 (via Person) |
| `date` | ISO date | Sort + display | 🟢 (`publishedAt`) |
| `image` | URL | Cover image | 🟢 (via Asset) |
| `category` | text | Category pill | 🟢 (via Tag) |
| `status` | enum | Draft / Scheduled / Published / Archived | 🟡 (needs `SCHEDULED` added) |
| `cornerOfTheWeek` | boolean | Flag that pins to Corner of the Week hero | 🟡 (new column) |

### 2.2 Newsletters

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `slug`, `title`, `body`, `date`, `image`, `author` | same as article | Newsletter detail | 🟡 (reuse Article with `type='newsletter'`) |
| `issueNumber` | integer | "N° 07" label | 🔴 |
| `country` | text | Country label in hero | 🔴 |
| `countryCode` | ISO-2 | Flag SVG + confetti palette | 🔴 |
| `fullImage` | URL | Tall vertical infographic (right side of reader) | 🔴 |
| `quiz[]` | array of {question, options[], answer} | Interactive quiz at the bottom | 🔴 |

Variable question count — admin adds as many as needed.

### 2.3 Recommendations (Vinyl Wall)

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `slug`, `title`, `body`, `date`, `image`, `author`, `category` | same as article | Tile + detail | 🟡 (reuse Article with `type='recommendation'`) |
| `recKind` | enum (book / movie) | Label + default category colour | 🔴 |
| `excerpt` | text | Short description under the vinyl | 🟡 (use `description`) |

---

## 👥 COMMUNITY section

### 3.1 People / Roster

One record per member per year.

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `name` | text | Name on card | 🟢 (Person.name) |
| `photo` | URL | Headshot | 🟢 (Person.profileAsset) |
| `designation` | text | "President", "Editorial Lead", etc. | 🔴 |
| `department` | text | Academic department | 🔴 |
| `tenure` | text | "2024 — 2026" | 🔴 |
| `year` | integer | Which roster year they belong to | 🔴 |

**Signature wall behaviour:** no signature field is stored or uploaded. The hover "signature draws itself" animation is a deterministic SVG generated on the frontend from the member's `name` — same name produces the same signature every time. Zero admin effort, zero storage.

Note: `Person` entity exists in the backend, but the additional fields (`designation`, `department`, `tenure`, `year`) need to be added OR a separate `member` concept introduced.

### 3.2 Patrons

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `name` | text | Organisation name | 🔴 |
| `logo` | URL | Plinth artwork | 🔴 |
| `tier` | enum (Platinum / Gold / Silver / Community) | Nameplate tier line | 🔴 |
| `link` | URL | "Visit website" inside popup | 🔴 |
| `startYear` | integer | "Collaborating since …" line | 🔴 |
| `collaborationStory` | text (markdown) | Full popup body | 🔴 |

### 3.3 Milestones

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `year` | integer | Year numeral behind the card | 🔴 |
| `month` | text (short label: Aug, Mar) | Month tag | 🔴 |
| `kind` | enum (founding / partnership / collab / growth / first) | Dot colour + kind label | 🔴 |
| `title` | text | Card title | 🔴 |
| `body` | text | Card body | 🔴 |

---

## 🎭 EVENTS section

### 4.1 Events (upcoming + past)

Powers ticket stubs, departure board, archive, detail page, home strip.

| Field | Type | What it drives | Backend |
| --- | --- | --- | --- |
| `slug` | text, unique | URL `/events/[slug]` | 🔴 |
| `title` | text | Title everywhere | 🔴 |
| `date` | ISO date | Day/month/year stamps, sort order | 🔴 |
| `year` | integer (derived from date OK) | Archive year filter | 🔴 |
| `type` | text (Workshop / Cultural Night / Talk / Film / Competition …) | Rubber stamp label | 🔴 |
| `location` | text | Location line on ticket + detail | 🔴 |
| `image` | URL | Cover (ticket back + detail hero) | 🔴 |
| `overview` | text | Short description on ticket + card | 🔴 |
| `longDescription` | text (markdown) | Full writeup on detail page | 🔴 |
| `chiefGuests[]` | string[] | Chief guest list on detail page | 🔴 |
| `gallery[]` | URL[] | Polaroid photo set on detail page | 🔴 |
| `upcoming` | boolean | Toggle between upcoming vs archive | 🔴 |
| `collab.name` | text, optional | Partner organisation name | 🔴 |
| `collab.tag` | text, optional | "Co-presented with", "Hosted by" | 🔴 |
| `collab.link` | URL, optional | Partner website | 🔴 |

---

## ⏰ Scheduling — applies to these types

The admin picks a future `publishedAt` + sets `status = 'SCHEDULED'`. Backend runs a per-minute job that flips `SCHEDULED → PUBLISHED` when the time passes. Public reads only return `PUBLISHED`.

Applies to:
- Articles ✅ (biggest need — editorial calendar)
- Newsletters ✅ (issue drops)
- Events ✅ (announce an event at a specific time)
- Recommendations ✅ (release-week pacing)

Not applicable to:
- Members, Patrons, Milestones, Resources, Untranslatable Words, Language signature packs — these aren't "published at a moment", they're reference data edited whenever.

---

## Admin dashboard — status of polish items

**Shipped (frontend only, no backend dependency):**
- Status badges (Draft / Scheduled / Published / Archived) on every list screen
- Publish-now + Unschedule quick actions in the Scheduled queue
- Markdown preview tab on long-body fields (Articles, Newsletters, Events)
- Branded delete-confirmation dialog across every CRUD screen
- Search box on every list screen

**Medium priority (post-launch, needs decisions / backend hooks):**
- Autosave + draft versioning (needs backend revision history)
- Analytics / traffic charts (needs analytics source — Vercel Analytics, Plausible, etc.)
- Public-site preview from within the dashboard (needs draft-render route on frontend + a preview-token endpoint on backend)

---

## Summary of backend asks (permission required before anything new is built)

1. 🟡 **Fill in `ArticleAdminController`** (POST / PUT / DELETE / list) — unblocks §2.1 Articles immediately.
2. 🟡 **Add `SCHEDULED` enum value + `@Scheduled` job** — unblocks the Scheduling section.
3. 🟡 **Add `cornerOfTheWeek` column on articles** — one-line migration.
4. 🔴 **New module: Newsletter** (with embedded `quiz` JSON) — §2.2.
5. 🔴 **New module: Event** (with `gallery[]`, `chiefGuests[]`, optional `collab`) — §4.
6. 🔴 **New module: Patron** — §3.2.
7. 🔴 **New module: Milestone** — §3.3.
8. 🔴 **Extend Person OR new Member module** — needs `designation`, `department`, `tenure`, `year`, `signature` — §3.1.
9. 🔴 **New module: UntranslatableWord** — §1.1.
10. 🔴 **New module: LanguageResource** — §1.2.
11. 🔴 **New module: LanguageRecommendation** (food / places / music / movies variants) — §1.3.
12. 🔴 **Image upload path** — either `POST /api/admin/uploads` or Cloudinary direct (decision).
13. 🔴 **Auth + admin_users + role check** — gates all the above writes.

(§1.4 per-language signature pack is deliberately out of scope — kept static in the frontend.)

Nothing in this list has been introduced on the backend side without permission. The list is complete per what the frontend currently renders — if we agree to drop any section (e.g. "don't need per-language signature pack editable, we'll hardcode it"), that item comes off the list instead.
