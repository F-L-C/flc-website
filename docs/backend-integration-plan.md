# Backend Integration Plan & Unblocking Proposal

**Date:** 2026-11-18
**Purpose:** Agree, with the backend engineer, which gaps each side owns — and where the frontend can ship workarounds today so we are not blocked waiting for the backend to catch up.

**Related docs:**
- [docs/backend-handoff.md](./backend-handoff.md) — the contract
- [docs/backend-audit-2026-11-18.md](./backend-audit-2026-11-18.md) — current backend state

---

## 1. Summary of state

| Area | Status |
| --- | --- |
| **Frontend (public + admin)** | Complete — all pages, all admin CRUD screens built against handoff schema. Uses a dev mock login today. |
| **Backend — articles (public reads)** | Done. Paginated list, by-slug, categories. |
| **Backend — articles (admin writes)** | Controller is an **empty shell**. No POST/PUT/DELETE. |
| **Backend — auth + RBAC** | Not built. `httpBasic` placeholder; no `AuthController`; `Person.role` dropped. |
| **Backend — uploads** | Not built. `Asset` entity exists, no upload controller. |
| **Backend — 8 content modules** | None exist: Newsletter, Event, Member, Patron, Milestone, UntranslatableWord, LanguageResource, LanguageRecommendation. |
| **Contract alignment** | Mismatches in pagination params, list envelope, endpoint prefix, auth method, article field set (details §4). |

---

## 2. Classification of remaining work

Three buckets.

### 🟥 Bucket A — Backend-only (we cannot ship without him)
- Auth: JWT signing, password hashing, cookie issuing, session validation
- `admin_users` table + role-based enforcement on every write (super admin issues section credentials — details in Proposal 7)
- Database writes of any kind
- Scheduled publishing engine — a background job that flips records from `SCHEDULED` to `PUBLISHED` when their `publishedAt` passes (details in Proposal 8)

### 🟧 Bucket B — Backend-only in the strict sense, but we can offer a frontend workaround that lets us ship sooner
- Admin CRUD on articles → frontend can adapt to whatever endpoint shape he ships first
- Image uploads → frontend can use Cloudinary unsigned preset (bypasses `/api/uploads` entirely)
- 8 missing content modules → frontend can use Article with a JSON "meta" column + a `type` tag to stand in for several modules until he has time to build dedicated tables
- Pagination / envelope / path mismatches → frontend-side adapter, one file change in `src/lib/admin/api.ts`

### 🟩 Bucket C — Purely frontend decisions
- How admin form maps to backend fields when fields are missing
- Which content types are OK to seed as static JSON for now (e.g. patrons, milestones, untranslatable words — low-churn)
- How we surface the `status` enum (DRAFT / PUBLISHED / ARCHIVED) that the backend added but handoff doc doesn't cover

---

## 3. Concrete proposals (each needs backend engineer's yes / no)

### Proposal 1 — Frontend adapts to backend's API shape instead of asking him to change it

The handoff doc and his implementation disagree on three small things. **All three are easier to fix in the frontend — one file, under 30 lines.**

| What | His implementation | Handoff doc said | Proposal |
| --- | --- | --- | --- |
| Pagination | `?pageNumber=0&pageSize=5` | `?page=1&limit=20` | Frontend sends his names. |
| List envelope | Spring `Page<T>` with `content`, `totalElements`, `pageable` | `T[]` or `{items,total}` | Frontend unwraps `content` into an array. |
| Path prefix | `/api/public/articles` | `/api/articles` | Frontend stores a per-resource path map. Public GETs use `/api/public/<resource>`, admin writes use `/api/admin/<resource>` (he can confirm the admin prefix). |

**Backend engineer owes us:** confirmation that the admin write prefix will be `/api/admin/<resource>` so we can wire the map once.

**Frontend work:** ~1 hour, modify `src/lib/admin/api.ts` only.

### Proposal 2 — Auth: use httpBasic now, migrate to JWT later

He has `httpBasic` as the current setup. Switching to JWT + cookie is non-trivial for him. For launch:

- Dashboard sends `Authorization: Basic <base64(email:password)>` instead of `Bearer`
- No cookie
- Login endpoint still returns `{token, user}` — but `token` is a base64 of email:password that the dashboard caches in `sessionStorage` and sends as the Basic header on every subsequent call
- `GET /api/auth/me` validates the Basic header and returns the current user
- RBAC still works — he just checks the authenticated principal's role

**Trade-off:** less secure than JWT (password in memory per request), no cookie-based cross-tab persistence. Acceptable for an internal dashboard behind the knock-knock gate.

**Frontend work:** ~2 hours, two files (`src/lib/admin/api.ts`, `src/lib/admin/auth-context.tsx`). We already send both header and cookie — just swap `Bearer` for `Basic`.

