# FLC Website — Backend Hand-off

Everything the backend needs to build so the frontend can go dynamic.
Two frontend consumers: the **public site** (GET only) and the **admin dashboard** (full CRUD with auth).

---

## 1. Shared conventions

| Concern | Decision |
| --- | --- |
| Base URL | One env var: `NEXT_PUBLIC_API_URL`. Frontend never hardcodes a domain. |
| Protocol | REST + JSON |
| Dates | ISO 8601 strings (`2026-11-02T10:30:00Z`). No local formats. |
| IDs | String (UUID or slug). Each resource also has a `slug` where the frontend uses pretty URLs. |
| Paths | **Public reads:** `/api/public/<resource>`. **Admin writes:** `/api/admin/<resource>`. (Locked in Phase 0.) |
| Lists | Admin list endpoints return Spring `Page<T>` (`{ content, totalElements, totalPages, number, size }`). Frontend unwraps `content`. |
| Pagination | `?pageNumber=0&pageSize=20` (Spring defaults). Default pageNumber=0, pageSize=20. |
| Sorting | `?sort=recent` (default newest first by `publishedAt` or `date`) and `?sort=priority` for admin-pinned (see Article). |
| Filtering | `?status=upcoming` / `?status=past` for events; `?language=french` for language-scoped resources & recommendations. |
| Errors | `{ "error": "message" }` with correct HTTP status (400 / 401 / 403 / 404 / 500). |
| Auth | Public GETs — no auth needed. Admin writes require an `Authorization: Basic <base64(email:password)>` header. (HTTP Basic chosen for launch; JWT migration is post-launch.) |
| CORS | Must allow the frontend's deployed origin + `http://localhost:3000` for dev. |
| Image uploads | Admin dashboard uploads images; API stores them and returns a public URL. The public frontend only receives the final URL — it never uploads. |
| File uploads | Same as images for PDFs (newsletters) and QR images (events). |

---

## 2. Content types (schemas)

All field names are camelCase. `?` = optional. Everything else is required unless noted.

### 2.1 Article

Used for both main editorial posts and recommendation tiles.

```ts
{
  id: string
  slug: string                  // URL segment: /editorial/[slug]
  title: string
  kicker?: string               // short tagline above the title
  category: string              // e.g. "Essay", "Review", "Interview", "Dispatch"
  genre?: string                // optional sub-tag
  author: string                // display name
  authorRating?: number         // optional 1–5 star rating (used on recommendation tiles only)
  coverImage: string            // uploaded image URL
  publishedAt: string           // ISO date
  body: string                  // markdown
  tags: string[]
  priority?: number             // admin-pinning: higher number ranks first. default null
  isRecommendation?: boolean    // true → appears in the VinylWall recommendations grid
  recKind?: 'book' | 'film' | 'album' | 'other'   // only if isRecommendation
}
```

### 2.2 Newsletter

```ts
{
  id: string
  slug: string                  // URL: /editorial/newsletter/[slug]
  issueNumber: number
  volume?: string               // e.g. "VIII"
  title: string
  coverImage: string
  country: string               // e.g. "France" — drives confetti palette & flag
  countryCode: string           // ISO 3166-1 alpha-2 (e.g. "FR") — used for flag SVG
  publishedAt: string
  pdfUrl?: string               // optional PDF of the newsletter
  body?: string                 // optional in-page content (markdown)
  quiz: Quiz                    // see below — embedded, not a separate endpoint
}
```

### 2.3 Quiz (embedded in Newsletter)

Number of questions is NOT fixed. Admin adds as many as they want.

```ts
{
  questions: QuizQuestion[]     // length can be anything ≥ 1
}

QuizQuestion {
  id: string
  prompt: string
  options: string[]             // 2–6 options
  correctIndex: number          // 0-based index into options
  explanation?: string          // shown after answer
}
```

