# FLC Project — Full status audit + phase-wise launch checklist

Audit date: 2026-11-18. Checklist runs top-to-bottom; tick as each item lands. No new concepts introduced beyond what the handoff doc and current repos already cover.

**Legend:** `[B]` backend · `[F]` frontend · `[J]` joint

---

## Current state — audit

### ✅ Frontend admin dashboard (`F-L-C/flc-website`)

- Login / logout / session restore (dev mock active until backend is live)
- Knock-knock URL gate: `/admin` returns 404 without the unlock cookie
- 403 forbidden page and section-level RBAC guard
- Sidebar filtered by `user.role`
- 10 content type CRUD screens:
  Articles · Newsletters · Recommendations · Events · Members · Patrons · Milestones · Untranslatable Words · Language Resources · Language Recommendations
- Status + schedule picker on Articles / Newsletters / Events
- Scheduled queue with Publish-now + Unschedule
- User management (list / create / edit / delete section editors)
- My-account page + change-password form
- Search box on every list screen
- Branded delete confirmation dialog
- Markdown preview on long-body fields
- Cloudinary direct-upload wiring (needs env vars to activate)
- Brand theme (ivory + teal, Cormorant + DM Sans)

### ✅ Frontend public site

- Full redesign shipped across home, /languages, /languages/[slug], /editorial, /editorial/[slug], /editorial/newsletter/[slug], /community, /events, /events/[id], /events/[id]/gallery, /timeline
- Currently reads from static placeholder files in `src/lib/*Content.ts`
- Patron popup implemented on /community (opens inline, no redirect)

### ✅ Backend (`F-L-C/flcServer`)

- Spring Boot 4 + PostgreSQL 16 + Flyway + Docker Compose infra
- CORS allowing `http://localhost:3000` with credentials (overridable via `ALLOWED_ORIGINS`)
- Entities: `Article`, `ArticleAsset`, `ArticleAuthor`, `ArticleTag`, `Asset`, `Person`, `Tag`
- Migrations V1 → V5 and dev seeds V1000 → V1003
- Public article reads: `GET /api/public/articles`, `GET /api/public/articles/{slug}`, `GET /api/public/articles/categories`

### 🔴 Backend — NOT built yet

- `ArticleAdminController` is an empty class — no POST / PUT / DELETE
- No `AuthController` — no `/auth/login`, `/auth/me`, `/auth/logout`
- No `admin_users` table, no `role` column, no server-side role enforcement
- No `SCHEDULED` enum value and no `@Scheduled` job
- No image upload endpoint
- No admin stats endpoint
- Zero of the other 8 content modules (Newsletter, Event, Member, Patron, Milestone, UntranslatableWord, LanguageResource, LanguageRecommendation)

### ⚠️ Database field gaps (vs. admin dashboard forms)

Article table missing: `kicker`, `genre`, `authorRating`, `priority`, `isRecommendation`, `recKind`, `SCHEDULED` enum value. `category` and `author` work via tags / persons junctions (different shape from dashboard form — needs mapping).

Other 9 content types: tables don't exist yet.

---

## Phase 0 — Contract alignment (one meeting, ~30 min)

- [ ] [J] Admin path prefix: `/api/admin/<resource>`
- [ ] [J] Public path prefix: `/api/public/<resource>` (already used by backend)
- [ ] [J] Pagination parameters: pick `pageNumber`/`pageSize` (Spring default) or `page`/`limit`
- [ ] [J] List envelope: Spring `Page<T>` (frontend unwraps `content`) or plain `T[]`
- [ ] [J] Auth method for launch: HTTP Basic (simple) or JWT + httpOnly cookie (more work)
- [ ] [J] Image uploads: backend `POST /api/admin/uploads` OR Cloudinary unsigned preset (no backend code)
- [ ] [J] Article field strategy: add missing columns (`kicker`, `genre`, `authorRating`, `priority`, `isRecommendation`, `recKind`) OR collapse into tags / `meta JSONB`
- [ ] [J] For the 8 missing modules: real tables OR temporary `meta JSONB` column on `articles` with a type tag

