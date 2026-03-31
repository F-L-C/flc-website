# Footer Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the plain 3-column footer with a Statement Footer: centered brand, multilingual watermark background, language pills driven by data, icon-based social tiles, and contact email.

**Architecture:** Single file edit — `src/components/layout/Footer.tsx`. No new dependencies. Language pills are generated from `getLanguages()` using `lang.nativeScript` and `lang.slug`. All icons are inline SVGs (no icon library installed). No `'use client'` needed — purely static markup.

**Tech Stack:** Next.js 16 Server Component, Tailwind CSS v4, inline SVG icons, `getLanguages()` from `src/lib/data.ts`.

---

## File Map

| Action | File |
|--------|------|
| Modify | `src/components/layout/Footer.tsx` |

---

### Task 1: Implement the redesigned Footer

**Files:**
- Modify: `src/components/layout/Footer.tsx`

This is a pure UI replacement. There is no testable business logic to unit-test — verification is TypeScript compilation + visual inspection in the browser.

---

- [ ] **Step 1: Replace `src/components/layout/Footer.tsx` with the new implementation**

The file currently has a plain 3-column layout. Replace the entire file with:

```tsx
import Link from 'next/link'
import Image from 'next/image'
import { getLanguages } from '@/lib/data'

export default function Footer() {
  const languages = getLanguages()

  return (
    <footer className="bg-[#0f1f21] text-white mt-auto relative overflow-hidden">
      {/* Multilingual watermark — "language" in multiple scripts, faint background texture */}
      <div
        aria-hidden="true"
        className="absolute bottom-11 left-0 right-0 text-center text-white pointer-events-none select-none font-heading leading-none whitespace-nowrap"
        style={{ fontSize: 'clamp(56px, 8vw, 96px)', opacity: 0.05, letterSpacing: '-2px' }}
      >
        LINGUA&nbsp;·&nbsp;言語&nbsp;·&nbsp;LANGUE&nbsp;·&nbsp;SPRACHE&nbsp;·&nbsp;IDIOMA&nbsp;·&nbsp;LINGUA&nbsp;·&nbsp;언어&nbsp;·&nbsp;语言
      </div>

      {/* 3px teal top border */}
      <div className="h-[3px] bg-primary" />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-16 relative">

        {/* Centered brand block */}
        <div className="flex flex-col items-center text-center mb-10">
          <Image src="/flc-logo-removebg.png" alt="FLC logo" width={44} height={44} />
          <h2 className="font-heading text-[28px] font-bold text-white leading-tight mt-3">
            Foreign Language Club
          </h2>
          <p className="font-body text-[10px] uppercase tracking-[4px] text-white/35 mt-1.5">
            MIT Academy of Engineering&nbsp;·&nbsp;Alandi
          </p>
        </div>

        {/* Thin teal divider */}
        <div className="w-12 h-px bg-primary/50 mx-auto mb-10" />

        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Column 1: Explore */}
          <div>
            <h3 className="font-body text-[9px] uppercase tracking-[3px] text-primary font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2">
              {[
                ['/', 'Home'],
                ['/about', 'About'],
                ['/languages', 'Languages'],
                ['/classes', 'Classes'],
                ['/articles', 'Articles'],
                ['/members', 'Members'],
                ['/timeline', 'Timeline'],
                ['/events', 'Events'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="font-body text-sm text-white/60 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Languages We Teach */}
          <div>
            <h3 className="font-body text-[9px] uppercase tracking-[3px] text-primary font-semibold mb-4">
              Languages We Teach
            </h3>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <Link
                  key={lang.slug}
                  href={`/languages/${lang.slug}`}
                  className="font-heading text-[13px] text-[#a8d5dc] bg-primary/15 border border-primary/40 px-3.5 py-1.5 rounded-full hover:bg-primary/25 hover:border-primary/60 transition-colors"
                >
                  {lang.nativeScript}
                </Link>
              ))}
            </div>
            <p className="font-body text-xs text-white/30 leading-relaxed mt-5">
              To Foster Lifelong Passion<br />For Language Learning
            </p>
          </div>

          {/* Column 3: Connect */}
          <div>
            <h3 className="font-body text-[9px] uppercase tracking-[3px] text-primary font-semibold mb-4">
              Connect
            </h3>

            {/* Social icon tiles */}
            <div className="flex gap-2.5 mb-5">
              <a
                href="#"
                aria-label="FLC on Instagram"
                className="w-[38px] h-[38px] border border-primary/40 rounded-lg flex items-center justify-center text-[#a8d5dc] hover:border-primary hover:bg-primary/20 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="FLC on LinkedIn"
                className="w-[38px] h-[38px] border border-primary/40 rounded-lg flex items-center justify-center text-[#a8d5dc] hover:border-primary hover:bg-primary/20 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="FLC Online Store"
                className="w-[38px] h-[38px] border border-primary/40 rounded-lg flex items-center justify-center text-[#a8d5dc] hover:border-primary hover:bg-primary/20 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </a>
            </div>

            {/* Email */}
            <div className="flex items-center gap-1.5 font-body text-xs text-white/45">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary flex-shrink-0">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              flc@mitaoe.ac.in
            </div>
          </div>

        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-white/10 text-center py-4 text-xs font-body text-white/40">
        © {new Date().getFullYear()} Foreign Language Club, MITAOE. All rights reserved.
      </div>
    </footer>
  )
}
```

---

- [ ] **Step 2: Run the dev server and verify visually**

```bash
npm run dev
```

Open `http://localhost:3000` and scroll to the footer. Check:
- [ ] Teal 3px line at the very top of the footer
- [ ] FLC logo + "Foreign Language Club" (large Cormorant) + institution line centered
- [ ] Thin divider line below brand
- [ ] Three columns: Explore (nav links), Languages We Teach (pills in native script), Connect (icon tiles + email)
- [ ] Language pills show native scripts: Español, Français, 日本語, Deutsch, Italiano
- [ ] Each pill links to `/languages/spanish` etc.
- [ ] Social tiles: hover turns border teal and adds teal bg tint
- [ ] Nav links: hover turns white
- [ ] Faint multilingual watermark text visible in background behind copyright area
- [ ] Copyright bar still at very bottom

On mobile (`md` breakpoint collapses to single column):
- [ ] All three columns stack vertically

---

- [ ] **Step 3: Run the production build to catch any TypeScript errors**

```bash
npm run build
```

Expected: build completes with no errors. If TypeScript errors appear they will mention the file and line — fix them before continuing.

---

- [ ] **Step 4: Run ESLint**

```bash
npm run lint
```

Expected: no errors or warnings introduced by this change.

---

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Footer.tsx
git commit -m "feat: redesign footer — statement layout, watermark, language pills, social icons"
```
