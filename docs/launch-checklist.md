# FLC Website — Launch Checklist

A phased, ordered execution plan taking the project from the current state to a production launch on the FLC domain. Items at the same depth in the same phase may be executed in parallel; phases are sequential.

**Legend**

| Icon | Owner |
| --- | --- |
| [B] | Backend |
| [F] | Frontend |
| [J] | Joint — backend and frontend together |

---

## Phase 0 — Contract alignment ✅ COMPLETE

Decisions as of Phase 0 sign-off:

- ✅ Admin resource path prefix: **`/api/admin/<resource>`**
- ✅ Public resource path prefix: **`/api/public/<resource>`**
- ✅ Pagination parameters: **`pageNumber` + `pageSize`** (Spring defaults)
- ✅ List envelope: **Spring `Page<T>`** (frontend unwraps `content`)
- ✅ Authentication for launch: **HTTP Basic** — `Authorization: Basic base64(email:password)`. JWT migration is post-launch.
- ✅ Article missing fields (`kicker`, `genre`, `authorRating`, `priority`, `isRecommendation`, `recKind`): **added as real columns on the `articles` table** (V8 migration)
- ✅ Remaining 8 content types: **each delivered as a dedicated table** (V10-V17), no `meta JSONB` shortcut
- ✅ Image uploads: **Cloudinary direct** (`flc_unsigned` preset on cloud `xldcntfp`). Backend `POST /api/admin/uploads` kept as inactive fallback.
- ✅ [J] 8-type delivery order agreed: Editorial → Languages → Community → Events

---

## Phase 1 — Foundation and the Editorial section ✅ COMPLETE (admin side)

### Backend ✅

- [x] [B] `admin_users` table (V6 migration)
- [x] [B] Super-administrator seeded (`AdminUserSeeder` — `admin@flc.local` / `admin1234` on dev profile)
- [x] [B] `AuthController`: `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`, `POST /auth/change-password`
- [x] [B] CORS: `ALLOWED_ORIGINS` env var accepts a comma-separated list
- [x] [B] `ArticleAdminController` full CRUD at `/api/admin/articles`
- [x] [B] RBAC on article writes: `@PreAuthorize("hasAnyRole('admin','editorial')")`
- [x] [B] ~~Migration: add `meta JSONB` column to articles~~ — **superseded by Phase 0**: real columns in V8 instead
- [x] [B] `SCHEDULED` status added to article status enum (V7)
- [x] [B] Scheduled job every 60s: `ArticleScheduledPublisher`
- [x] [B] Cloudinary preset created and shared (cloud=`xldcntfp`, preset=`flc_unsigned`)

### Frontend ✅

- [x] [F] `api.ts` sends `pageNumber`/`pageSize`, unwraps `Page<T>.content`
- [x] [F] `Authorization: Basic` on authenticated requests
- [x] [F] `ImageUpload.tsx` + `MultiImageUpload.tsx` post directly to Cloudinary (unsigned preset)
- [x] [F] Admin paths `/api/admin/<resource>`; public paths `/api/public/<resource>`
- [x] [F] Schedule `datetime-local` control + `reconcileStatus` auto-promotes to `SCHEDULED` when in future
- [x] [F] 403 handler page at `/admin/forbidden`

### Integration

- [x] [J] Smoke test — super administrator logs in, creates an article, publishes it, backend persists and serves it at `/api/public/articles/{slug}` *(ran locally against WSL backend)*
- [x] [J] Smoke test — schedule an article two minutes in the future; `@Scheduled` promotes it within 60s *(ran locally)*
- [x] [J] Smoke test — upload an image via Cloudinary from the article form; URL persists on backend and image resolves *(ran locally)*
- **→ Moved to Phase 5:** [J] Deploy the backend to staging + point frontend `NEXT_PUBLIC_API_URL` at it. The backend has been deployed to Render by the backend owner, but the URL has not been shared and the frontend is not wired to it yet. Staging smoke tests against the Render URL will run in Phase 5 production verification.
- **→ Moved to Phase 4:** verify newly-published articles **render on the public editorial page**. The backend serves them correctly; the public page at `/editorial/[slug]` still reads hardcoded content from `src/lib/editorialContent.ts`. Wiring public pages to the API is Phase 4 scope.

**Exit criterion for Phase 1:** admin side of the Editorial section is end-to-end functional. ✅ **MET** (public-render check deferred to Phase 4 as noted above).

---

## Phase 2 — Remaining content types ✅ COMPLETE

