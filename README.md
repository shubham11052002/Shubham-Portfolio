# Shubham Sharma — Developer Portfolio

Built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you deploy — replace these placeholders

1. **Resume PDF** — add your resume at `public/resume/Shubham-Sharma-Resume.pdf`
   (path is referenced in `data/profile.ts` → `resumeUrl`).
2. **GitHub profile URL** — `data/profile.ts` → `github`.
3. **Project links** — `data/projects.ts` → each project's `github` and `live` URL
   (BookVault intentionally has `live: null`, which renders as "Not Deployed").
4. **Site domain** — `app/layout.tsx` → `siteUrl` (used for Open Graph/SEO metadata).
5. **Contact form backend** — `components/contact/contact-form.tsx` currently only
   validates on the client. Wire the `onSubmit` handler up to a real endpoint
   (an API route, Resend, Formspree, etc.) when you're ready to receive messages.
6. Optional: add project screenshots/mockups and reference them via the `image`
   field in `data/projects.ts`.

## Project structure

```
app/            → routes, layout, global styles
components/     → one folder per section (navbar, hero, about, skills, ...)
data/           → all editable content (profile, skills, experience, projects, achievements)
lib/            → utils.ts (cn helper), validations.ts (zod schemas)
public/         → resume PDF, images, favicon
```

All page content lives in `data/*.ts` — update those files to change copy,
skills, experience, or projects without touching component code.

## Design

- **Fonts**: Fraunces (display/headings), Inter (body), JetBrains Mono (tags,
  dates, labels) — self-hosted via `@fontsource`, no external font requests.
- **Theme**: dark/light toggle in the navbar, persisted to `localStorage`,
  respects system preference on first visit.
- **Visual identity**: a "payroll ledger" motif (ruled backgrounds, entry-code
  section labels, emerald + brass accent palette) tying the design back to
  your Payroll/HRMS domain experience.

## Build

```bash
npm run build
npm run start
```
