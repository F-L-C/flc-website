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

| Doc                                      | Description                                                                  |
| ---------------------------------------- | ---------------------------------------------------------------------------- |
| [docs/data.md](docs/data.md)             | Every JSON data file — shape, fields, accessors, and which components use it |
| [docs/features.md](docs/features.md)     | Every feature and page section — what it does and where the code lives       |
| [docs/routes.md](docs/routes.md)         | Full route map — every URL, what renders there, and how it's generated       |
| [docs/versioning.md](docs/versioning.md) | Release process, bundle analysis guide, and how to read the treemap          |
| [CHANGELOG.md](CHANGELOG.md)             | Full version history with feature lists and bundle baselines                 |

---

## Working with AI (Claude)

### Claude Code (recommended)

If you have [Claude Code](https://claude.ai/code) installed, open the project folder and start chatting — it reads the codebase directly.

### Claude on the web (claude.ai)

For contributors without Claude Code, a ready-made context file is included:

**[`prompt.md`](prompt.md)**

It contains everything Claude needs to understand the project — architecture, data shapes, component inventory, styling conventions, animation patterns, and implementation rules — without having access to the actual files.

**How to use it:**

1. Open [claude.ai](https://claude.ai) and start a new conversation
2. Open `prompt.md` and copy all its contents
3. Paste it as your **first message** — this loads the full project context
4. Then describe what you want to build or fix in the same message or as a follow-up

**Example prompt after pasting `prompt.md`:**

```
[paste prompt.md contents here]

---

Add a "Fun Phrase of the Week" section to the home page.
It should show a random phrase from a new data/phrases.json file,
displaying the phrase, its translation, and which language it's from.
```

Claude will follow the correct file structure, use the right Tailwind tokens, respect the Server/Client Component split, and write code that fits the existing patterns.

---

## What's Inside

| Layer      | Technology                                              |
| ---------- | ------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, static export)                  |
| Styling    | Tailwind CSS v4 (CSS-config, no config file)            |
| Animations | Lenis · GSAP + ScrollTrigger · Framer Motion · Three.js |
| Content    | Flat JSON files in `/data/` — no database               |
| Tests      | Vitest                                                  |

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

## Project Structure

```
flc-website/
├── data/               # JSON content (languages, members, events, articles, …)
├── public/             # Static assets & images
└── src/
    ├── app/            # Next.js routes (App Router)
    │   ├── page.tsx              # Home
    │   ├── languages/            # /languages and /languages/[slug]
    │   ├── articles/             # /articles and /articles/[slug]
    │   ├── members/              # /members
    │   ├── events/               # /events and /events/[id]/gallery
    │   └── timeline/             # /timeline
    ├── components/
    │   ├── home/       # Sections used only on the homepage
    │   ├── layout/     # Navbar, Footer, PageTransition, SmoothScroll
    │   ├── ui/         # Shared primitives (Button, Tag, SectionHeading, CountUp)
    │   └── …           # Feature-specific components (articles/, events/, etc.)
    └── lib/
        ├── types.ts    # TypeScript interfaces for all data models
        └── data.ts     # Typed accessor functions over the JSON files
```

> **Adding content?** Edit the relevant file in `/data/` — no component code changes needed. Images currently use `/sample-image.png` as a placeholder; swap in real paths when ready.

---

## Contributing

### 1 - Clone

```bash
git clone <repo>
```

### 2 — Create Your Branch

Always branch off `development`. Use this naming pattern:

```bash
git switch development
git pull origin development
git checkout -b <type>/<short-description>
```

Examples:

```bash
git checkout -b feat/spanish-quiz
git checkout -b fix/navbar-mobile
git checkout -b content/add-german-articles
```

### 3 — Make Changes & Commit

Follow **Conventional Commits**:

```
<type>: <short summary in present tense>
```

| Type       | When to use                               |
| ---------- | ----------------------------------------- |
| `feat`     | New feature or page section               |
| `fix`      | Bug fix                                   |
| `content`  | Adding/editing JSON data or images        |
| `style`    | CSS/Tailwind changes with no logic change |
| `refactor` | Code change that isn't a fix or feature   |
| `chore`    | Build config, deps, tooling               |
| `docs`     | README or comment updates                 |

```bash
git add <files>
git commit -m "feat: add vocab quiz to french language page"
```

### 4 — Push & Open a PR

```bash
git push origin <your-branch>
```

Then open a Pull Request on GitHub targeting `development`. Briefly describe what you changed and why.
**DO NOT send PR targeting `main` branch.**

### Rules

- **Never commit directly to `main`.**
- Keep PRs focused — one feature or fix per PR.
- Run `npm test` and `npm run lint` before pushing. Fix any failures.
- Use `/sample-image.png` as a placeholder if real images aren't ready yet.
- Don't add `Co-Authored-By` lines to commits.

---

## Content Guide (For Club Members)

All website content lives in `/data/*.json`. You don't need to touch any code to update most things.

| File                 | What it controls                                               |
| -------------------- | -------------------------------------------------------------- |
| `languages.json`     | Language pages — facts, study materials, scholarships, quizzes |
| `members.json`       | Member cards — name, role, photo, languages, fun fact          |
| `articles.json`      | Blog articles — title, content (markdown), author, tags        |
| `events.json`        | Events list — upcoming and past, with cover image              |
| `gallery.json`       | Photo galleries linked to events                               |
| `timeline.json`      | Club history timeline                                          |
| `announcements.json` | Ticker announcements shown at the top of the homepage          |

---

<p align="center">
  Made with ♥ by the Foreign Language Club, MITAOE
</p>