---

## Phase 1 — Auth, scheduling, Editorial section live

### Backend

- [ ] [B] Migration: add `admin_users` table (`email`, `password_hash`, `role`, `created_at`, `last_login_at`)
- [ ] [B] Seed one super-administrator row and transfer credentials to frontend owner via a secure channel
- [ ] [B] Implement `AuthController`:
  - `POST /auth/login` → returns `{ token, user }`
  - `GET /auth/me` → returns `{ user: { id, email, name, role } }`
  - `POST /auth/logout` → clears session
- [ ] [B] Extend CORS allowed origins with the production frontend host (keep localhost:3000 for dev)
- [ ] [B] Fill in `ArticleAdminController`:
  - `GET /api/admin/articles?all=true` — returns drafts + published + archived
  - `POST /api/admin/articles`
  - `PUT /api/admin/articles/{id}`
  - `DELETE /api/admin/articles/{id}`
- [ ] [B] Apply RBAC on article writes: allow `admin` + `editorial`; return `403` otherwise
- [ ] [B] Migration: extend article `status` enum with `SCHEDULED`
- [ ] [B] Add `@Scheduled` job (one-minute tick) — `UPDATE articles SET status='PUBLISHED' WHERE status='SCHEDULED' AND published_at <= NOW()`
- [ ] [B] Article field reconciliation per Phase 0 decision (add columns OR accept them as tags/meta)
- [ ] [B] Image upload decision per Phase 0:
  - Option A: `POST /api/admin/uploads` (multipart) → `{ url, filename, size }`
  - Option B: Cloudinary account + unsigned preset `flc_admin`; hand cloud name + preset name to frontend

### Frontend

- [ ] [F] Final API shape adapter in `src/lib/admin/api.ts` (small edit based on Phase 0 answers — paths, params, envelope, auth header)
- [ ] [F] If Cloudinary chosen: create `.env.local` with `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` + `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`
- [ ] [F] If JWT chosen later: swap `Authorization` header from Basic to Bearer in one line

### Joint

- [ ] [J] Deploy backend to a staging host; frontend `NEXT_PUBLIC_API_URL` points at it
- [ ] [J] Smoke test: super admin logs in → creates draft article → publishes → appears on public `/editorial`
- [ ] [J] Smoke test: schedule an article 2 minutes in the future → confirm automatic publication
- [ ] [J] Smoke test: upload a cover image → URL persists → image renders
- [ ] [J] Smoke test: `GET /api/auth/me` returns the right `role`; sidebar filters correctly

**Exit criterion:** Editorial section is end-to-end functional with real backend data.

---

## Phase 2 — Remaining 8 content types

Executed as a repeating cycle per content type. Order negotiable.

### Per-type cycle

- [ ] [J] Confirm shape: dedicated table or temporary `articles.meta JSONB` with type tag
- [ ] [B] Entity + migration + repository
- [ ] [B] Admin controller (full CRUD)
- [ ] [B] Public controller (read-only)
- [ ] [B] RBAC: writes allowed for `admin` + the owning section role
- [ ] [F] Admin dashboard already has the form — only the resource path config changes
- [ ] [J] Smoke test the type end-to-end

### Types to clear in this phase

1. **Newsletter** — includes embedded Quiz (JSON blob, variable question count)
2. **Event** — `publishedAt`, `date`, `phase` (upcoming/past), gallery, chief guests, optional collab block
3. **Member** — extends `Person` or stands as its own table with `designation`, `department`, `tenure`, `year`
4. **Patron** — `name`, `logo`, `tier`, `link`, `startYear`, `collaborationStory`
5. **Milestone** — `year`, `month`, `kind`, `title`, `body`
6. **Untranslatable Word** — `word`, `lang` (closed dropdown — TTS voice is derived from it), `translation`, `pronounce` (phonetic hint; no audio file stored)
7. **Language Resource** — `language`, `type`, `title`, `description`, `url`, `addedAt`, optional `curator`
8. **Language Recommendation** — `language`, `category` (movie / food / music / place / book / show / other), `title`, `description`, optional `image`

