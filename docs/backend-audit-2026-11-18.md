# FLC Backend Audit — F-L-C/flcServer

**Audit date:** 2026-11-18
**Repo audited:** https://github.com/F-L-C/flcServer
**Reference contract:** [docs/backend-handoff.md](./backend-handoff.md)
**Method:** Static read of source + migrations + security config. Server was not started.

## Stack

Java 25 · Spring Boot 4 · PostgreSQL 16 · Flyway · Testcontainers · Lombok.
Repo root has `Dockerfile` + `docker-compose.yaml` (Postgres on `5433:5432`).

---

## ✅ Implemented

### Infrastructure

- Docker Compose for Postgres 16, Flyway migrations + dev seed profile, Testcontainers for integration tests, actuator health, swagger-ui, Spring Boot DevTools
- `SecurityConfig`:
  - stateless sessions (`SessionCreationPolicy.STATELESS`)
  - CSRF disabled (REST)
  - **CORS allowing `http://localhost:3000` with credentials**, overridable via `ALLOWED_ORIGINS` env var ✓ matches handoff requirement
  - Methods allowed: GET, POST, PUT, DELETE, OPTIONS

### Domain modules

| Module | Entity | DTO | Repo | Service | Public controller | Admin controller |
| --- | --- | --- | --- | --- | --- | --- |
| `asset` | ✅ | ✅ (`PublicAssetResponseDTO`) | ✅ | — | — | — |
| `person` | ✅ | ✅ (`PublicPersonNameResponseDTO`) | ✅ | — | — | — |
| `tag` | ✅ | ✅ (`PublicTagResponseDTO`) | ✅ | — | — | — |
| `article` | ✅ | ✅ (public + summary) | ✅ | ✅ (public + admin impl) | ✅ | ⚠️ empty shell |

### Migrations (V1 → V5)

- `assets` (incl. MIME allowlist: jpeg / png / webp / pdf, size > 0 check)
- `persons` (name, email, bio, profile asset FK; `role` column dropped in V2)
- `articles` (slug, title, description, body, cover asset FK, status enum DRAFT/PUBLISHED/ARCHIVED, published_at)
- `article_authors` (junction) + `article_tags` (junction)
- `tags` table normalized in V4
- `updated_at` triggers on articles / persons / assets in V5

### Dev seeds (V1000 → V1003)

- Sample persons, sample articles, author links

### Public endpoints shipped

- `GET /api/public/articles?pageNumber&pageSize` — paginated summary list
- `GET /api/public/articles/{slug}` — single article with cover, tags, authors
- `GET /api/public/articles/categories` — tag list

---

## ❌ Not yet implemented

### Blocker: auth doesn't exist

- Security config permits `/auth/**` but **no `AuthController` is wired**.
  Missing endpoints: `/api/auth/login`, `/me`, `/logout`, `/change-password`.
- Current placeholder: `httpBasic`.
  Handoff spec (§9.3): **JWT + httpOnly cookie**.
- No `AdminUser` entity.
- `Person` had a `role` column but it was **dropped in V2**, so RBAC can't be done on it today.
- No role matrix enforcement (admin / editorial / events / community / languages).

### 8 of 10 content modules missing

Only **articles** exists. None of these have entity / migration / controller / DTO:

- Newsletter (plus embedded Quiz)
- Event (plus gallery, collab, QR)
- Member (schema differs from `Person` — missing designation, department, year, signature)
- Patron (plus collaborationStory, startYear, logo)
- Milestone
- UntranslatableWord
- LanguageResource
- LanguageRecommendation

### Admin side — mostly stubs

- `ArticleAdminController.java` is an **empty class** — no POST / PUT / DELETE handlers
- No upload endpoint (`POST /api/uploads`) — `Asset` entity exists but no controller accepts multipart uploads
- No admin stats endpoint (`GET /api/admin/stats`)
- No admin user management endpoints (`/api/admin/users`)
- No list endpoint accepting `?all=true` to include drafts

### API-shape gaps vs. handoff doc

| Area | Handoff spec | Backend today |
| --- | --- | --- |
| Endpoint prefix | `/api/articles` | `/api/public/articles` |
| Pagination params | `page` / `limit` | `pageNumber` / `pageSize` |
| List envelope | `T[]` or `{ items, total }` | Spring `Page<T>` (`content` / `pageable` / `totalElements` / …) — different shape |
| Auth header | `Authorization: Bearer <jwt>` | `httpBasic` |
| Session | JWT in httpOnly cookie | `STATELESS` only — no cookie support |

### Article entity field gaps vs. handoff §2.1

| Handoff field | In backend? |
| --- | --- |
| `slug`, `title`, `body`, `publishedAt`, `coverImage` | ✅ (cover as `Asset` ref) |
| `description` | ✅ (new; not in handoff but useful) |
| `status` DRAFT / PUBLISHED / ARCHIVED | ✅ (new; not in handoff) |
| `tags` | ✅ via normalized `tags` + `article_tags` tables (better than `string[]`) |
| `authors` | ✅ via `article_authors` junction (better than single `string`) |
| `kicker` | ❌ |
| `category` | ❌ (could collapse into `tags`?) |
| `genre` | ❌ |
| `authorRating` | ❌ |
| `priority` | ❌ (admin-pinning for home strip) |
| `isRecommendation` | ❌ |
| `recKind` (book / film / album) | ❌ |

---

## Priority order for backend to finish

1. **Auth + AdminUser + RBAC** — blocks the entire admin dashboard.
   `/api/auth/login`, `/me`, `/logout`, JWT + cookie, `role` column on a user table.
2. **Admin CRUD on articles** — fill in `ArticleAdminController` (POST / PUT / DELETE / list with `?all=true`).
3. **Asset upload endpoint** — `POST /api/uploads` returning `{ url, filename, size }`. Entity is ready, controller missing.
4. **Reconcile article schema** — either add missing fields (`kicker`, `category`, `genre`, `authorRating`, `priority`, `isRecommendation`, `recKind`) or agree with frontend that some fields collapse into tags/status.
5. **Agree on API shape** — pick `/api/articles` vs. `/api/public/articles`, normalize pagination param names, decide on list envelope.
6. **8 remaining content modules** — Newsletter (with Quiz), Event, Member, Patron, Milestone, UntranslatableWord, LanguageResource, LanguageRecommendation.
7. **Admin stats endpoint** — `GET /api/admin/stats` for dashboard home.
8. **User management endpoints** — super-admin only.

---

## Risk items for the integration meeting

- **Pagination + endpoint naming** needs a 2-minute conversation now — cheap to change on one side, expensive once both are wired.
- **List envelope** — Spring returns `Page<T>` by default. Our frontend currently handles `T[]` or `{ items, total }`. Either he unwraps server-side or we adapt frontend.
- **Auth method** — httpBasic vs. JWT + cookie is a big divergence. Pin this in writing before he builds more.
- **Article field set** — if he keeps the current slim schema plus `status`, the admin dashboard needs several of its form fields removed (`kicker`, `category`, `genre`, `authorRating`, `priority`, `isRecommendation`, `recKind`). Decide before I rebuild those forms.
