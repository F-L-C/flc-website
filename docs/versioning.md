# Versioning Guide

How we version the FLC website, run bundle analysis, and maintain the changelog.

---

## Semantic versioning for a website

We follow [Semantic Versioning](https://semver.org/) — `MAJOR.MINOR.PATCH` — adapted for a website context:

| Bump | When |
|------|------|
| **Major** (`v1 → v2`) | Complete redesign, framework migration, or breaking structural change |
| **Minor** (`v1.0 → v1.1`) | New page, new interactive feature, significant new section, new language added |
| **Patch** (`v1.0.0 → v1.0.1`) | Bug fix, content edit, styling tweak, dependency update |

The current version lives in two places — kept in sync manually:
- `package.json` → `"version"` field
- Git tag → `v1.0.0`

---

## Release process — step by step

### 1. Finish your work on a feature branch

```bash
# work happens on a branch
git checkout -b feat/new-feature
# … implement, commit, test …
npm run lint
npm test
```

### 2. Run bundle analysis

```bash
npm run analyze
```

This builds the site with `ANALYZE=true` and opens **two interactive treemap reports** in your browser:

| Report | What it shows |
|--------|---------------|
| `.next/analyze/client.html` | Client-side JavaScript bundles |
| `.next/analyze/server.html` | Server-side bundles |

Look for:
- **Unexpectedly large chunks** — e.g. a library that should be code-split but isn't
- **Duplicated packages** — the same dep appearing in multiple chunks
- **First-load JS size** — check the terminal output after build; aim to keep route first-load JS under ~200 kB

Record the first-load JS sizes for key routes in the `CHANGELOG.md` bundle baseline table before merging.

### 3. Update CHANGELOG.md

Add a new entry at the top (below the `<!-- Add new entries above -->` comment). Use this template:

```markdown
## [X.Y.Z] — YYYY-MM-DD

Brief one-line summary of what this release adds.

### Added
- Short bullet describing each new feature or page

### Changed
- Short bullet for each modification to existing behaviour

### Fixed
- Short bullet for each bug fix

### Bundle
| Route | First-load JS |
|-------|--------------|
| `/` | 185 kB |
```

Use only the sections that apply — skip empty ones.

### 4. Bump the version in package.json

```bash
# edit package.json "version" field, or use npm version:
npm version minor   # 1.0.0 → 1.1.0
npm version patch   # 1.0.0 → 1.0.1
npm version major   # 1.0.0 → 2.0.0
```

`npm version` automatically commits the change with a message like `1.1.0` and creates a local git tag. If you prefer to do it manually, edit `package.json` and skip to the next step.

### 5. Commit and tag

If you used `npm version` above, the commit and tag are already created. Otherwise:

```bash
git add package.json CHANGELOG.md
git commit -m "chore: release v1.1.0"
git tag -a v1.1.0 -m "v1.1.0 — <one-line summary>"
```

### 6. Merge the branch and push the tag

```bash
git checkout main
git merge feat/new-feature
git push origin main
git push origin v1.1.0
```

---

## Bundle analyzer tips

### Reading the treemap

Each coloured rectangle is a module. Size = byte weight in the bundle. Hover for exact size, click to zoom in.

**Things to investigate:**
- `three` / `d3-geo` / `gsap` — large libraries. Confirm they only appear in the chunks that actually use them (`ScriptParticles`, `WorldLanguageMap`, language pages), not in the root bundle.
- `framer-motion` — should be split per route, not in the root layout chunk.
- Any `node_modules` block wider than ~50 kB that you don't recognise.

### Reducing bundle size

| Technique | Where to apply |
|-----------|---------------|
| `dynamic(() => import(...), { ssr: false })` | Heavy client-only components (Three.js, large charting libs) |
| `next/dynamic` with `loading` placeholder | Components below the fold |
| Tree-shaking check | Import only named exports (`import { geoPath } from 'd3-geo'`) not default barrel imports |
| `next/image` | Already used — ensures images don't bloat JS |

### Saving a snapshot

After running `npm run analyze`, copy `.next/analyze/client.html` somewhere outside the repo (e.g. a `reports/` folder that's git-ignored) if you want to diff visually between releases.

---

## Version history quick-reference

See [CHANGELOG.md](../CHANGELOG.md) for the full log.

| Version | Date | Highlights |
|---------|------|-----------|
| v1.0.1 | 2026-03-28 | Vercel Analytics, bundle analyzer, cross-env fix |
| v1.0.0 | 2026-03-28 | Initial release — all pages, world map, mascot widget, easter eggs |
