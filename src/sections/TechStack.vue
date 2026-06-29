<template>
  <section id="techstack" ref="sectionRef" class="section bg-white dark:bg-dark-950 relative py-12 md:py-32">
    <div class="container-custom">
      <!-- Section Title -->
      <div ref="titleRef" class="text-center mb-16 opacity-0">
        <h2 class="text-3xl md:text-6xl font-bold mb-4">
          Tech <span class="gradient-text-primary">Stack</span>
        </h2>
      </div>

      <!-- Tech Grid -->
      <div class="max-w-5xl mx-auto">
        <div
          v-for="category in categories"
          :key="category.name"
          class="mb-12"
        >
          <h3 class="text-lg md:text-xl font-bold mb-4 text-center">{{ category.name }}</h3>
          <div
            ref="techGrids"
            class="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 opacity-0"
          >
            <div
              v-for="tech in category.items"
              :key="tech.name"
              class="tech-item glass p-3 rounded-lg flex flex-col items-center justify-center cursor-hover-target group"
              @mouseenter="handleTechHover"
              @mouseleave="handleTechLeave"
            >
              <div class="text-2xl md:text-3xl mb-2 transition-transform duration-300 group-hover:scale-110">
                {{ tech.icon }}
              </div>
              <span class="text-xs font-semibold text-center leading-tight">{{ tech.name }}</span>
              
              <!-- Tooltip -->
              <div class="tooltip opacity-0 group-hover:opacity-100 absolute -top-10 bg-dark-900 dark:bg-dark-100 text-dark-50 dark:text-dark-900 px-2 py-1 rounded text-xs font-medium whitespace-nowrap pointer-events-none transition-opacity duration-300 z-10">
                {{ tech.description }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Wavy Divider to Contact Section -->
    <WaveDivider color="light" />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WaveDivider from '@/components/WaveDivider.vue'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const techGrids = ref<HTMLElement[]>([])

interface Tech {
  name: string
  icon: string
  description: string
}

interface Category {
  name: string
  items: Tech[]
}

const categories: Category[] = [
  {
    name: 'Paradigmen & Sprachen',
    items: [
      { name: 'OOP', icon: '🎯', description: 'Objektorientierte Programmierung' },
      { name: 'MVC-Pattern', icon: '🔄', description: 'Model-View-Controller Architekturmuster' },
      { name: 'PHP', icon: '🐘', description: 'Serverseitige Programmiersprache' },
      { name: 'JavaScript', icon: '🟨', description: 'Web-Programmiersprache' },
      { name: 'Python', icon: '🐍', description: 'Scripting' },
      { name: 'Java', icon: '☕', description: 'Backend-Programmiersprache (Basics)' },
      { name: 'C#', icon: '🎮', description: '.NET, Windows Forms' }
    ]
  },
  {
    name: 'Frontend',
    items: [
      { name: 'Vue.js', icon: '🟩', description: 'JavaScript Frontend Framework (Basics)' },
      { name: 'Twig', icon: '🍃', description: 'Template Engine für PHP' },
      { name: 'HTML5', icon: '🌐', description: 'Strukturierte Webentwicklung' },
      { name: 'CSS3 / SCSS', icon: '🎨', description: 'Layout & Styling' }
    ]
  },
  {
    name: 'Backend & APIs',
    items: [
      { name: 'Symfony', icon: '🎼', description: 'PHP Enterprise Framework' },
      { name: 'Node.js', icon: '🟢', description: 'JavaScript Backend Runtime (Basics)' },
      { name: 'REST APIs', icon: '🔌', description: 'Schnittstellen-Design & API-Architektur' },
      { name: 'MACH-Architektur', icon: '🏗️', description: 'Microservices, API-first, Cloud-native, Headless' },
      { name: 'Doctrine ORM', icon: '📚', description: 'Object-Relational Mapping für PHP' },
      { name: 'PHPUnit', icon: '🧪', description: 'Unit-Testing für PHP' }
    ]
  },
  {
    name: 'Datenbanken',
    items: [
      { name: 'MySQL / MariaDB', icon: '🐬', description: 'Relationale SQL-Datenbanken' },
      { name: 'SQLite', icon: '📄', description: 'Dateibasierte Entwicklungsdatenbank' },
      { name: 'Modellierung', icon: '🗄️', description: 'Strukturierung relationaler Modelle' }
    ]
  },
  {
    name: 'DevOps & Infrastruktur',
    items: [
      { name: 'Docker', icon: '🐳', description: 'Containerisierung' },
      { name: 'n8n', icon: '⚙️', description: 'Workflow-Automatisierung' },
      { name: 'NGINX', icon: '🌐', description: 'Reverse Proxy, SSL, Routing' },
      { name: 'Proxmox VE', icon: '📦', description: 'Virtualisierung (LXC & VMs)' },
      { name: 'TCP/IP Netzwerke', icon: '🔒', description: 'HTTP/HTTPS, DNS, DHCP, FTP/FTPS, SSH, VPN, Routing, UFW, NAT, etc.' },
      { name: 'AWS', icon: '☁️', description: 'Cloud Services (EC2, IAM, S3)' },
      { name: 'Strato', icon: '🌩️', description: 'Hosting & Serververwaltung' }
    ]
  },
  {
    name: 'OS',
    items: [
      { name: 'Linux', icon: '🐧', description: 'Ubuntu, Debian, Kali Linux, Tails' },
      { name: 'Windows', icon: '🪟', description: 'Windows 7/8/10/11' },
      { name: 'macOS', icon: '🍎', description: 'macOS' }
    ]
  },
  {
    name: 'Security',
    items: [
      { name: 'Web-Security', icon: '🛡️', description: 'Injection, XSS, CSRF, Session Hijacking, Bruteforce, etc.' },
      { name: 'Red Team Basics', icon: '🔍', description: 'Hydra, Wifite, Nmap, grundlegende Angriffsperspektiven' },
      { name: 'Server Hardening Basics', icon: '⚠️', description: 'Basismaßnahmen zur Absicherung von Servern (Fail2ban, etc.)' },
      { name: 'Onion Routing (Tor)', icon: '🧅', description: 'Anonymes Surfen' }
    ]
  },
  {
    name: 'Tools & Workflow',
    items: [
      { name: 'GitHub', icon: '🐙', description: 'Versionskontrolle & Repositories' },
      { name: 'GitLab', icon: '🦊', description: 'Versionskontrolle & Repositories' },
      { name: 'Git', icon: '🔀', description: 'Versionskontrolle' },
      { name: 'VSCode', icon: '💻', description: 'Moderner Code Editor' },
      { name: 'PhpStorm', icon: '🚀', description: 'Professionelle PHP IDE' },
      { name: 'Postman', icon: '📮', description: 'API Client' },
      { name: 'Atlassian', icon: '🔷', description: 'Jira, Confluence' },
      { name: 'Unit-Tests', icon: '🧪', description: 'Automatisiertes Testing' },
      { name: 'Scrum / Agile', icon: '🔁', description: 'Iteratives Arbeiten & Teamkommunikation' },
      { name: 'Code Reviews', icon: '✔️', description: 'Kollaboration' },
      { name: 'Claude Code', icon: '🤖', description: 'KI-gestützte Entwicklung, täglicher Einsatz' },
      { name: 'GitHub Copilot', icon: '🦾', description: 'KI-Coding-Assistent' },
      { name: 'OpenClaw', icon: '🦅', description: 'KI-Tool zur Effizienzsteigerung' }
    ]
  },
  {
    name: 'Sonstiges',
    items: [
      { name: 'Blockchain', icon: '⛓️', description: 'Proof of Work & Proof of Stake' },
      { name: 'Mining', icon: '⛏️', description: 'RandomX CPU Mining (XMR)' },
      { name: 'Shopify', icon: '🛒', description: 'Aufbau eines eigenen Dropshipping Shops' }
    ]
  }
]

const handleTechHover = (e: MouseEvent) => {
  const item = e.currentTarget as HTMLElement
  gsap.to(item, {
    y: -10,
    duration: 0.3,
    ease: 'power2.out'
  })
}

const handleTechLeave = (e: MouseEvent) => {
  const item = e.currentTarget as HTMLElement
  gsap.to(item, {
    y: 0,
    duration: 0.3,
    ease: 'power2.out'
  })
}

onMounted(() => {
  // Title animation
  if (titleRef.value) {
    gsap.to(titleRef.value, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: titleRef.value,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  }

  // Animate tech grids
  techGrids.value.forEach((grid, index) => {
    gsap.to(grid, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: index * 0.2,
      scrollTrigger: {
        trigger: grid,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })

    // Stagger animation for items in each grid
    const items = grid.querySelectorAll('.tech-item')
    gsap.fromTo(
      items,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.05,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })
})
</script>

<style scoped>
.tech-item {
  position: relative;
  transition: box-shadow 0.3s ease;
}

.tech-item:hover {
  box-shadow: 0 10px 40px rgba(14, 165, 233, 0.2);
}

.tooltip {
  z-index: 10;
}
</style>

