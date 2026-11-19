<p align="center">
  <img src="public/flc-logo-removebg.png" alt="Foreign Language Club" width="120" />
</p>

<h1 align="center">Foreign Language Club — MITAOE</h1>

<p align="center">
  <em>To Foster Lifelong Passion For Language Learning</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61dafb?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss" alt="Tailwind CSS" />
</p>

<p align="center">
  The official website of the Foreign Language Club, MIT Academy of Engineering, Alandi.<br/>
  Covers Spanish, French, Japanese, German, and Italian.
</p>

---

## Documentation

| Doc                                                | Description                                                                               |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [docs/backend-handoff.md](docs/backend-handoff.md) | Content schemas, API endpoints, admin requirements, and page-by-page mapping for backend  |
| [CHANGELOG.md](CHANGELOG.md)                       | Version history                                                                           |

---

## Stack

| Layer      | Technology                                              |
| ---------- | ------------------------------------------------------- |
| Framework  | Next.js 16 (App Router)                                 |
| UI         | React 19, TypeScript 5                                  |
| Styling    | Tailwind CSS v4 (CSS-config, no `tailwind.config` file) |
| Animations | Lenis · GSAP + ScrollTrigger · Framer Motion · Three.js |
| Content    | Backend REST API — see [backend-handoff.md](docs/backend-handoff.md) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Clone & Install

```bash
git clone https://github.com/F-L-C/flc-website.git
cd flc-website
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Commands

```bash
npm run build    # production build
npm run start    # serve production build locally
npm run lint     # run ESLint
npm test         # run all tests
```

---

## Routes

| URL                              | Page                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------ |
| `/`                              | Home — hero, club intro, pinned What We Do, Languages, Editorial, Events, Community strips |
| `/languages`                     | Language overview — Star Map, Bento, Quiz, Untranslatable Marquee              |
| `/languages/[slug]`              | Per-language page (Japanese, French, Spanish, German, Italian) with its own signature module |
| `/editorial`                     | Editorial home — Volume Spines shelf, Editor's Desk, Magazine Rack, Vinyl Wall recommendations, newsletter track |
| `/editorial/[slug]`              | Article reader                                                                 |
| `/editorial/newsletter/[slug]`   | Newsletter with embedded interactive quiz                                      |
| `/community`                     | Yearbook hero, Decade Scrubber milestones, Signature Wall roster, Plinth Gallery of patrons |
| `/events`                        | Departure Board hero, Ticket Stubs for upcoming, Rubber Stamp Archive          |
| `/events/[id]`                   | Event detail — overview, collab card, gallery                                  |
| `/events/[id]/gallery`           | Full-screen gallery view                                                       |

---

## Project Structure

```
flc-website/
├── docs/
│   └── backend-handoff.md       # Backend integration doc
├── public/                      # Static assets, logos, newsletter files
└── src/
    ├── app/                     # Next.js App Router routes
    │   ├── page.tsx             # /
    │   ├── languages/
    │   │   ├── page.tsx         # /languages
    │   │   └── [slug]/page.tsx  # /languages/[slug]
    │   ├── editorial/
    │   │   ├── page.tsx         # /editorial
    │   │   ├── [slug]/page.tsx  # /editorial/[slug]
    │   │   └── newsletter/[slug]/page.tsx
    │   ├── community/page.tsx   # /community
    │   └── events/
    │       ├── page.tsx         # /events
    │       └── [id]/
    │           ├── page.tsx
    │           └── gallery/page.tsx
    ├── components/
    │   ├── experiment/          # Shared layout: Nav, ClosingFooter, ThemeProvider, Hero sections
    │   ├── home/                # Home-page strips
    │   ├── languages-page/      # /languages sections
    │   ├── languages-detail/    # /languages/[slug] sections + per-language signature modules
    │   ├── editorial/           # Editorial sections and readers
    │   ├── community/           # Community sections
    │   ├── events-detail/       # Events hero, tickets, archive, reader
    │   ├── layout/              # PageTransition, SmoothScroll, EasterEggs, NightGhost, WitchFly
    │   └── ui/                  # Shared primitives (Button, Tag, SectionHeading, CountUp)
    └── lib/
        ├── types.ts             # TypeScript interfaces for data models
        ├── data.ts              # Data accessors (to be wired to the backend API)
        ├── editorialContent.ts  # Editorial items + newsletter quiz placeholders
        ├── eventsContent.ts     # Events placeholders
        ├── communityContent.ts  # Roster + patrons placeholders
        ├── milestonesContent.ts # Milestone placeholders
        ├── languagePageContent.ts
        ├── languageResources.ts
        └── languageSignature.ts # Per-language accent, city, native scripts, pullquote
```

> Content is served by the backend API and managed via the admin dashboard — see [docs/backend-handoff.md](docs/backend-handoff.md). The `*Content.ts` files hold placeholder data used until the API swap-in.

---

## Theming

The site is theme-reactive (dark/light inversion). Theme state is held in `ThemeProvider` and surfaces as `data-theme="dark" | "light"` on `<html>`. Colors are driven by CSS custom properties (`--t-bg`, `--t-fg`, `--t-muted-fg`, `--t-border`, `--color-primary`) defined in `src/app/globals.css`. Per-language accents on the language sub-pages soften automatically in dark mode via the `.lang-accented` helper.

---

## Contributing

### 1 — Clone

```bash
git clone https://github.com/F-L-C/flc-website.git
```

### 2 — Create Your Branch

Branch off `development` using this pattern:

```bash
git switch development
git pull origin development
git checkout -b <type>/<short-description>
```

Examples:

```bash
git checkout -b feat/spanish-quiz
git checkout -b fix/navbar-mobile
```

### 3 — Commit

Follow **Conventional Commits**:

```
<type>: <short summary in present tense>
```

| Type       | When to use                               |
| ---------- | ----------------------------------------- |
| `feat`     | New feature or page section               |
| `fix`      | Bug fix                                   |
| `style`    | CSS/Tailwind changes with no logic change |
| `refactor` | Code change that isn't a fix or feature   |
| `chore`    | Build config, deps, tooling               |
| `docs`     | README or doc updates                     |

### 4 — Push & Open a PR

```bash
git push origin <your-branch>
```

Open a Pull Request on GitHub **targeting `development`**, not `main`.

### Rules

- Never commit directly to `main`.
- Keep PRs focused — one feature or fix per PR.
- Run `npm run build` and `npm run lint` before pushing.

---

<p align="center">
  Made with ♥ by the Foreign Language Club, MITAOE
</p>
