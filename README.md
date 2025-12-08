# Sebastian Wagner - Portfolio

Modernes Developer Portfolio mit Vue 3, TypeScript und GSAP-Animationen.

**Live:** [edv-wagner.com](https://edv-wagner.com)

## 🚀 Tech Stack

- **Vue 3.4** + **TypeScript 5.3** - Composition API
- **Vite 4.5** - Build Tool
- **Tailwind CSS 3.4** - Styling mit Dark Mode
- **Vue Router 4.3** - SPA Routing
- **Pinia 2.1** - State Management
- **GSAP 3.12** + **Motion One** - Animationen

## 📦 Installation

```bash
# Dependencies installieren
npm install

# Dev-Server starten (localhost:3000)
npm run dev

# Production Build
npm run build

# Build Preview
npm run preview
```

## 📁 Struktur

```
src/
├── components/          # UI-Komponenten (Navbar, Footer, etc.)
│   └── projects/
│       └── content-blocks/  # TextBlock, FeaturesBlock, MetricsBlock, etc.
├── pages/              # Home, ProjectDetail
├── sections/           # Hero, About, Experience, Projects, TechStack, Contact
├── content/            # projects.json, site-content.json
├── router/             # Vue Router Config
├── store/              # Pinia Stores (Theme)
└── types/              # TypeScript Definitions
```

## 📝 Content Management

### Projekt hinzufügen (`src/content/projects.json`)

```json
{
  "id": "1",
  "title": "Projektname",
  "description": "Kurzbeschreibung",
  "icon": "🚀",
  "image": "/projects/project/main.png",
  "images": ["/projects/project/screenshot-1.png"],
  "tags": ["Vue", "TypeScript"],
  "status": "live",
  "featured": true,
  "contentBlocks": [
    {
      "type": "text",
      "content": "Projektbeschreibung..."
    },
    {
      "type": "features",
      "title": "Features",
      "layout": "grid",
      "columns": 2,
      "items": [
        {
          "icon": "⚡",
          "title": "Feature",
          "description": "Beschreibung"
        }
      ]
    }
  ]
}
```

**Status-Optionen:**
- `live` - 🚀 Produktiv (Lila)
- `in-progress` - 🟡 In Entwicklung (Gelb mit Puls)
- `planned` - 🔮 Geplant (Blau)

**ContentBlock-Typen:**
- `text` - Textabschnitt
- `features` - Features-Grid mit Icons
- `metrics` - Kennzahlen (z.B. Performance)
- `workflow` - Schritt-für-Schritt Prozess
- `callout` - Hervorgehobener Hinweis (info/success/warning/error)

### Site Content (`src/content/site-content.json`)

```json
{
  "hero": {
    "name": "Sebastian Wagner",
    "role": "Software Developer",
    "tagline": "Lösungsorientiert entwickeln.",
    "description": "5+ Jahre Erfahrung"
  },
  "contact": {
    "email": "mail@example.com",
    "linkedin": "https://linkedin.com/in/username"
  }
}
```

## ✨ Features

- 🎨 Modern Design mit Dark Mode
- ⚡ Blitzschnell (Vite + Code-Splitting)
- 🎭 GSAP-Animationen mit ScrollTrigger
- 📱 100% Responsive
- 🔍 SEO-optimiert (Meta Tags, Schema.org)
- 🚀 Projekt-Status-System (Live, In Progress, Planned)
- 🖼️ Bildergalerie mit Lightbox
- 📄 ContentBlocks für flexible Projektseiten

## 🏗️ Build & Deployment

```bash
npm run build
# Output → dist/
```

Deploy auf Vercel, Netlify, CloudFlare Pages oder beliebigen statischen Hosting.

## 📄 Lizenz

MIT License

## 👤 Autor

**Sebastian Wagner**
- 🌐 [edv-wagner.com](https://edv-wagner.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/sebastian-wagner-3b332025a/)
- 🐙 [GitHub](https://github.com/blackburn2601)
- 📧 swagner@edv-wagner.com

---

Built with ❤️ using Vue 3, TypeScript & Tailwind CSS
