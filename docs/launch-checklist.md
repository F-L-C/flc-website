# FLC Website — Launch Checklist

A phased, ordered execution plan taking the project from the current state to a production launch on the FLC domain. Items at the same depth in the same phase may be executed in parallel; phases are sequential.

**Legend**

| Icon | Owner |
| --- | --- |
| [B] | Backend |
| [F] | Frontend |
| [J] | Joint — backend and frontend together |

---

## Phase 0 — Contract alignment ✅ LOCKED

Decisions as of Phase 0 sign-off:

- ✅ Admin resource path prefix: **`/api/admin/<resource>`**
- ✅ Public resource path prefix: **`/api/public/<resource>`** (already in use by backend)
- ✅ Pagination parameters: **`pageNumber` + `pageSize`** (Spring defaults)
- ✅ List envelope: **Spring `Page<T>`** (frontend unwraps `content`)
- ✅ Authentication for launch: **HTTP Basic** — `Authorization: Basic base64(email:password)`. JWT migration is post-launch.
- ✅ Article missing fields (`kicker`, `genre`, `authorRating`, `priority`, `isRecommendation`, `recKind`): **added as real columns on the `articles` table**
- ✅ Remaining 8 content types (Newsletter, Event, Member, Patron, Milestone, UntranslatableWord, LanguageResource, LanguageRecommendation): **each delivered as a dedicated table** (one per type, no `meta JSONB` shortcut)
- ⏸ Image uploads: **pending decision** — Cloudinary direct vs. backend `POST /api/admin/uploads`. Frontend holds the Cloudinary fallback code until this is called.
- [ ] [J] Agree on the order in which the 8 missing content types will be delivered (sprint ordering)

---

## Phase 1 — Foundation and the Editorial section

### Backend

- [ ] [B] Create `admin_users` table with columns: `email`, `password_hash`, `role` ∈ {`admin`, `editorial`, `events`, `community`, `languages`}
- [ ] [B] Seed one super-administrator record and transfer credentials to the frontend owner through a secure channel
- [ ] [B] Implement `AuthController` with:
  - `POST /auth/login` — returns `{ token, user }` where `token` is a base64 `email:password` value
  - `GET /auth/me` — returns `{ user: { id, email, name, role } }`
  - `POST /auth/logout` — invalidates the session
- [ ] [B] Extend CORS allowed origins to include the production frontend host
- [ ] [B] Implement `ArticleAdminController`:
  - `GET /api/admin/articles?all=true`
  - `POST /api/admin/articles`
  - `PUT /api/admin/articles/{id}`
  - `DELETE /api/admin/articles/{id}`
- [ ] [B] Apply role-based access control to article writes: permitted for `admin` and `editorial` only; return `403` otherwise
- [ ] [B] Migration: add `meta JSONB` column to the `articles` table
- [ ] [B] Extend the article status enum to include `SCHEDULED`
- [ ] [B] Add a scheduled job (one-minute interval): promote `SCHEDULED` articles to `PUBLISHED` where `published_at <= now()`
- [ ] [B] Create a Cloudinary account and an unsigned upload preset; share the cloud name and preset name with the frontend owner

### Frontend

- [ ] [F] Update `src/lib/admin/api.ts`: send `pageNumber` / `pageSize`, unwrap Spring `Page<T>.content` into an array
- [ ] [F] Replace `Authorization: Bearer` with `Authorization: Basic` on all authenticated requests
- [ ] [F] Rewire `ImageUpload.tsx` to post directly to Cloudinary using the unsigned preset
- [ ] [F] Route admin requests to `/api/admin/<resource>`; route public requests to `/api/public/<resource>`
- [ ] [F] Add a schedule date-time control to the article form; when the value is in the future, submit `status = 'SCHEDULED'`
- [ ] [F] Add a 403 handler page with a concise access-denied message

### Integration

- [ ] [J] Deploy the backend to a staging environment; point the frontend `NEXT_PUBLIC_API_URL` at it
- [ ] [J] Smoke test — super administrator logs in, creates an article, publishes it, verifies it renders on the public editorial page
- [ ] [J] Smoke test — schedule an article two minutes in the future; verify automatic publication
- [ ] [J] Smoke test — upload an image via Cloudinary from the article form; verify the URL persists and the image renders