Scheduling (`status` + `publishedAt`) applies to Newsletter and Event in this phase; other types are reference data, not published at a specific moment.

**Exit criterion:** every content type on the admin dashboard persists in the database and renders on the public site.

---

## Phase 3 — User management + section editors

- [ ] [B] Implement `/api/admin/users` endpoints (GET list, POST create, PUT update, DELETE). Restrict to `admin` role.
- [ ] [J] Super administrator creates four section editor accounts: editorial, events, community, languages
- [ ] [J] Each editor verifies: sidebar shows only their section; writes to other sections return `403`

**Exit criterion:** each section has one assigned editor; role model is enforced server-side.

---

## Phase 4 — Public site wiring

- [ ] [F] Replace static `src/lib/*Content.ts` files and `src/lib/data.ts` with real API fetches via `/api/public/<resource>` endpoints
- [ ] [F] Apply `next: { revalidate: 300 }` caching on every public GET
- [ ] [J] Walk every public page, confirm live data renders
- [ ] [J] Dark/light theme verified on every page
- [ ] [J] Mobile viewport verified on every page

**Exit criterion:** the public site renders backend data end-to-end.

---

## Phase 5 — Production hosting + domain launch

### Infrastructure

- [ ] [J] Register / configure the production domain
- [ ] [B] Provision managed PostgreSQL (Supabase / Neon / Railway / RDS)
- [ ] [B] Enable daily automated backups on the production database
- [ ] [B] Deploy backend to a production host
- [ ] [B] Run migrations against the production database
- [ ] [B] Set backend env vars: `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `ALLOWED_ORIGINS`
- [ ] [B] Attach backend to subdomain (e.g. `api.<domain>`) with SSL
- [ ] [F] Deploy frontend to Vercel from the production branch
- [ ] [F] Configure frontend env vars on Vercel: `NEXT_PUBLIC_API_URL`, `ADMIN_UNLOCK_SECRET`, (if Cloudinary) `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`
- [ ] [F] Attach apex domain to Vercel with SSL
- [ ] [B] Add rate limiting on `/auth/login` (prevent brute force)
- [ ] [J] Set up error tracking (Sentry or similar) on both frontend and backend
- [ ] [J] Set up an uptime monitor against the production URL

### Pre-launch verification

- [ ] [J] Public site loads with live data
- [ ] [J] `/admin` returns 404 for unauthenticated visitors (knock-knock gate verified)
- [ ] [J] `/admin?unlock=<secret>` routes to login, sets cookie, works thereafter
- [ ] [J] Super admin login succeeds; all sections accessible
- [ ] [J] Each section editor can access only their section
- [ ] [J] Create, edit, delete one record of each content type in production; verify public-site propagation
- [ ] [J] Schedule an article 2 minutes ahead on production; verify automatic publication
- [ ] [J] `robots.txt` blocks `/admin` on production
- [ ] [J] No AI / third-party tool attribution anywhere in shipped code

**Exit criterion:** production launch.

---

## Post-launch backlog (not blockers)

- [ ] [B] Migrate authentication from HTTP Basic to JWT + httpOnly cookie
- [ ] [B] Promote content types from `articles.meta JSONB` into dedicated tables (if the collapsed-module approach was chosen in Phase 2)
- [ ] [B] Admin dashboard statistics endpoint (`/api/admin/stats`) + recent-edits log
- [ ] [B] Audit log table (who edited what, when)
- [ ] [F] Resolve remaining 43 lint warnings so CI can go strict
- [ ] [F] Autosave + draft versioning
- [ ] [J] Public-site preview from within the dashboard
- [ ] [J] Analytics / traffic charts
