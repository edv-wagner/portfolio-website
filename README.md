# Sebastian Wagner - Portfolio Website

> Modernes, hochperformantes Developer Portfolio mit Vue 3, TypeScript und fortgeschrittenen Animationen

[![Vue 3](https://img.shields.io/badge/Vue-3.4.21-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-4.5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 📋 Inhaltsverzeichnis

- [Überblick](#-überblick)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Projektstruktur](#-projektstruktur)
- [Installation](#-installation)
- [Entwicklung](#-entwicklung)
- [Content Management](#-content-management)
- [Build & Deployment](#-build--deployment)
- [Architektur-Details](#-architektur-details)
- [Performance](#-performance)
- [Browser-Support](#-browser-support)

---

## 🌟 Überblick

Professionelles Portfolio-Projekt für einen Software Developer mit 7+ Jahren Erfahrung. Die Website präsentiert Projekte, technische Skills, Berufserfahrung und bietet eine moderne, animierte Benutzererfahrung.

**Live Demo:** [edv-wagner.com](https://edv-wagner.com)

### Highlights

- 🎨 **Modernes Design** - Inspiriert von Linear, Vercel und Apple
- ⚡ **Blitzschnell** - Vite, Code-Splitting, optimierte Assets
- 🎭 **Animations-Power** - GSAP + Motion One für flüssige Übergänge
- 📱 **100% Responsive** - Mobile-First Ansatz
- 🌓 **Dark Mode** - Systemeinstellung + manueller Toggle
- 🔍 **SEO-optimiert** - Meta Tags, Open Graph, Schema.org
- ♿ **Barrierefrei** - Semantisches HTML, Keyboard-Navigation

---

## ✨ Features

### Core Features

#### 🏠 **Hero Section**
- Animierte Textenthüllung mit GSAP Timeline
- Parallax-Effekte und floatende Elemente
- Responsive Typography mit Cal Sans + Inter
- Call-to-Action Buttons mit Hover-Effekten

#### 👤 **About Section**
- Persönliche Vorstellung und Highlights
- Animierte Content-Blöcke mit ScrollTrigger
- Skill-Badges und Schwerpunkte
- Staggered Entrance Animations

#### 💼 **Experience Section**
- Interaktive Timeline mit vollständiger Berufslaufbahn
- Expandable Job-Cards mit Details
- Zeitperioden-Visualisierung
- Tags für verwendete Technologien

#### 💻 **Projects Section**
- **Projekt-Status-System:**
  - 🚀 **Live** - Produktiv im Einsatz (Lila Badge)
  - 🟡 **In Progress** - In Entwicklung (Gelb mit Puls)
  - 🔮 **Planned** - Geplante Projekte (Blau)
- 3D-Tilt Hover-Effekte auf Projektkacheln
- Responsive Grid-Layout (max. Breite für Desktop)
- Tech-Stack Badges pro Projekt
- Maximale Breite mit Button-Ausrichtung

#### 📄 **Projekt-Detailansicht**
- **Content-Blocks System:**
  - `TextBlock` - Formatierte Textabschnitte
  - `FeaturesBlock` - Grid/List von Features mit Icons
  - `MetricsBlock` - Kennzahlen-Darstellung (Hashrate, Performance, etc.)
  - `WorkflowBlock` - Schritt-für-Schritt Prozess-Visualisierung
  - `CalloutBlock` - Hervorgehobene Hinweise (Info, Success, Warning, Error)
- **Bildergalerie:**
  - Hauptbild mit fester Höhe (500px)
  - Thumbnail-Grid für Bildwechsel
  - Fullscreen-Lightbox mit Keyboard-Navigation (←/→/Esc)
  - Bilderzähler und Navigationspfeile
  - `object-contain` für vollständige Bildanzeige
- Status-Badge im Header
- Responsive Layout für alle Bildschirmgrößen

#### 🛠️ **Tech Stack Section**
- Kategorisierte Skill-Darstellung (Frontend, Backend, DevOps, Security, Database)
- Icon-Grid mit Hover-Tooltips
- Proficiency-Levels pro Technologie
- Staggered Entrance Animations

#### 📧 **Contact Section**
- Kontakt-Kacheln (E-Mail, LinkedIn)
- Horizontales Layout auch auf Mobile
- Responsive Padding und Schriftgrößen
- Hover-Effekte und Icons

### UI/UX Features

#### 🎯 **Custom Cursor**
- Magnetische Hover-Effekte auf interaktiven Elementen
- Smooth Cursor-Tracking mit GSAP
- Verschiedene Cursor-States
- Nur auf Desktop aktiv

#### 📊 **Scroll Progress**
- Visueller Fortschritts-Indikator
- Farbverlauf (Gradient)
- Smooth Transitions

#### 🎬 **Page Transitions**
- Overlay-Animationen beim Seitenwechsel
- GSAP-basierte Timeline-Animationen
- Smooth Route-Übergänge

#### 🧭 **Navigation**
- Auto-hiding Navbar bei Scroll
- Smooth-Scroll zu Sections
- Mobile-Burger-Menu
- Theme-Toggle (Dark/Light)

#### 🌊 **Wave Dividers**
- SVG-basierte wellenförmige Übergänge
- Anpassbare Farben
- Smooth Visual Flow zwischen Sections

---

## 🚀 Tech Stack

### Frontend Framework
- **Vue 3.4.21** - Composition API, Script Setup
- **TypeScript 5.3** - Strikte Type-Safety
- **Vue Router 4.3** - SPA-Routing mit Page Transitions

### Build Tools & Development
- **Vite 4.5** - Next-Gen Frontend Tooling
  - HMR (Hot Module Replacement)
  - Code Splitting (vue-vendor, animation-vendor)
  - Optimized Production Builds
- **vue-tsc 1.8** - Vue TypeScript Compiler

### Styling
- **Tailwind CSS 3.4** - Utility-First CSS Framework
  - Custom Color Palette (Primary, Dark Shades)
  - Custom Animations (fade-in, slide-up, float, glow)
  - Dark Mode Support (`darkMode: 'class'`)
  - Custom Fonts (Inter, Cal Sans)
- **PostCSS 8.4** + **Autoprefixer 10.4**

### State Management & Data
- **Pinia 2.1.7** - Vue State Management
  - Theme Store (Dark/Light Mode)
- **JSON-based Content Management**
  - `projects.json` - Projekt-Daten mit ContentBlocks
  - `site-content.json` - Seiteninhalt und Texte

### Animation Libraries
- **GSAP 3.12.5** - Professional Animation Library
  - ScrollTrigger Plugin für Scroll-Animationen
  - Timeline-basierte Animationen
  - 3D-Transforms und Tilt-Effekte
- **Motion One 10.18** - Web Animations API Wrapper
  - Deklarative Animationen
  - Performance-optimiert

### Code Quality
- **ESLint 8.57** - Code Linting
  - Vue Plugin 9.23
  - TypeScript ESLint 7.3
- **Prettier** (implizit via ESLint)

### SEO & Meta
- **Open Graph Tags** - Social Media Previews
- **Twitter Cards** - Twitter-optimierte Previews
- **Schema.org JSON-LD** - Strukturierte Daten für Suchmaschinen
- **Canonical URLs** - Duplicate Content Prevention

---

## 📁 Projektstruktur

```
dev-website/
├── public/                        # Statische Assets (werden nicht verarbeitet)
│   ├── favicon.svg
│   ├── profile.jpg
│   ├── Lebenslauf.pdf
│   └── projects/                  # Projekt-Screenshots
│       ├── dropcrypt/
│       ├── poolparty/
│       └── xmr-rig/
│
├── src/
│   ├── App.vue                    # Root-Komponente
│   ├── main.ts                    # Application Entry Point
│   │
│   ├── assets/                    # Verarbeitete Assets
│   │
│   ├── components/                # Wiederverwendbare Komponenten
│   │   ├── CustomCursor.vue       # Magnetischer Custom Cursor
│   │   ├── Footer.vue             # Footer mit Links
│   │   ├── Navbar.vue             # Navigation mit Auto-Hide
│   │   ├── PageTransition.vue     # Route-Transition Overlay
│   │   ├── ScrollProgress.vue     # Scroll-Fortschrittsbalken
│   │   ├── WaveDivider.vue        # SVG Wave-Divider
│   │   └── projects/
│   │       └── content-blocks/    # ContentBlock-Komponenten
│   │           ├── CalloutBlock.vue
│   │           ├── FeaturesBlock.vue
│   │           ├── MetricsBlock.vue
│   │           ├── TextBlock.vue
│   │           └── WorkflowBlock.vue
│   │
│   ├── composables/               # Vue Composables (derzeit leer)
│   │
│   ├── content/                   # JSON Content Management
│   │   ├── projects.json          # Projekt-Daten mit ContentBlocks
│   │   └── site-content.json      # Hero, About, Contact Content
│   │
│   ├── lib/                       # Utility Functions & Animations
│   │   ├── animations.ts          # GSAP Animation Helpers
│   │   └── utils.ts               # Utility Functions
│   │
│   ├── pages/                     # Routen-Komponenten
│   │   ├── Home.vue               # Startseite (alle Sections)
│   │   ├── ProjectDetail.vue      # Projekt-Detailansicht
│   │   └── Test.vue               # Test-Page
│   │
│   ├── router/                    # Vue Router Config
│   │   └── index.ts               # Routes & Navigation Guards
│   │
│   ├── sections/                  # Große Seitenabschnitte
│   │   ├── Hero.vue               # Hero mit Intro-Animation
│   │   ├── About.vue              # Über mich Sektion
│   │   ├── Experience.vue         # Berufserfahrung Timeline
│   │   ├── Projects.vue           # Projekt-Grid mit Status-Badges
│   │   ├── TechStack.vue          # Technologie-Skills Grid
│   │   └── Contact.vue            # Kontakt-Informationen
│   │
│   ├── store/                     # Pinia State Management
│   │   └── theme.ts               # Theme Store (Dark/Light)
│   │
│   ├── styles/                    # Global Styles
│   │   └── main.css               # Tailwind Imports + Custom CSS
│   │
│   └── types/                     # TypeScript Type Definitions
│       └── index.ts               # Interfaces für Project, ContentBlock, etc.
│
├── dist/                          # Production Build Output
│
├── index.html                     # HTML Entry mit SEO Meta Tags
├── package.json                   # Dependencies & Scripts
├── package-lock.json
│
├── vite.config.ts                 # Vite Konfiguration
├── tsconfig.json                  # TypeScript Config
├── tsconfig.node.json             # TS Config für Node
├── tailwind.config.cjs            # Tailwind Konfiguration
├── postcss.config.cjs             # PostCSS Config
├── .eslintrc.cjs                  # ESLint Konfiguration
│
├── .gitignore
└── README.md                      # Diese Datei
```

---

## 🔧 Installation

### Voraussetzungen

- **Node.js** >= 18.0.0
- **npm** oder **yarn**

### Setup

```bash
# Repository klonen
git clone <repository-url>
cd dev-website

# Dependencies installieren
npm install

# Development Server starten
npm run dev
```

Der Dev-Server läuft auf `http://localhost:3000` und öffnet sich automatisch im Browser.

---

## 💻 Entwicklung

### Verfügbare Scripts

```bash
# Development Server mit HMR
npm run dev

# TypeScript Type-Checking + Production Build
npm run build

# Production Build Preview
npm run preview

# Code Linting (ESLint mit Auto-Fix)
npm run lint
```

### Development Workflow

1. **Komponenten entwickeln:**
   - Neue Komponenten in `src/components/` erstellen
   - TypeScript-Types in `src/types/index.ts` definieren

2. **Content anpassen:**
   - Projekte in `src/content/projects.json` bearbeiten
   - Seiteninhalt in `src/content/site-content.json` anpassen

3. **Styling:**
   - Tailwind Utility Classes verwenden
   - Custom Styles in `src/styles/main.css`
   - Theme-Anpassungen in `tailwind.config.cjs`

4. **Animationen:**
   - GSAP für komplexe Timeline-Animationen
   - Motion One für einfache Component-Animationen
   - ScrollTrigger für Scroll-basierte Effekte

---

## 📝 Content Management

### Projekte verwalten (`src/content/projects.json`)

#### Projekt mit ContentBlocks

```json
{
  "id": "1",
  "title": "DropCrypt",
  "description": "Kurzbeschreibung für Kachel",
  "icon": "🔐",
  "image": "/projects/dropcrypt/main.png",
  "images": [
    "/projects/dropcrypt/screenshot-1.png",
    "/projects/dropcrypt/screenshot-2.png"
  ],
  "tags": ["PHP", "Symfony", "Security", "AES"],
  "status": "live",
  "featured": true,
  "link": "https://example.com",
  "github": "https://github.com/user/repo",
  "contentBlocks": [
    {
      "type": "text",
      "content": "Einleitungstext mit Details..."
    },
    {
      "type": "features",
      "title": "Features",
      "layout": "grid",
      "columns": 2,
      "items": [
        {
          "icon": "🔐",
          "title": "Feature Name",
          "description": "Feature Beschreibung"
        }
      ]
    },
    {
      "type": "metrics",
      "title": "Performance",
      "columns": 3,
      "items": [
        {
          "icon": "⚡",
          "label": "Hashrate",
          "value": "14.000 H/s"
        }
      ]
    },
    {
      "type": "workflow",
      "title": "Prozess",
      "steps": [
        {
          "number": 1,
          "title": "Schritt 1",
          "description": "Beschreibung",
          "icon": "🧪"
        }
      ]
    },
    {
      "type": "callout",
      "style": "success",
      "title": "Hinweis",
      "content": "Wichtige Information..."
    }
  ]
}
```

#### Status-Optionen

- **`live`** - 🚀 Produktiv im Einsatz (Lila Badge)
- **`in-progress`** - 🟡 In Entwicklung (Gelb mit Puls-Animation)
- **`planned`** - 🔮 Geplant (Blau)
- Kein Status = Kein Badge

### Site Content (`src/content/site-content.json`)

```json
{
  "hero": {
    "name": "Sebastian Wagner",
    "role": "Software Developer",
    "tagline": "Lösungsorientiert entwickeln. Zuverlässig liefern.",
    "description": "5+ Jahre Entwicklung – von Inhouse bis Enterprise"
  },
  "about": {
    "short": "Über mich Text...",
    "highlights": ["Highlight 1", "Highlight 2"]
  },
  "contact": {
    "email": "mail@example.com",
    "github": "https://github.com/username",
    "linkedin": "https://linkedin.com/in/username"
  }
}
```

---

## 🏗️ Build & Deployment

### Production Build

```bash
# TypeScript Check + Build
npm run build

# Output: dist/ Verzeichnis
```

### Build-Optimierungen

- **Code Splitting:**
  - `vue-vendor.js` - Vue, Vue Router, Pinia
  - `animation-vendor.js` - GSAP, Motion One
- **Asset Optimization:**
  - Minifizierte CSS & JS
  - Optimierte Bilder
  - Tree-Shaking für ungenutzten Code
- **Target:** ES Next für moderne Browser

### Deployment

**Statische Hosting-Plattformen:**
- Vercel (empfohlen)
- Netlify
- GitHub Pages
- CloudFlare Pages

**Beispiel: Vercel**
```bash
# Vercel CLI installieren
npm i -g vercel

# Deployen
vercel
```

**Beispiel: Build-Output verwenden**
```bash
npm run build
# dist/ Ordner auf Server hochladen
```

---

## 🏛️ Architektur-Details

### Content-Blocks System

Flexibles System für dynamische Projektseiten:

#### Block-Typen

1. **TextBlock** - Formatierte Textabschnitte
2. **FeaturesBlock** - Grid/List von Features mit Icons
3. **MetricsBlock** - Kennzahlen (3-4 Spalten)
4. **WorkflowBlock** - Schritt-für-Schritt Prozesse
5. **CalloutBlock** - Hervorgehobene Hinweise

#### Vorteile

- ✅ Wiederverwendbare Komponenten
- ✅ Konsistentes Design
- ✅ Einfache Content-Pflege via JSON
- ✅ TypeScript-Type-Safety

### State Management

**Pinia Store (Theme):**
- Dark/Light Mode Toggle
- System Preference Detection
- LocalStorage Persistence

### Routing

**Vue Router Setup:**
- Hash-Mode für statisches Hosting
- Lazy Loading von Routes
- Smooth Scroll zu Sections
- Page Transitions

---

## ⚡ Performance

### Lighthouse Scores (Desktop)

- 🟢 **Performance:** 95+
- 🟢 **Accessibility:** 90+
- 🟢 **Best Practices:** 95+
- 🟢 **SEO:** 100

### Optimierungen

- ✅ Code Splitting (Vendor Chunks)
- ✅ Lazy Loading (Routes, Images)
- ✅ GPU-accelerierte Animationen (transform, opacity)
- ✅ Optimierte Bundle-Größe
- ✅ Preconnect für Google Fonts
- ✅ Minifizierte Assets

### Metriken

- **First Contentful Paint:** < 1.0s
- **Time to Interactive:** < 2.0s
- **Total Bundle Size:** ~300KB (gzipped)

---

## 🌐 Browser-Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile Safari (iOS 14+)
- ✅ Chrome Mobile

**Nicht unterstützt:**
- Internet Explorer 11
- Legacy-Browser ohne ES6-Support

---

## 📄 SEO

### Implementierte Features

- ✅ **Meta Tags** (Title, Description, Keywords)
- ✅ **Open Graph** (Facebook, LinkedIn)
- ✅ **Twitter Cards**
- ✅ **Schema.org JSON-LD** (Person Markup)
- ✅ **Canonical URLs**
- ✅ **Robots Meta Tag**
- ✅ **Semantic HTML**
- ✅ **Alt-Tags für Bilder**

### index.html Highlights

```html
<!-- SEO -->
<meta name="description" content="Sebastian Wagner - Fullstack Developer mit 7+ Jahren Erfahrung.">
<link rel="canonical" href="https://edv-wagner.com">

<!-- Open Graph -->
<meta property="og:title" content="Sebastian Wagner - Fullstack Developer">
<meta property="og:image" content="https://edv-wagner.com/profile.jpg">

<!-- Schema.org JSON-LD -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Sebastian Wagner",
  "jobTitle": "Software Developer",
  "knowsAbout": ["PHP", "Symfony", "Docker", "Vue.js"]
}
</script>
```

---

## 🎨 Styling & Theming

### Tailwind Customization

**Custom Colors:**
```javascript
// tailwind.config.cjs
colors: {
  primary: { /* Blau-Töne */ },
  dark: { /* Grau-Töne für Dark Mode */ }
}
```

**Custom Animations:**
- `animate-fade-in`
- `animate-slide-up`
- `animate-float`
- `animate-glow`

### Dark Mode

```javascript
// Tailwind Dark Mode: Class-basiert
darkMode: 'class'

// Toggle via Pinia Store
const themeStore = useThemeStore()
themeStore.toggleTheme()
```

---

## 🔐 Best Practices

### Code Quality

- ✅ TypeScript Strict Mode
- ✅ ESLint mit Vue + TypeScript Rules
- ✅ Composition API (Script Setup)
- ✅ Type-safe Props & Emits

### Performance

- ✅ Virtual Scrolling (wo nötig)
- ✅ Lazy Loading von Routes
- ✅ Code Splitting
- ✅ Optimierte Bilder (WebP)

### Accessibility

- ✅ Semantic HTML (`<section>`, `<nav>`, `<footer>`)
- ✅ ARIA Labels
- ✅ Keyboard Navigation
- ✅ Focus States
- ✅ Alt-Tags

---

## 🐛 Troubleshooting

### HMR funktioniert nicht

```bash
# Vue Server neustarten
npm run dev
```

### TypeScript Errors

```bash
# Type-Check ausführen
npx vue-tsc --noEmit
```

### Build-Fehler

```bash
# Dependencies neu installieren
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Ressourcen & Inspiration

### Design Inspiration
- [Linear.app](https://linear.app)
- [Vercel.com](https://vercel.com)
- [Apple.com](https://www.apple.com)

### Libraries Dokumentation
- [Vue 3 Docs](https://vuejs.org/)
- [GSAP Docs](https://greensock.com/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev/)

---

## 📝 Lizenz

**MIT License**

Copyright (c) 2024 Sebastian Wagner

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.

---

## 👤 Autor

**Sebastian Wagner**
- 🌐 Website: [edv-wagner.com](https://edv-wagner.com)
- 💼 LinkedIn: [Sebastian Wagner](https://www.linkedin.com/in/sebastian-wagner-3b332025a/)
- 🐙 GitHub: [@blackburn2601](https://github.com/blackburn2601)
- 📧 E-Mail: swagner@edv-wagner.com

---

## 🙏 Danksagungen

Dieses Projekt verwendet folgende großartige Open-Source-Technologien:
- Vue.js Team für das fantastische Framework
- GSAP Team für die beste Animation-Library
- Tailwind CSS Team für das utility-first CSS Framework
- Vite Team für das blitzschnelle Build-Tool

---

<div align="center">

**Gebaut mit ❤️ unter Verwendung von Vue 3, TypeScript, Tailwind CSS und GSAP**

⭐ Star dieses Projekt, wenn es dir gefällt!

</div>