**Backend engineer owes us:** basic `AuthController` with `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`. He does NOT need to build JWT, cookies, or session storage.

**Follow-up:** JWT migration can happen post-launch, same frontend API surface.

### Proposal 3 — Uploads: skip the backend endpoint entirely, use Cloudinary unsigned preset

Backend has an `Asset` entity but no upload endpoint. Instead of waiting:

- We create an **unsigned upload preset** in the FLC Cloudinary account (admin side, one-time config)
- Frontend's `ImageUpload` component POSTs the file directly to `https://api.cloudinary.com/v1_1/<cloud>/upload` with the preset
- Cloudinary returns `{secure_url, public_id, bytes}`
- Admin dashboard saves `secure_url` to the record via the normal admin CRUD call

**Backend engineer owes us:**
- Add Cloudinary URL host to `Asset.storageKey` acceptance (or just stop using `Asset` for admin-uploaded files and treat the URL as a plain string on the Article)
- Or: keep `Asset` entity, but let the admin POST write `coverAsset.url` and `coverAsset.mimeType` directly instead of uploading through him

**Frontend work:** ~2 hours, rewrite `src/components/admin/forms/ImageUpload.tsx` to hit Cloudinary.

**Security note:** unsigned preset is restricted by `allowed_formats`, `max_file_size`, and a Cloudinary-side folder prefix. Safe for admin use.

### Proposal 4 — Collapse 8 missing content modules into Article until he can build dedicated tables

He will not realistically ship 8 new modules (with migrations, controllers, services, DTOs) in the next few weeks. Proposal:

- Backend adds **one JSONB column** `meta` on `articles`: `ALTER TABLE articles ADD COLUMN meta JSONB`
- Frontend treats articles with `tags[0] = 'patron' | 'event' | 'newsletter' | 'member' | ...` as that type
- Type-specific fields (`startYear` for patrons, `quiz` for newsletters, `gallery` for events, …) live in `meta` as untyped JSON
- Admin dashboard already has typed forms — they POST / PUT the right shape and trust the backend to persist the JSON blob opaquely
- Public-side we fetch articles filtered by tag and parse the `meta` field on the frontend

**Trade-off:** no DB-level validation for the typed fields; no SQL-level joins on nested data; search / filter is limited. But everything **works today** and he can migrate each type to its own table later without a frontend rewrite (we swap the fetch URL per type, the types stay the same).

**Backend engineer owes us:** one migration (add `meta JSONB`) + accepting arbitrary JSON in POST / PUT on articles.

**Frontend work:** ~4 hours — one adapter layer that reads tag + meta and routes to typed interfaces. Zero changes to admin forms.

### Proposal 5 — Every content type is editable via the dashboard, at any cadence

Everything the admin dashboard surfaces — patrons, milestones, untranslatable words, articles, events, newsletters, members, language resources, language recommendations — must be **fully live-editable through the UI**. No "ship as static JSON and edit via PR" shortcuts. The point of the dashboard is that the super admin and the section editors can update at whatever frequency they decide — weekly, daily, on a whim — without touching code or waiting on a deploy.

This means every one of the 10 content types needs the full backend stack: entity + migration + repository + service + public controller + admin controller.

**Combined with Proposal 4:** we can collapse several content types into Article + `meta JSONB` as a temporary shape to unblock work sooner — but the admin edit path stays live from day one. When the backend promotes a type to its own table later, the frontend swap is a URL change only; the admin flow doesn't change for the editor.

**Backend engineer owes us:** entity + migration + controller for every content type in the handoff doc. No types are dropped. Order can be negotiated (articles first, then whatever he wants next), but all 10 ship eventually.

**Frontend work:** 0 extra — the dashboard already has every screen built and wired.

### Proposal 7 — Super admin issues section credentials

The access model: there is **one super admin** (you). The super admin creates logins for section editors — one for editorial, one for events, one for community, one for languages. Each editor only sees and edits their own section; the super admin sees everything.

Backend needs:

- An `admin_users` table with `email`, `password_hash`, `role` ∈ {`admin`, `editorial`, `events`, `community`, `languages`}
- `/api/admin/users` endpoints (POST, PUT, DELETE) — super admin only — to create / edit / remove section editors
- On every write, check the logged-in user's role matches the resource section. Reject with `403` if it doesn't.
- `/api/auth/me` returns the role so the dashboard knows which sections to show

**Already built on the frontend:**
- Sidebar hides sections the user shouldn't see (based on role from `/auth/me`)
- Users screen (`/admin/users`) for the super admin to add / remove editors

**Backend engineer owes us:** the `admin_users` table, server-side role check, and the users-management endpoints. Without server-side enforcement, the sidebar hiding is cosmetic — someone who knows the URL could still call endpoints they shouldn't. Must ship together with auth.

### Proposal 8 — Scheduled publishing

The admin needs to be able to:

