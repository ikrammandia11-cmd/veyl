# VEYL — Digital Literary & Worldbuilding Platform

> *"Enter another world. Every story hides a world."*

VEYL is a dark-luxury literary publication, worldbuilding archive, reading room, author studio, and spoiler-aware reading circle built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Visual Identity
- **Ink Black (`#111116`)** — Primary dark ground
- **Parchment (`#E9E0D4`)** — Literary primary ink & highlights
- **Antique Bronze (`#776452`)** — Subtle rules, borders & restrained accents
- **Midnight Plum (`#393044`)** — Atmospheric gradients, badges & imprints

## Included Routes & Experiences
- `/` — Editorial Homepage with flagship spotlight, continue reading, trending novels, collections & featured authors
- `/discover` — Search & multi-axis filtering across genres, editorial atmospheres, status, and edition origin
- `/novel/[slug]` — Novel dossier with chapters, **Story DNA**, **World Atlas** (locations & timeline), cast, and reviews
- `/author/[username]` — Author profile & published catalogue
- `/read/[novel]/[chapter]` — Private Reading Room with Dark / Sepia / Light themes, `Aa` typography & column controls, passage bookmarks, private notes, and distraction-free fullscreen mode
- `/my/library` — Personal reading shelf, history, saved novels, and bookmarks
- `/studio` — Author Studio with debounced autosaving **Manuscript Editor**, **Character Builder**, **World Atlas Builder**, and **Publishing & Rights Checklist**
- `/circle` — VEYL Circle community feed & spoiler-shielded reading clubs
- `/login` — Member sign-in, account creation, and genre onboarding

## Local Development
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment
This project is ready to deploy on **Vercel**, **Netlify**, **Cloudflare Pages**, or any Node.js hosting provider supporting Next.js 15:
```bash
npm run build
npm run start
```
