# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Dev server at localhost:3000 (opens browser automatically)
npm run build     # Type-check (vue-tsc) then build to dist/
npm run preview   # Preview production build locally
npm run lint      # ESLint with auto-fix (.vue, .ts, .js)
```

There are no tests in this project.

## Architecture

Single-page Vue 3 portfolio app with hash-based section navigation. The only true routes are `/` (Home) and `/projects/:id` (ProjectDetail); all other paths (`/about`, `/contact`, `/projects`) redirect to `/#section-name` anchors.

**Data flow:** All content lives in JSON files under `src/content/`. Components read from these directly — there is no API or backend.

- `src/content/projects.json` — project data consumed by the Projects section and ProjectDetail page
- `src/content/site-content.json` — hero, about, and contact data (if present)

**Page/section split:** `src/pages/` contains full router views (Home, ProjectDetail). `src/sections/` contains the large homepage sections (Hero, About, Experience, Projects, TechStack, Contact) that are composed inside `Home.vue`. `src/components/` holds shared UI (Navbar, Footer, ScrollProgress, WaveDivider, CustomCursor, PageTransition).

**ProjectDetail content blocks:** Projects can define a `contentBlocks` array in `projects.json`. Each block has a `type` field (`text`, `features`, `metrics`, `workflow`, `callout`) rendered by the matching component in `src/components/projects/content-blocks/`. Types and interfaces for all blocks are in `src/types/index.ts`.

**Theme:** Pinia store at `src/store/theme.ts` manages light/dark mode. Theme is applied via the `dark` class on `<html>` (Tailwind `darkMode: 'class'`). Persisted to `localStorage`; defaults to system preference.

**Animations:** GSAP is the primary animation library (`src/lib/animations.ts` exports reusable helpers). Motion One (`motion` package) is also available. ScrollTrigger is used inside section components for scroll-driven reveals.

**Path alias:** `@` maps to `src/` (configured in `vite.config.ts`).

**Tailwind customization:** Custom color scales `primary` (sky-blue) and `dark` (slate), custom fonts `sans` (Inter) and `display` (Cal Sans), and named animations (`float`, `glow`, etc.) are defined in `tailwind.config.cjs`.

## Writing Style

- Do not use dashes as Gedankenstriche in any user-visible text — this includes both the hyphen `-` and the en dash `–`. Use a comma, colon, or restructure the sentence instead. For date ranges use "bis" (e.g. "2021 bis 2023"). For title separators (browser `<title>`, `document.title`) use `|`.

## Adding a Project

Add an entry to `src/content/projects.json`. Required fields: `id`, `title`, `description`, `image`, `tags`, `featured`. Optional: `icon`, `images`, `contentBlocks`, `link`, `github`, `status` (`live` | `in-progress` | `planned`), `longDescription`.

Project images go in `public/projects/<project-slug>/`.
