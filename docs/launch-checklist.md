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

## Phase 4 — Public site data wiring (IN PROGRESS)

### Infrastructure ✅

- [x] [F] `src/lib/publicApi.ts` — server-only fetcher with `next: { revalidate: 300 }` cache, DTOs mirroring Public*ResponseDTO shapes, graceful empty fallback when `NEXT_PUBLIC_API_URL` is unset or the backend is unreachable

### Pages wired to backend ✅ (6 of 11)

| Page | Helper(s) | Live-verified |
|---|---|---|
| `/editorial` | `fetchEditorialItems` | ✅ backend articles + Spain Issue visible |
| `/editorial/[slug]` | `fetchEditorialItem` + `generateStaticParams` from live slugs | ✅ |
| `/editorial/newsletter/[slug]` | same | ✅ |
| `/community` | `fetchRoster` + `fetchPatrons` + `fetchMilestones` | ✅ Jane Doe + Alliance Francaise + FLC founded visible |
| `/events` | `fetchUpcoming` + `fetchPast` + `fetchPastYears` | ✅ Polyglot Panel 2026 visible |
| `/events/[id]` | `fetchEvent` + `fetchRelated` + `fetchAllEvents` for static params | ✅ |

### Pages still on hardcoded data (5 remaining)

- [ ] [F] `/languages` — currently imports `getLanguages` from `src/lib/data.ts`. Wire to `fetchUntranslatableWords` + static per-language metadata hybrid, OR keep static for the list view (languages themselves are a closed set: Spanish, French, Japanese, German, Italian) and only wire the detail page.
- [ ] [F] `/languages/[slug]` — combines per-language static content (heritage, hook, quirk, exams, signature pack from `LANG_PAGE_CONTENT`) with resources + recommendations. **Plan:** keep the static chapters (no backend model for them), swap `LangResourceLibrary` to `fetchLanguageResources(slug)` and `LangRecommendations` to `fetchLanguageRecommendations(slug)`.
- [ ] [F] `/` (homepage) — uses `src/lib/data.ts` helpers: `getLanguages`, `getArticles`, `getMembers`, `getEvents`, `getAbout`. Articles / members / events now have backend equivalents (use `publicApi.ts` fetchers). Languages + about remain static. Needs page-level rewrite since `data.ts` shapes differ from backend DTOs.
- [ ] [F] `/timeline` — uses `src/lib/data.ts getTimeline`. Adapter can map `fetchMilestones()` to the timeline entry shape.
- [ ] [F] `/events/[id]/gallery` — uses `src/lib/data.ts getGalleryByEventId`. Since gallery URLs now live on `events.gallery` (JSONB array), derive from `fetchEvent(slug).gallery` instead of a separate galleries table.

### Verification

- [ ] [J] Verify dark/light theme on every page after wiring
- [ ] [J] Verify mobile viewport on every page after wiring

**Exit criterion for Phase 4:** the public site renders live content from the backend on every page.

---

## Phase 5 — Production hosting

### Infrastructure

- [ ] [J] Confirm the Render backend URL from the backend owner and record it in this doc
- [ ] [J] Register and configure the production domain
- [ ] [B] Provision a managed PostgreSQL instance for production (the Render free Postgres expires after 90 days — upgrade before launch)
- [ ] [B] Run migrations against the production database
- [ ] [B] Configure backend env vars: `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `ALLOWED_ORIGINS` (production frontend host + any staging hosts)
- [ ] [B] Attach the backend to a subdomain (for example, `api.<domain>`) with SSL
- [ ] [F] Resolve Vercel deployment:
  - Current `foreign-language-club.vercel.app` runs stale `main` from before admin dashboard
  - Options: reconnect GitHub integration (owner required), or import `F-L-C/flc-website` as a new Vercel project. Vercel Hobby (free) requires the repo to be public — either make the repo public or use a different host.
- [ ] [F] Configure frontend env vars on the chosen host: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`, `NEXT_PUBLIC_CLOUDINARY_FOLDER`, `ADMIN_UNLOCK_SECRET`
- [ ] [F] Attach the apex domain with SSL

### Pre-launch verification (run end-to-end against production)

- [ ] [J] Deploy backend + point frontend `NEXT_PUBLIC_API_URL` at production backend (carried from Phase 1)
- [ ] [J] Public homepage loads with live data
- [ ] [J] `/admin` returns 404 for unauthenticated visitors (knock-knock gate verified)
- [ ] [J] `/admin?unlock=<secret>` routes to the login page as expected
- [ ] [J] Super administrator login succeeds; all sections accessible
- [ ] [J] Each section editor can access only their section
- [ ] [J] Create, edit, and delete one record of each content type; verify propagation to the public site (carries the Phase 1 integration smoke)
- [ ] [J] Schedule an article two minutes in the future; verify automatic publication on production
- [ ] [J] `robots.txt` blocks `/admin` on production
- [ ] [J] Repository and live build contain no AI or third-party-tool attribution

**Exit criterion for Phase 5:** production launch.

---

## Post-launch backlog (non-blocking)

- [ ] [B] Fix `V5_attach_updated_at_triggers.sql` filename typo (single underscore) so the `set_updated_at` trigger function actually gets created; replace services' manual `setUpdatedAt(now())` with the trigger
- [ ] [B] Unify error response shape — `utility/GlobalExceptionHandler` returns `{errorMessage, errorCode}` while `exceptions/AdminApiExceptionHandler` returns `{error}`. Pick one and consolidate
- [ ] [B] Migrate authentication from HTTP Basic to JWT with httpOnly cookie
- [ ] [J] Admin dashboard statistics endpoint and recent-edits log
- [ ] [B] Audit log table (who edited what, when)
- [ ] [F] Search and filter controls on list screens
- [ ] [F] Resolve remaining lint warnings
- [ ] [F] Autosave / draft versioning for long-form editors
- [ ] [F] Analytics / traffic charts in the dashboard
- [ ] [F] Public-site preview from within the dashboard
