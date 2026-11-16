<div align="center">

# Sebastian Wagner | Portfolio

**Personal developer portfolio** built with Vue 3, TypeScript and GSAP. One page, content-driven, light and dark theme.

[![Live](https://img.shields.io/badge/live-edv--wagner.com-0ea5e9)](https://edv-wagner.com)
![Vue](https://img.shields.io/badge/Vue-3.4-42b883)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178c6)
![Vite](https://img.shields.io/badge/Vite-4.5-646cff)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

</div>

---

## About

A static single-page portfolio: a landing page with Hero, About, Experience, Projects, Tech Stack
and Contact sections, plus a detail page per project. There is no backend and no CMS. All
project content lives in one JSON file and is rendered by a small set of typed content-block
components, so adding a project means editing data, not templates.

The site is written in German, because it is aimed at German-speaking employers and clients.
Live at **[edv-wagner.com](https://edv-wagner.com)**.

## Screenshots

|  |  |
|:--:|:--:|
| ![Hero, light](docs/screenshots/hero.png) | ![Hero, dark](docs/screenshots/hero-dark.png) |
| **Hero** — light theme | **Hero** — dark theme, follows the system preference |

<div align="center">
<img src="docs/screenshots/about.png" alt="About section" width="70%">
<br><em><strong>Über mich</strong> — About section</em>
</div>

## Features

- **Light and dark theme** — Pinia store, applied through Tailwind's `dark` class, persisted to `localStorage`, defaults to the system preference
- **Scroll-driven animation** — GSAP with ScrollTrigger for section reveals, reusable helpers in `src/lib/animations.ts`
- **Content-block project pages** — `text`, `features`, `metrics`, `workflow` and `callout` blocks described in JSON and rendered by typed components
- **Project status badges** — `live`, `in-progress` and `planned`
- **Image gallery with lightbox** on project pages
- **Code-split routes** — the homepage and each project page load as separate chunks
- **Open Graph meta tags** for link previews

## Tech stack

| | |
|---|---|
| Framework | Vue 3.4 (Composition API) · Vue Router 4 · Pinia 2 |
| Language | TypeScript 5.3, type-checked with `vue-tsc` as part of the build |
| Build | Vite 4.5 |
| Styling | Tailwind CSS 3.4 with custom `primary` / `dark` colour scales and fonts |
| Animation | GSAP 3.12 + ScrollTrigger · Motion One |
| Lint | ESLint |

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # type-check, then build to dist/
npm run preview   # serve the production build locally
npm run lint
```

The output in `dist/` is plain static files and can be hosted anywhere (Vercel, Netlify,
Cloudflare Pages, any web server).

## Project structure

```
src/
├── components/          shared UI: Navbar, Footer, ScrollProgress, WaveDivider, CustomCursor, PageTransition
│   └── projects/
│       └── content-blocks/   Text, Features, Metrics, Workflow, Callout
├── pages/               router views: Home, ProjectDetail
├── sections/            homepage sections: Hero, About, Experience, Projects, TechStack, Contact
├── content/             projects.json: the single source for project data
├── lib/                 animation helpers
├── router/              routes; /about, /projects, /contact redirect to homepage anchors
├── store/               Pinia theme store
└── types/               TypeScript types for projects and content blocks
```

## Adding a project

Add an entry to `src/content/projects.json`. The detail page is composed from its `contentBlocks`:

```json
{
  "id": "8",
  "title": "Project name",
  "description": "One-line summary",
  "icon": "🚀",
  "image": "/projects/project/main.png",
  "tags": ["Vue", "TypeScript"],
  "status": "live",
  "featured": true,
  "contentBlocks": [
    { "type": "text", "content": "What it is and why it exists." },
    {
      "type": "features",
      "title": "Features",
      "layout": "grid",
      "columns": 2,
      "items": [{ "icon": "⚡", "title": "Feature", "description": "What it does" }]
    }
  ]
}
```

Block types: `text`, `features` (icon grid), `metrics` (key figures), `workflow` (step by step),
`callout` (`info` / `success` / `warning` / `error`). The TypeScript definitions are in
`src/types/index.ts`.

## License

MIT

## Author

**Sebastian Wagner** · [edv-wagner.com](https://edv-wagner.com) · [LinkedIn](https://www.linkedin.com/in/sebastian-wagner-3b332025a/) · [GitHub](https://github.com/blackburn2601)
