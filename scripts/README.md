# Scripts

## `seed-languages.mjs`

Seeds the backend's **Languages section** with the original hardcoded content:

- 10 untranslatable words (Schadenfreude, Tsundoku, Sobremesa, …)
- ~11 real resource links per language (Deutsche Welle, TV5Monde, SpanishDict, …)
- Food / places / music / movies recommendations for all five languages (from `data/languages.json`)

Idempotent — duplicates are skipped by composite key, so re-running is safe.

### Local

```bash
node scripts/seed-languages.mjs
```

Assumes the backend is on `http://localhost:8085` and the super admin is `admin@flc.local` / `admin1234`.

### Production (Render)

```bash
FLC_API=https://flc-backend.onrender.com \
FLC_EMAIL=admin@yourdomain.com \
FLC_PASSWORD='your-prod-password' \
  node scripts/seed-languages.mjs
```

Run this once after the backend is deployed and the admin user exists.