**Exit criterion for Phase 1:** the Editorial section is end-to-end functional.

---

## Phase 2 — Remaining content types

Executed as a repeating per-section cycle. Sections may be sequenced according to business priority.

### For each remaining content type

- [ ] [J] Decide: dedicated table versus `meta JSONB` on `articles` with a type tag
- [ ] [B] Create entity, migration, and repository
- [ ] [B] Implement admin controller (full CRUD)
- [ ] [B] Implement public controller (read-only)
- [ ] [B] Apply RBAC — writes permitted for `admin` and the owning section role
- [ ] [F] Point the dashboard's resource path to the new endpoint (configuration only; forms are already built)
- [ ] [J] Smoke test the content type end to end

### Content types to be cleared in this phase

Agreed sequence:

**Editorial (completes Phase 1):**
1. Newsletters (with embedded Quiz)
2. Recommendations (reuses Article shape with isRecommendation=true)

**Languages:**
3. Untranslatable Words
4. Language Resources
5. Language Recommendations

**Community:**
6. Members
7. Patrons (with collaboration story overlay)
8. Milestones

**Events:**
9. Events (upcoming, past, gallery, QR, collaboration block)

**Exit criterion for Phase 2:** all ten content types editable through the dashboard.

---

## Phase 3 — User and role management

- [ ] [B] Implement `/api/admin/users` endpoints: `GET` list, `POST` create, `PUT` update, `DELETE`. Restrict to the `admin` role; return `403` otherwise.
- [ ] [J] Super administrator creates one account for each section: editorial, events, community, languages
- [ ] [J] Each section editor verifies: the sidebar shows only their section, their content is editable, writes to other sections return `403`

**Exit criterion for Phase 3:** every section has an assigned editor and the role model is enforced server-side.

---

## Phase 4 — Public site data wiring

- [ ] [F] Replace all placeholder `*Content.ts` files and `src/lib/data.ts` with real API fetches
- [ ] [F] Apply revalidation caching (5 minutes) to every public GET
- [ ] [J] Walk every public page and verify live data rendering
- [ ] [J] Verify dark/light theme behaviour across all pages
- [ ] [J] Verify mobile responsiveness across all pages

**Exit criterion for Phase 4:** the public site renders live content from the backend on every page.

---

## Phase 5 — Production hosting

### Infrastructure

- [ ] [J] Register and configure the production domain
- [ ] [B] Provision a managed PostgreSQL instance
- [ ] [B] Deploy the backend to a production host
- [ ] [B] Run migrations against the production database
- [ ] [B] Configure backend environment variables: `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `ALLOWED_ORIGINS`
- [ ] [B] Attach the backend to a subdomain (for example, `api.<domain>`) with SSL
- [ ] [F] Deploy the frontend to Vercel from the production branch
- [ ] [F] Configure frontend environment variables: `NEXT_PUBLIC_API_URL`, `ADMIN_UNLOCK_SECRET`
- [ ] [F] Attach the apex domain to Vercel with SSL

### Pre-launch verification

- [ ] [J] Public homepage loads with live data
- [ ] [J] `/admin` returns 404 for unauthenticated visitors (knock-knock gate verified)
- [ ] [J] `/admin?unlock=<secret>` routes to the login page as expected
- [ ] [J] Super administrator login succeeds; all sections accessible
- [ ] [J] Each section editor can access only their section
- [ ] [J] Create, edit, and delete one record of each content type; verify propagation to the public site
- [ ] [J] Schedule an article two minutes in the future; verify automatic publication on production
- [ ] [J] `robots.txt` blocks `/admin` on production
- [ ] [J] Repository and live build contain no AI or third-party-tool attribution

**Exit criterion for Phase 5:** production launch.

---

## Post-launch backlog (non-blocking)

- [ ] [B] Migrate authentication from HTTP Basic to JWT with httpOnly cookie
- [ ] [B] Promote content types from `meta JSONB` to dedicated tables
- [ ] [J] Admin dashboard statistics endpoint and recent-edits log
- [ ] [B] Audit log table (who edited what, when)
- [ ] [F] Search and filter controls on list screens
- [ ] [F] Resolve remaining lint warnings