- Write an article today, set it to publish next Monday at 9 AM
- Schedule a newsletter drop a week in advance
- Pin an event announcement to appear only after a specific date

The current backend already has the right fields (`status`, `publishedAt`). What's missing is the engine that **flips the status at the scheduled time**.

Required backend work:

- Add a new status value: `SCHEDULED` (alongside `DRAFT`, `PUBLISHED`, `ARCHIVED`)
- Add a scheduled task (Spring `@Scheduled`, every minute): `UPDATE articles SET status='PUBLISHED' WHERE status='SCHEDULED' AND published_at <= NOW()`
- Public GET endpoints already filter by `status='PUBLISHED'` — no change
- Admin GET with `?all=true` returns scheduled items too, with their `publishedAt` visible

**Frontend work:** ~1 hour, add a "Schedule for" date-time picker to the admin article / newsletter forms. We already collect `publishedAt`; we just need to send `status='SCHEDULED'` when the date is in the future.

**Backend engineer owes us:** the `@Scheduled` job and the new `SCHEDULED` enum value.

### Proposal 6 — Article field reconciliation

The handoff doc listed 7 fields he hasn't implemented (`kicker`, `category`, `genre`, `authorRating`, `priority`, `isRecommendation`, `recKind`). Proposal:

- `category` → already covered by first tag (frontend reads `tags[0]`)
- `kicker` → optional, lives in Article.description if short, else drop
- `genre` → drop or collapse into tag
- `isRecommendation` + `recKind` → use a tag (`rec:book`, `rec:film`, `rec:album`)
- `authorRating` → store as integer in `meta.rating` (needs Proposal 4)
- `priority` → either `ALTER TABLE articles ADD COLUMN priority INT` (small, five-minute migration) or store in `meta.priority`

**Backend engineer owes us:** confirmation of this mapping, or alternatively, a decision to add `kicker`, `authorRating`, `priority` as real columns.

**Frontend work:** ~1 hour — the admin ArticleForm adapts to the agreed mapping.

---

## 4. What we need from the backend engineer in the integration meeting

A short checklist. Each item is a yes / no from him.

- [ ] Admin write prefix will be `/api/admin/<resource>` (Proposal 1)
- [ ] OK to use httpBasic auth for launch, JWT migration later (Proposal 2)
- [ ] Will build `AuthController` with `POST /auth/login`, `GET /auth/me`, `POST /auth/logout` (Proposal 2)
- [ ] OK to use Cloudinary unsigned preset for admin uploads (Proposal 3)
- [ ] Will add `meta JSONB` column to articles for the collapsed-module workaround (Proposal 4)
- [ ] All 10 content types will be live-editable through the dashboard (no static-JSON shortcuts) — order of delivery negotiable, but every type ships eventually (Proposal 5)
- [ ] Article field mapping accepted (Proposal 6) — or specify which columns to add instead
- [ ] Will fill in `ArticleAdminController` with POST / PUT / DELETE this sprint (hard dependency)
- [ ] **Super admin issues section credentials — `admin_users` table with `role`, users-management endpoints, server-side role check on every write, role returned by `/auth/me` (Proposal 7)**
- [ ] **Scheduled publishing — new `SCHEDULED` status + `@Scheduled` job that flips to `PUBLISHED` when `publishedAt` passes (Proposal 8)**

---

## 5. If he accepts all proposals, timeline

Phased so the dashboard goes live for one section at a time, not all 10 in one drop.

| Phase | Work | Owner | Effort |
| --- | --- | --- | --- |
| **Phase 1 — Core + Editorial** | Backend: auth, `admin_users` + role, article admin CRUD, `meta JSONB`, `SCHEDULED` + scheduled job, upload bypass via Cloudinary | Backend eng | ~4 days |
| | Frontend: API adapter, Basic auth, Cloudinary upload, meta-field adapter, "Schedule for" picker, 403 handling | Us | ~3 days |
| | Integration + smoke test | Both | 1 day |
| | **→ Editorial section live** | | |
| **Phase 2 — Events + Community + Languages** | Backend: entity + migration + controller for the remaining 8 content types (either real tables or on top of `meta JSONB`, his call per type) | Backend eng | ~1 week |
| | Frontend: route each type to the chosen backend shape (code already written, this is config) | Us | ~1 day |
| | **→ Full dashboard live for all editors** | | |

Phase 1 unblocks the super admin and editorial editor. Phase 2 is additive — adding each remaining section as it lands, without blocking Phase 1.

Without this plan: ~4–6 weeks of backend work in one drop before anything lights up.

---

## 6. What this does NOT cover

- Real-time features (none in scope)
- Email notifications (none in scope)
- Search — article search / filter is a known gap; add in a later sprint
- Audit logging — `recentEdits` on the stats endpoint needs a changelog table on the backend eventually
- Analytics — not in scope for launch