Executed as a repeating per-type cycle. All 8 types delivered with dedicated tables (no `meta JSONB`).

### For each content type (template)

- [x] [J] Decided: dedicated table (uniform across all 8)
- [x] [B] Entity, migration, repository
- [x] [B] Admin controller (full CRUD)
- [x] [B] Public controller (read-only)
- [x] [B] RBAC — writes permitted for `admin` and the owning section role
- [x] [F] Dashboard resource paths match the backend endpoints
- [x] [J] Smoke test end-to-end (ran locally per PR)

### Content types shipped

| # | Section / Type | Migration | PR | Status |
|---|---|---|---|---|
| 1 | Editorial / Newsletter | V10 | #6 | ✅ |
| 2 | Editorial / Recommendation | V8 (reuses `articles` with `isRecommendation=true`) | — | ✅ (Phase 1) |
| 3 | Languages / Untranslatable Word | V11 | #7 | ✅ |
| 4 | Languages / Resource | V12 | #8 | ✅ |
| 5 | Languages / Recommendation | V13 | #9 | ✅ |
| 6 | Community / Member | V14 | #10 | ✅ |
| 7 | Community / Patron | V15 | #11 | ✅ |
| 8 | Community / Milestone | V16 | #12 | ✅ |
| 9 | Events / Event | V17 | #13 | ✅ |

Plus the Article table itself (V3/V8) = **10 content types** editable.

Scheduled publishers: Article, Newsletter, Event (3, matching spec).

**Exit criterion for Phase 2:** all ten content types editable through the dashboard. ✅ **MET**.

---

## Phase 3 — User and role management ✅ COMPLETE

- [x] [B] `/api/admin/users` endpoints: `GET` list, `POST` create, `PUT` update, `DELETE`. Super-admin only (`@PreAuthorize("hasRole('admin')")`); 403 otherwise. Shipped in Phase 1.
- [x] [F] Sidebar hides sections the signed-in user's role cannot access. `Sidebar.tsx` filters groups via `visibleSections(user.role)` from `src/lib/admin/roles.ts`; non-admin sees only their own section.
- [x] [J] Super administrator created one account for each section: editorial, events, community, languages
- [x] [J] Role isolation verified end-to-end against local backend:
  - `editorial@flc.local` can `GET/POST /api/admin/articles` → 200; `POST /api/admin/members` → 403
  - `community@flc.local` can `GET /api/admin/members` → 200; `POST /api/admin/articles` → 403
  - `editorial@flc.local` on `/api/admin/users` → 403; `admin@flc.local` on same → 200

### Dev accounts (local Postgres only — rotate before production)

| Role | Email | Dev password |
|---|---|---|
| admin | `admin@flc.local` | `admin1234` |
| editorial | `editorial@flc.local` | `editorial123` |
| events | `events@flc.local` | `events123` |
| community | `community@flc.local` | `community123` |
| languages | `languages@flc.local` | `languages123` |

Rotation path for production: `POST /auth/change-password` after first login (endpoint already implemented).

**Exit criterion for Phase 3:** every section has an assigned editor and the role model is enforced server-side and visible in the UI. ✅ **MET**.

---

## Phase 4 — Public site data wiring ✅ COMPLETE (wiring)

### Infrastructure ✅

- [x] [F] `src/lib/publicApi.ts` — server-only fetcher with `next: { revalidate: 300 }` cache, DTOs mirroring Public*ResponseDTO shapes, graceful empty fallback when `NEXT_PUBLIC_API_URL` is unset or the backend is unreachable
- [x] [F] `/public/placeholder-cover.svg` + `imageOrPlaceholder()` — every adapter uses it so no `<img src="">` warning

### All 11 public pages wired ✅ (verified against local backend)

| Page | Helper(s) | Live-verified |
|---|---|---|
| `/` (homepage) | `fetchArticles` + `fetchEvents` + `fetchMembers`; static `getLanguages` + `getAbout` | ✅ Jane Doe, Mickey Mouse, Polyglot Panel, articles all visible |
| `/editorial` | `fetchEditorialItems` + auto-promote top-2 newest articles into the EditorsDesk hero | ✅ backend articles + Spain Issue + EditorsDesk cards visible |
| `/editorial/[slug]` | `fetchEditorialItem` + `generateStaticParams` from live slugs | ✅ |
| `/editorial/newsletter/[slug]` | same | ✅ |
| `/community` | `fetchRoster` + `fetchPatrons` + `fetchMilestones` | ✅ Jane Doe + Alliance Francaise + FLC founded visible |
| `/languages` | static closed set + backend `fetchUntranslatableWords` for the marquee | ✅ Saudade visible in marquee |
| `/languages/[slug]` | static chapters + backend `fetchLanguageResources(slug)` and `fetchLanguageRecommendations(slug)` | ✅ `Amelie` visible on `/languages/french`; all 7 resource filters populated for every language |
| `/events` | `fetchUpcoming` + `fetchPast` + `fetchPastYears` | ✅ Polyglot Panel 2026 visible |
| `/events/[id]` | `fetchEvent` + `fetchRelated` + `fetchAllEvents` for static params | ✅ |
| `/events/[id]/gallery` | reads `event.gallery` JSONB from `fetchEvent` | ✅ 200 |
| `/timeline` | adapter from backend `fetchMilestones` → TimelineEntry | ✅ FLC founded visible |