Scoring and confetti are handled on the frontend using `country` + the per-question result (`correctIndex` vs. user's pick).

### 2.4 UntranslatableWord

For the "Words that don't translate" marquee on `/languages`.

```ts
{
  id: string
  word: string
  language: string              // display name: "Japanese", "Portuguese", etc.
  translation: string           // the untranslatable meaning
  pronunciation: string         // phonetic approximation, e.g. "tsoon-DOH-koo"
}
```

### 2.5 LanguageResource

For the resource library on each `/languages/[slug]` page.

```ts
{
  id: string
  language: 'spanish' | 'french' | 'japanese' | 'german' | 'italian'
  type: 'video' | 'article' | 'podcast' | 'pdf' | 'exercise' | 'app' | 'other'
  title: string
  description: string
  url: string                   // the hyperlink
  addedAt: string               // ISO date — sort by newest
}
```

### 2.6 LanguageRecommendation

For the recommendations block on each language sub-page.

```ts
{
  id: string
  language: 'spanish' | 'french' | 'japanese' | 'german' | 'italian'
  category: 'movie' | 'food' | 'music' | 'place' | 'book' | 'show' | 'other'
  title: string
  description: string
  image?: string                // optional cover
}
```

### 2.7 Milestone

For the DecadeScrubber on `/community`.

```ts
{
  id: string
  year: number                  // e.g. 2024
  month: string                 // e.g. "Oct"
  kind: 'founding' | 'partnership' | 'collab' | 'growth' | 'first'
  title: string
  body: string
}
```

Return sorted ascending by `year` + `month`.

### 2.8 Member (roster)

For the Signature Wall and the Yearbook Collage.

```ts
{
  id: string
  name: string
  designation: string           // "President", "Vice President", "Member", etc.
  department: string
  year: number                  // graduating year, or roster year
  image: string                 // headshot URL
  signature?: string            // uploaded signature image URL
}
```

### 2.9 Patron (sponsor)

For the Plinth Gallery on `/community`. Each patron has a popup — see page mapping.

```ts
{
  id: string
  name: string
  logo: string                  // uploaded image URL
  website?: string
  collaborationStory: string    // the body shown in the frontend popup
  startYear: number             // "collaborating since YYYY"
}
```

### 2.10 Event

Shared between upcoming (Ticket Stubs) and past (Rubber Stamp Archive) + detail page.

```ts
{
  id: string
  slug: string                  // URL: /events/[id] uses the id OR slug — pick one
  title: string
  shortDescription: string      // one-line, used on tickets & departure board
  overview: string              // full write-up for the detail page (markdown)
  date: string                  // ISO datetime of the event
  status: 'upcoming' | 'past'   // backend can derive from date, but exposing explicitly is fine
  coverImage: string            // used as ticket background + hover reveal on home
  qrImage?: string              // admin uploads the QR as an image (future: generated from URL)
  gallery: string[]             // image URLs — populated after the event happens
  collab?: {                    // in-collaboration-with (single org for now)
    name: string
    logo: string
    tag?: string                // e.g. "Alliance Française", "Japan Foundation"
    link?: string
  }
}
```

---

## 3. Endpoints

Only GETs listed below — those are what the frontend consumes.
POST / PUT / DELETE are the admin dashboard's concern.

| Method | URL | Returns |
| --- | --- | --- |
| GET | `/api/articles?sort=recent&limit=4` | Articles, newest first (home strip + /editorial shelf) |
| GET | `/api/articles?sort=priority` | Articles with admin-pinned priority first, then by date |
| GET | `/api/articles/:slug` | One article |
| GET | `/api/articles?isRecommendation=true` | Recommendation tiles (VinylWall) |
| GET | `/api/newsletters` | Newsletter list for the editorial section |
| GET | `/api/newsletters/:slug` | One newsletter, with embedded quiz |
| GET | `/api/untranslatable-words` | All marquee words |
| GET | `/api/language-resources?language=french` | Resources for one language |
| GET | `/api/language-recommendations?language=french` | Recommendations for one language |
| GET | `/api/milestones` | All milestones, ascending by year/month |
| GET | `/api/members?year=2026` | Roster for a year (also used to fill the collage) |
| GET | `/api/patrons` | All patrons |
| GET | `/api/events?status=upcoming` | Upcoming events (home strip + tickets) |
| GET | `/api/events?status=past` | Past events (archive) |
| GET | `/api/events/:id` | One event (detail page + gallery) |

---

## 4. Page-by-page mapping

Which page uses which endpoint and how.

### Home `/`
- **Editorial strip** → `GET /api/articles?sort=priority&limit=4`
  Pulls same table as the main editorial page. Admin's `priority` flag pushes an article to the front regardless of date.
- **Events strip** → `GET /api/events?status=upcoming&limit=4`
  Hover state reveals `coverImage` as background.

### `/languages` (main)
- **Untranslatable Marquee** → `GET /api/untranslatable-words`

### `/languages/[slug]` — Japanese / French / Spanish / German / Italian
- **Resource Library** → `GET /api/language-resources?language={slug}`
- **Recommendations** → `GET /api/language-recommendations?language={slug}`
- (Hero copy, culture clock, pullquote, signature module — stay hardcoded.)

### `/editorial` (main)
- **Volume Spines shelf** → `GET /api/articles?sort=recent&limit=16` (shelf shows latest N titles)
- **Articles grid** → `GET /api/articles?sort=recent`
- **VinylWall recommendations** → `GET /api/articles?isRecommendation=true&limit=4`

### `/editorial/[slug]` (article detail)
- → `GET /api/articles/:slug`
- Renders title, cover, author, date, markdown body

### `/editorial/newsletter/[slug]`
- → `GET /api/newsletters/:slug`
- The embedded quiz powers the on-page interactive quiz
- Confetti color is derived from `country` on the frontend (no backend work needed)

### `/community`
- **Yearbook Collage** → `GET /api/members` (frontend groups by year, each image unique in collage)
- **Milestone scroller** → `GET /api/milestones`
- **Signature Wall / roster** → `GET /api/members?year={current}`
- **Plinth Gallery (patrons)** → `GET /api/patrons`
  **Click on a patron → opens an in-page popup with `collaborationStory` and `startYear`. No redirect.** (Frontend will build the popup overlay; backend just needs to return those fields.)

### `/events`
- **Departure Board hero** → `GET /api/events?status=upcoming&limit=1` (latest/next event)
- **Ticket Stubs** → `GET /api/events?status=upcoming`
- **Rubber Stamp Archive** → `GET /api/events?status=past`

### `/events/[id]`
- → `GET /api/events/:id`
- Renders cover, overview (markdown), date, collab card, gallery grid

---

## 5. Admin dashboard — what it must support

For each content type above, the dashboard needs standard CRUD:

- **Create** — form matching the schema fields
- **Read / list** — paginated table
- **Update** — edit any field
- **Delete** — with confirm
- **Image upload** — any field marked as an image URL in the schemas must accept a file upload from the admin; the API stores it and returns the URL that gets written to the record

### Special admin behaviors

| Type | Extra |
| --- | --- |
| Article | `priority` numeric field — admin sets to pin. `isRecommendation` toggle + `recKind` dropdown. |
| Newsletter | Full quiz editor: add/remove/reorder questions, set `correctIndex`, variable count. |
| Event | Upload cover + gallery (multi-upload). Upload QR as an image file. Toggle status or auto-derive from `date`. |
| Patron | Upload logo. Write `collaborationStory` as markdown or plain text. |
| Member | Upload headshot + signature image separately. |

---

## 6. File upload flow (for the admin, not the frontend)

1. Admin picks a file in the dashboard.
2. Dashboard POSTs to a backend upload endpoint (e.g. `POST /api/uploads`).
3. Backend stores the file (S3 / Cloudinary / local disk) and returns `{ url: "https://..." }`.
4. Dashboard saves that URL into the record's image/logo/signature/qrImage field.
5. Frontend reads the URL and renders it directly. **The frontend never uploads anything.**

Note: `next.config.ts` already allows `images.unsplash.com` and `res.cloudinary.com`. If the backend serves images from a different host, add it to `remotePatterns`.

---

## 9. Admin authentication & RBAC

The admin dashboard lives at `/admin` on the frontend, URL not linked from the public site, blocked in `robots.txt`.
Every admin write must be gated by both a valid JWT and a role check.

### 9.1 AdminUser schema

```ts
{
  id: string
  email: string
  name?: string
  role: 'admin' | 'editorial' | 'events' | 'community' | 'languages'
  createdAt: string
  lastLoginAt?: string
}
```

Only **one `admin`** account exists at a time (the super-admin). Everyone else is scoped to one section.

### 9.2 Role → permission matrix

| Role         | Can CRUD                                                              |
| ------------ | --------------------------------------------------------------------- |
| `admin`      | Everything (all sections + user management)                           |
| `editorial`  | Articles, Newsletters, Recommendations (recommendations = articles with `isRecommendation=true`) |
| `events`     | Events (upcoming, past, galleries)                                    |
| `community`  | Members, Patrons, Milestones                                          |
| `languages`  | Untranslatable Words, Language Resources, Language Recommendations    |

Server-side enforcement: every POST/PUT/DELETE on a resource must verify the caller's `role` against this matrix. Return `403` if the role doesn't match.

### 9.3 Auth endpoints

| Method | URL | Body / Behavior |
| --- | --- | --- |
| POST | `/api/auth/login` | `{ email, password }` → `{ token, user }`. `token` is a JWT. Set as httpOnly, Secure, SameSite=Lax cookie named `flc_admin_token`. Also return in body for optional Bearer usage. |
| POST | `/api/auth/logout` | Clears the cookie. Returns `204`. |
| GET  | `/api/auth/me` | Returns `{ user }` for the current session, or `401` if unauthenticated. The dashboard calls this on every page load to confirm the session is still alive. |
| POST | `/api/auth/change-password` | `{ currentPassword, newPassword }` — authenticated. |

JWT contents: `{ sub: userId, email, role, iat, exp }`. 24-hour expiry. Backend rotates signing secret periodically.

### 9.4 Admin write endpoints (CRUD)

For every content type in §2, expose the full CRUD set:

| Method | URL | Who can call |
| --- | --- | --- |
| GET    | `/api/<resource>?all=true` | Role with read access — returns ALL records incl. drafts/unpublished. Public GET returns only published/live. |
| POST   | `/api/<resource>` | Role with write access — create |
| PUT    | `/api/<resource>/:id` | Role with write access — update |
| DELETE | `/api/<resource>/:id` | Role with write access — delete |

Where `<resource>` is `articles`, `newsletters`, `events`, `members`, `patrons`, `milestones`, `untranslatable-words`, `language-resources`, `language-recommendations`.

### 9.5 Upload endpoint

```
POST /api/uploads
Content-Type: multipart/form-data
Authorization: Bearer <jwt>

Body: file (single file, max 10 MB for images, 25 MB for PDFs)

Returns: { url: "https://cdn.example.com/abc123.jpg", filename: "abc123.jpg", size: 123456 }
```

Separate endpoint for QR images is fine, or reuse `/api/uploads` with a `?purpose=qr` hint.

### 9.6 User management (admin role only)

| Method | URL |
| --- | --- |
| GET    | `/api/admin/users` |
| POST   | `/api/admin/users` — create a scoped editor (email, role, temp password) |
| PUT    | `/api/admin/users/:id` — change role, reset password |
| DELETE | `/api/admin/users/:id` |

Only the super-admin can hit these. Return `403` for any other role.

### 9.7 Dashboard home stats

```
GET /api/admin/stats
Authorization: Bearer <jwt>

Returns (fields scoped to what the caller's role can see):
{
  counts: {
    articles: number,
    newsletters: number,
    events: { upcoming: number, past: number },
    members: number,
    patrons: number,
    milestones: number,
    untranslatableWords: number,
    languageResources: number,
    languageRecommendations: number
  },
  recentEdits: Array<{
    id: string,
    type: string,         // "article" | "newsletter" | ...
    title: string,
    editedAt: string,
    editedBy: string
  }>
}
```

The dashboard home consumes this and renders cards + a recent-edits list.

### 9.8 Integration notes — dashboard ↔ backend

Hard requirements the admin dashboard already assumes.

**CORS with credentials.** Every admin fetch is sent with `credentials: 'include'`, so the backend's CORS layer **must**:
- Set `Access-Control-Allow-Origin` to the exact frontend origin (dev: `http://localhost:3000`). Not `*` — wildcards are rejected by browsers when credentials are included.
- Set `Access-Control-Allow-Credentials: true`.
- Allow headers `Content-Type, Authorization`.
- Allow methods `GET, POST, PUT, DELETE, OPTIONS`.
- Respond `204` to `OPTIONS` preflight.

**Dual auth.** The dashboard stores the returned JWT in `sessionStorage` AND relies on the httpOnly cookie. Every request sends both:
- `Authorization: Bearer <jwt>` header
- The `flc_admin_token` cookie (set by the backend on login)
Backend's auth middleware should accept **either** — the dashboard works with cookie-only too, but the Bearer header is required for cross-origin uploads.

**Resource paths used by the dashboard (plural, kebab-case):**
`articles`, `newsletters`, `events`, `members`, `patrons`, `milestones`, `untranslatable-words`, `language-resources`, `language-recommendations`.

**Query params the dashboard sends on list endpoints:**
- `?all=true` — admin wants drafts + published (public GETs omit this).
- `?isRecommendation=true` or `?isRecommendation=false` — splits articles into editorial vs. recommendation tiles.
- `?language=<slug>` — filters language resources and recommendations by language.

**Upload payload shape.** `POST /api/uploads` body is `multipart/form-data` with:
- field `file` — the file
- field `purpose` — optional tag (`qr`, `logo`, `signature`). Backend can use it to route storage or ignore it.

Return `{ url: string, filename: string, size: number }`. Max sizes: 10 MB image, 25 MB PDF. Reject anything else with 413.

**Role strings must match exactly.** The dashboard sidebar filters by `user.role` and expects one of:
`admin` | `editorial` | `events` | `community` | `languages`. No capitalization, no suffixes.

**Stats scoping.** `GET /api/admin/stats` should return only the counts the caller's role is allowed to see — e.g. an `editorial` editor's response should omit `events`, `members`, etc. The dashboard renders whichever fields are present, so leaving irrelevant fields out is the right behavior.

**Error shape.** `{ "error": "message" }` with the correct status code. The dashboard shows the `message` verbatim to the admin, so write it for humans.

**Dates.** The dashboard submits:
- plain `YYYY-MM-DD` for date-only fields (article `publishedAt`, resource `addedAt`, …)
- `YYYY-MM-DDTHH:mm` for datetime fields (`event.date`)
Accept either and normalize to ISO 8601 in storage + responses.

**Mock mode (dev only).** When `NEXT_PUBLIC_API_URL` is empty, the frontend intercepts `login` / `me` and returns a dev super-admin (`admin@flc.local` / `admin1234`). Setting the env var to the real/staging API URL automatically disables the mock — no code change needed at cutover.

---

## 7. What the frontend will change

Minimal. One file:

```ts
// src/lib/data.ts
// Before:
import articles from '@/data/articles.json'
export function getArticles() { return articles }

// After:
export async function getArticles() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles?sort=priority`, {
    next: { revalidate: 300 }  // revalidate every 5 min — Next.js handles caching
  })
  if (!res.ok) throw new Error('Failed to load articles')
  return res.json()
}
```

Same pattern for each content type. Pages are already async Server Components, so no component rewrites are needed.

---

## 8. Order of work

1. Agree on schemas (this doc) — one review pass, backend flags anything they want to rename.
2. Backend stands up staging API with 2–3 seeded records per type.
3. Backend shares staging base URL.
4. Frontend swaps `src/lib/data.ts` to fetch from staging behind the env var.
5. Walk through every page against staging data; fix any field mismatches.
6. Backend builds admin dashboard (independent track — frontend doesn't touch it).
7. Point frontend's `NEXT_PUBLIC_API_URL` at production on cutover day.
