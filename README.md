# Sebastian Wagner - Portfolio Website

A modern, high-performance personal developer portfolio built with cutting-edge web technologies.

## 🚀 Tech Stack

- **Vue.js 3** - Composition API
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vue Router** - SPA routing with page transitions
- **Pinia** - State management
- **GSAP** - Professional-grade animations
- **Motion One** - Component-level animations
- **ScrollTrigger** - Scroll-based animations

## ✨ Features

- 🎨 **Modern Design** - Inspired by linear.app, vercel.com, and apple.com
- 🌓 **Dark/Light Mode** - Smooth theme switching with system preference detection
- ✨ **Advanced Animations** - GSAP timelines, ScrollTrigger, and Motion One
- 🎯 **Custom Cursor** - Magnetic hover effects and smooth tracking
- 📱 **Fully Responsive** - Mobile-first design approach
- ⚡ **Performance Optimized** - Code splitting, lazy loading, and GPU acceleration
- 🔍 **SEO Ready** - Meta tags, OpenGraph, and semantic HTML
- ♿ **Accessible** - WCAG compliant with keyboard navigation

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎯 Project Structure

```
├── public/              # Static assets
├── src/
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # Reusable components
│   │   ├── CustomCursor.vue
│   │   ├── Navbar.vue
│   │   ├── PageTransition.vue
│   │   └── ScrollProgress.vue
│   ├── content/        # JSON content
│   │   ├── projects.json
│   │   └── site-content.json
│   ├── pages/          # Page components
│   │   ├── Home.vue
│   │   ├── Projects.vue
│   │   ├── About.vue
│   │   └── Contact.vue
│   ├── router/         # Vue Router configuration
│   ├── sections/       # Page sections
│   │   ├── Hero.vue
│   │   ├── About.vue
│   │   ├── Projects.vue
│   │   ├── TechStack.vue
│   │   └── Contact.vue
│   ├── store/          # Pinia stores
│   │   └── theme.ts
│   ├── styles/         # Global styles
│   │   └── main.css
│   ├── types/          # TypeScript types
│   │   └── index.ts
│   ├── App.vue         # Root component
│   └── main.ts         # Application entry
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Key Features Explained

### Hero Section
- Animated text reveal with staggered characters
- Parallax floating elements
- Mouse-reactive background
- GSAP timeline intro animation

### About Section
- Animated timeline with scroll triggers
- Staggered content reveals
- Interactive highlight cards

### Projects Section
- 3D tilt effect on hover
- Smooth card animations
- Tech stack badges
- Responsive grid layout

### Tech Stack Section
- Icon grid with tooltips
- Staggered entrance animations
- Category-based organization
- Hover effects

### Contact Section
- Working contact form with validation
- Animated success/error states
- Contact information display
- Form submission handling

### Global Features
- Custom animated cursor with magnetic hover
- Scroll progress indicator
- Page transition overlay
- Auto-hiding navbar on scroll down
- Smooth scrolling behavior
- Noise texture overlay

## 🔧 Configuration

### Theme Customization
Edit `tailwind.config.js` to customize colors, fonts, and animations.

### Content Management
Update content in `src/content/*.json` files to change text, projects, and personal information.

### Animation Settings
Adjust GSAP and Motion One parameters in individual component files.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Performance

- Lighthouse Score: 95+ (Performance)
- First Contentful Paint: < 1s
- Time to Interactive: < 2s
- Code splitting for optimal loading
- GPU-accelerated animations
- Lazy loading for images and routes

## 📄 License

MIT License - feel free to use this project as a template for your own portfolio!

## 👤 Author

**Sebastian Wagner**
- Website: [edv-wagner.com](https://edv-wagner.com)
- GitHub: [@sebastianwagner](https://github.com/sebastianwagner)
- LinkedIn: [Sebastian Wagner](https://linkedin.com/in/sebastianwagner)

---

Built with ❤️ using Vue 3, TypeScript, Tailwind CSS, and GSAP