### Admin dashboard

- [x] [B] `/api/admin/stats` endpoint — counts + recent edits (PR #14 on flcServer)
- [x] [F] Dashboard home consumes it (composite key fix on recent edits)
- [x] [B] `/api/admin/persons` CRUD (PR #15) — powers the Author picker
- [x] [F] AuthorPicker on ArticleForm — dropdown of existing persons + inline "+ Add new"
- [x] [B] `language_resources.type` extended with `book` + `film` (PR #16) so all 7 LangResourceLibrary filters have content
- [x] [B] `isRecommendation` + `recKind` exposed on `PublicArticleResponseDTO` and `PublicArticlesSummaryResponseDTO` (PR #17) — public `/api/public/articles` now distinguishes recommendations from regular articles; verified locally returns the fields
- [x] [F] `/editorial/articles` and `/editorial/recommendations` archive pages — the "N more in the archive →" links in EditorialIndex and VinylWall now resolve (previously 404)
- [x] [F] French jukebox plays 30-sec previews inline via iTunes Search API (replaced the broken YouTube embed on `/languages/french`)
- [x] [F] YearbookHero on `/community` — loupe cursor + "hold your cursor" copy removed; signatures auto-generated from member name instead of admin-upload

### Seed script

- [x] [J] `scripts/seed-languages.mjs` — idempotent seeder for the Languages section (10 words, ~46 real-link resources across every kind, ~60 food/places/music/movie recommendations). Documented in `scripts/README.md`. Runs against prod with `FLC_API=... FLC_EMAIL=... FLC_PASSWORD=... node scripts/seed-languages.mjs`

### Verification (remaining)

- [ ] [J] Verify dark/light theme on every page
- [ ] [J] Verify mobile viewport on every page
- [ ] [F] Data: no article is flagged `isRecommendation=true` in the DB yet — VinylWall and `/editorial/recommendations` will stay empty until an admin flips the toggle on the Article form. The wiring is in place end-to-end.

**Exit criterion for Phase 4:** the public site renders live content from the backend on every page. ✅ **MET** (viewport + theme sweeps remain).

---

## Phase 5 — Production hosting (CURRENT)

### Infrastructure

**Backend** (backend owner's deck):
- [ ] [B] Redeploy flcServer `main` to Render — current Render deploy predates PRs #14 (stats), #15 (persons), #16 (book/film types), #17 (public article rec fields)
- [ ] [J] Share the Render backend URL with the frontend owner — pending
- [ ] [B] Provision managed PostgreSQL for production (the Render free tier Postgres expires after 90 days — upgrade before launch)
- [ ] [B] Run migrations against the production database (Flyway auto-runs on Spring Boot startup)
- [ ] [B] Configure backend env vars:
  - `SPRING_PROFILES_ACTIVE=prod`
  - `DATABASE_URL` / `DATABASE_USERNAME` / `DATABASE_PASSWORD`
  - `ALLOWED_ORIGINS` = production frontend host (set after frontend host decided)
- [ ] [B] Create a real super-admin row — the dev seeder (`admin@flc.local` / `admin1234`) only runs on the `dev` profile. Options:
  - Insert directly in the prod DB: `INSERT INTO admin_users (email, name, password_hash, role, created_at, updated_at) VALUES ('<your-email>', 'Super Admin', '<bcrypt-of-password>', 'admin', NOW(), NOW());`
  - Or ship a prod-profile seeder driven by `SUPER_ADMIN_EMAIL` + `SUPER_ADMIN_PASSWORD` env vars
- [ ] [J] Share the super-admin credentials with the frontend owner (so the Vercel Hobby smoke tests can log in)
- [ ] [B] Attach the backend to `api.<domain>` with SSL (Render handles SSL automatically)

**Frontend** (your deck):
- [ ] [F] Resolve hosting:
  - Current `foreign-language-club.vercel.app` runs stale `main` from before admin dashboard
  - **Vercel Hobby (free)** requires the repo to be public → make `F-L-C/flc-website` public (defensible for a portfolio project; strip any secrets first)
  - **Netlify free** works with the private repo; new `.netlify.app` URL
  - **Cloudflare Pages** also free + private repo friendly
- [ ] [F] Deploy from `main`
- [ ] [F] Configure frontend env vars on the chosen host:
  - `NEXT_PUBLIC_API_URL` = Render URL from backend step
  - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` = `xldcntfp`
  - `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` = `flc_unsigned`
  - `NEXT_PUBLIC_CLOUDINARY_FOLDER` = `flc`
  - `ADMIN_UNLOCK_SECRET` = **non-default** (never `flc-unlock-2026-change-me` — that's visible in source)
- [ ] [F] Share the frontend URL with the backend owner for the CORS update
- [ ] [F] Attach the apex / club domain with SSL

**Post-deploy (both sides live):**
- [ ] [J] Run the seed script against prod: `FLC_API=<render-url> FLC_EMAIL=<admin> FLC_PASSWORD=<pw> node scripts/seed-languages.mjs`

### Pre-launch verification (run end-to-end against production)

- [ ] [J] Public homepage loads with live data
- [ ] [J] `/admin` returns 404 for unauthenticated visitors (knock-knock gate verified)
- [ ] [J] `/admin?unlock=<secret>` routes to the login page as expected
- [ ] [J] Super administrator login succeeds; all sections accessible
- [ ] [J] Each section editor can access only their section (smoke-tested locally, re-verify on prod)
- [ ] [J] Create, edit, and delete one record of each of the 9 content types; verify propagation to the public site
- [ ] [J] Schedule an article two minutes in the future; verify automatic publication on production
- [ ] [J] Author picker on ArticleForm — create a new person, select existing persons, submit the article (needs PR #15 live on backend)
- [ ] [J] Every Language page `/languages/<slug>` shows content in every resource filter (Book / App / Website / Podcast / YouTube / Film / Paper) — needs PR #16 live + seed script run
- [ ] [J] `robots.txt` blocks `/admin` on production
- [ ] [J] Repository and live build contain no AI or third-party-tool attribution
- [ ] [J] Flip `isRecommendation=true` on at least one article; verify `/editorial` VinylWall + `/editorial/recommendations` render it (needs PR #17 live on backend)

**Exit criterion for Phase 5:** production launch.

---

## Post-launch backlog (non-blocking)

- [ ] [B] Fix `V5_attach_updated_at_triggers.sql` filename typo (single underscore) so the `set_updated_at` trigger function actually gets created; replace services' manual `setUpdatedAt(now())` with the trigger
- [ ] [B] Unify error response shape — `utility/GlobalExceptionHandler` returns `{errorMessage, errorCode}` while `exceptions/AdminApiExceptionHandler` returns `{error}`. Pick one and consolidate
- [ ] [B] Migrate authentication from HTTP Basic to JWT with httpOnly cookie
- [ ] [B/F] Forgot-password / password-reset flow (SMTP provider + token table + 2 pages). Deferred by the owner during Phase 4 — super admin resets manually for now via the Users page.
- [ ] [B] Expose `priority` on `PublicArticleResponseDTO` so admins can explicitly pin an article to the EditorsDesk hero. Current fallback: top-2 newest articles auto-promoted.
- [ ] [B] Audit log table (who edited what, when) — needed to populate `editedBy` on `/api/admin/stats.recentEdits`
- [ ] [F] `/admin/account` page wired to the existing `POST /auth/change-password` endpoint so users can rotate their own password without the super admin
- [ ] [F] Search and filter controls on list screens
- [ ] [F] Resolve remaining 47 lint warnings (0 errors — CI passes; warnings are react-hooks/set-state-in-effect, no-img-element on dynamic URLs, unused imports)
- [ ] [F] Autosave / draft versioning for long-form editors
- [ ] [F] Analytics / traffic charts in the dashboard
- [ ] [F] Public-site preview from within the dashboard
- [ ] [F] Hide the "year" field for frontend MovieItems that were seeded from backend (currently hidden with a `year > 0` guard, which is good enough)
- [ ] [J] Evaluate the stale `feat/github-action — Google Sheets data sync` PR (flc-website#10) — pre-dates this work; close or complete.
