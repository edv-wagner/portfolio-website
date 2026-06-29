<template>
  <section id="experience" ref="sectionRef" class="section bg-white dark:bg-dark-950 relative py-12 md:py-32">
    <div class="container-custom">
      <!-- Section Title -->
      <div ref="titleRef" class="text-center mb-16 opacity-0">
        <h2 class="text-3xl md:text-6xl font-bold mb-4">
          Lebens<span class="gradient-text-primary">lauf</span>
        </h2>
      </div>

      <!-- Berufserfahrung Timeline -->
      <div ref="experienceRef" class="max-w-5xl mx-auto mb-20 opacity-0">
        <h3 class="text-2xl md:text-4xl font-bold mb-8 text-center">
          Berufserfahrung
        </h3>
        
        <div class="relative ml-8 md:ml-16">
          <!-- Git Branch Line -->
          <div class="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-blue-500 to-purple-500" />

          <!-- Experience Items -->
          <div
            v-for="(item, index) in experienceJobs"
            :key="item.id"
            class="git-commit relative mb-16 pl-12"
          >
            <!-- Commit Node -->
            <div class="absolute left-0 top-0 -translate-x-1/2">
              <div 
                class="w-6 h-6 rounded-full border-4 border-white dark:border-dark-900"
                :class="getBranchColor(index)"
              />
            </div>

            <!-- Branch Line Extension -->
            <div class="absolute left-6 top-3 w-6 h-0.5" :class="getBranchLineColor(index)" />

            <!-- Commit Content -->
            <div class="glass p-6 rounded-xl hover:scale-[1.02] transition-all duration-300 cursor-hover-target">
              <!-- Git Branch Name & Status -->
              <div class="flex items-center gap-2 mb-3 font-mono text-xs">
                <span class="text-purple-400">(</span>
                <span v-if="item.current" class="text-green-400 font-bold">HEAD -> </span>
                <span :class="getBranchNameColor(index)">{{ getBranchName(index) }}</span>
                <span class="text-purple-400">)</span>
                
                <span
                  v-if="item.current"
                  class="ml-auto px-2 py-1 text-xs font-semibold bg-green-500/20 text-green-400 rounded border border-green-500/30"
                >
                  ✓ Active
                </span>
              </div>

              <!-- Job Title -->
              <div class="mb-2">
                <h4 class="inline text-lg md:text-xl font-bold">{{ item.title }}</h4>
              </div>
              
              <!-- Company -->
              <p v-if="item.company" class="text-sm text-dark-600 dark:text-dark-400 mb-3 font-mono">
                <span class="text-blue-400">@</span> {{ item.company }}
              </p>

              <!-- Date -->
              <p class="text-primary-500 font-semibold mb-4 font-mono text-sm">
                📅 {{ item.period }}
              </p>
              
              <!-- Description -->
              <ul v-if="Array.isArray(item.description)" class="space-y-2">
                <li 
                  v-for="(point, idx) in item.description" 
                  :key="idx"
                  class="text-dark-700 dark:text-dark-300 flex items-start gap-2 text-sm"
                >
                  <span class="text-green-500 font-mono flex-shrink-0">+</span>
                  <span>{{ point }}</span>
                </li>
              </ul>
              <p v-else class="text-dark-700 dark:text-dark-300">{{ item.description }}</p>

              <!-- Skills/Tags -->
              <div v-if="item.tags && item.tags.length > 0" class="mt-4">
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tag in item.tags"
                    :key="tag"
                    class="px-3 py-1 text-xs font-semibold bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full border border-primary-500/20"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>

              <!-- Commit Hash -->
              <div class="mt-4 pt-4 border-t border-dark-200 dark:border-dark-700">
                <span class="font-mono text-xs text-dark-500">
                  commit {{ getCommitHash(index) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bildung Timeline -->
      <div ref="educationRef" class="max-w-5xl mx-auto opacity-0">
        <h3 class="text-2xl md:text-4xl font-bold mb-8 text-center">
          Bildung
        </h3>
        
        <div class="relative ml-8 md:ml-16">
          <!-- Git Branch Line (different color) -->
          <div class="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-yellow-500" />

          <!-- Education Items -->
          <div
            v-for="(item, index) in educationItems"
            :key="item.id"
            class="git-commit relative mb-16 pl-12"
          >
            <!-- Commit Node -->
            <div class="absolute left-0 top-0 -translate-x-1/2">
              <div 
                class="w-6 h-6 rounded-full border-4 border-white dark:border-dark-900"
                :class="getEducationBranchColor(index)"
              />
            </div>

            <!-- Branch Line Extension -->
            <div class="absolute left-6 top-3 w-6 h-0.5" :class="getEducationBranchLineColor(index)" />

            <!-- Commit Content -->
            <div class="glass p-6 rounded-xl hover:scale-[1.02] transition-all duration-300 cursor-hover-target">
              <!-- Git Branch Name -->
              <div class="flex items-center gap-2 mb-3 font-mono text-xs">
                <span class="text-purple-400">(</span>
                <span :class="getEducationBranchNameColor(index)">{{ getEducationBranchName(index) }}</span>
                <span class="text-purple-400">)</span>
              </div>

              <!-- Title -->
              <div class="mb-2">
                <h4 class="inline text-lg md:text-xl font-bold">{{ item.title }}</h4>
              </div>
              
              <!-- Institution -->
              <p v-if="item.company" class="text-sm text-dark-600 dark:text-dark-400 mb-3 font-mono">
                <span class="text-blue-400">@</span> {{ item.company }}
              </p>

              <!-- Date -->
              <p class="text-primary-500 font-semibold mb-4 font-mono text-sm">
                📅 {{ item.period }}
              </p>
              
              <!-- Description -->
              <ul v-if="Array.isArray(item.description)" class="space-y-2">
                <li 
                  v-for="(point, idx) in item.description" 
                  :key="idx"
                  class="text-dark-700 dark:text-dark-300 flex items-start gap-2 text-sm"
                >
                  <span class="text-green-500 font-mono flex-shrink-0">+</span>
                  <span>{{ point }}</span>
                </li>
              </ul>
              <p v-else class="text-dark-700 dark:text-dark-300">{{ item.description }}</p>

              <!-- Skills/Tags -->
              <div v-if="item.tags && item.tags.length > 0" class="mt-4">
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tag in item.tags"
                    :key="tag"
                    class="px-3 py-1 text-xs font-semibold bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full border border-primary-500/20"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>

              <!-- Commit Hash -->
              <div class="mt-4 pt-4 border-t border-dark-200 dark:border-dark-700">
                <span class="font-mono text-xs text-dark-500">
                  commit {{ getEducationCommitHash(index) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Wavy Divider to Next Section -->
    <WaveDivider color="light" />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WaveDivider from '@/components/WaveDivider.vue'
import type { Experience } from '@/types'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const experienceRef = ref<HTMLElement | null>(null)
const educationRef = ref<HTMLElement | null>(null)

// Berufserfahrung Data
const experienceJobs: Experience[] = [
  {
    id: '1',
    title: 'Software Engineer',
    company: 'Actindo AG · Ismaning (remote)',
    period: 'März 2023 bis Heute',
    description: [
      'Analyse, Konzeption & Entwicklung kundenspez. Core1-Erweiterungen und Backend-Logiken für Nintendo of Europe (PHP, MySQL, JavaScript)',
      'Konzeption, Entwicklung & Performance-Optimierung von API-Endpoints',
      'Sicherstellung von Code-Qualitätsstandards (Reviews, Dokumentation)',
      'Durchführung von Deployments auf der Produktionsumgebung sowie Maintenance der Staging-Sandboxen (Nintendo of Europe)',
      'Go-Live-Support (u.a. Nintendo Payment Gateway)',
      'Täglicher Einsatz von KI-Tools (Claude Code, GitHub Copilot) zur Effizienzsteigerung'
    ],
    current: true,
    tags: ['PHP', 'MySQL', 'JavaScript', 'Doctrine', 'REST-API', 'Docker', 'Git', 'Code Review', 'Scrum', 'Jira', 'Confluence']
  },
  {
    id: '2',
    title: 'Junior Developer & Teamlead',
    company: 'tricoma AG · Zeil am Main',
    period: 'Juli 2021 bis März 2023',
    description: [
      'Führungseignung per DNLA-Assessment bestätigt; daraufhin Übernahme der Teamleitung',
      'Fachliche & disziplinarische Leitung des Dev-Teams',
      'Führung von Feedback- und Bewerbungsgesprächen',
      'Entwicklung & Anpassung von tricoma-Apps (PHP, MySQL, JavaScript) inkl. API-Schnittstellen',
      'Technische Betreuung von Kundenprojekten: Anforderungsanalyse, Umsetzung und direkter Kundenkontakt',
      'Technischer Ansprechpartner für Schnittstellenpartner (DHL, DPD, Hermes, etc.)'
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'REST-API', 'Team Leadership', 'Scrum', 'ERP']
  },
  {
    id: '3',
    title: 'IT-Fachkraft',
    company: 'Krines GmbH · Sand am Main',
    period: 'Juli 2018 bis Juli 2021',
    description: [
      'Entwicklung von Inhouse-Software in C# (Berechtigungsverwaltung) und PHP (z.B. Corona-Pooltest-Webapplikation)',
      'IT-Betrieb: First-Level-Support MS365, Patchmanagement, Deployment und Lifecycle-Management von Clients & Mobilgeräten',
      'Pflege von WordPress-Webseiten; technischer Ansprechpartner für Google Ads',
      'Erstellung von Endanwender-, Anwendungs- und Systemdokumentationen'
    ],
    tags: ['C#', 'PHP', 'OOP', 'Symfony', 'MySQL', 'MS365', 'WordPress']
  }
]

// Bildung Data
const educationItems: Experience[] = [
  {
    id: 'edu-1',
    title: 'Fachinformatiker Anwendungsentwicklung (IHK)',
    company: 'optacom GmbH & Co. KG · Obereuerheim',
    period: '2015 bis 2018',
    description: [
      'Weiterentwicklung der Optacom Suite 2 (C#, MySQL), u.a. Implementierung eines Natural-Sort-Algorithmus für Messdateien',
      'Entwicklung von Support-Hilfssoftware (C#), u.a. CPU-Auslastungs-Logging-Tool zur dauerhaften Überwachung der Systemlast'
    ],
    tags: ['C#', 'MySQL', 'OOP', 'Software Development']
  }
]

// Git-Branch Helper Functions for Berufserfahrung
const getBranchName = (index: number): string => {
  const branches = ['main', 'develop', 'develop']
  return branches[index] || 'main'
}

const getBranchColor = (index: number): string => {
  const colors = [
    'bg-green-500',
    'bg-blue-500',
    'bg-purple-500'
  ]
  return colors[index] || 'bg-gray-500'
}

const getBranchLineColor = (index: number): string => {
  const colors = [
    'bg-green-500',
    'bg-blue-500',
    'bg-purple-500'
  ]
  return colors[index] || 'bg-gray-500'
}

const getBranchNameColor = (index: number): string => {
  const colors = [
    'text-green-400',
    'text-blue-400',
    'text-purple-400'
  ]
  return colors[index] || 'text-gray-400'
}

const getCommitHash = (index: number): string => {
  const hashes = ['a3f8c92', '7b2e4d1', '5c9f3a8']
  return hashes[index] || 'abc1234'
}

// Git-Branch Helper Functions for Bildung
const getEducationBranchName = (_index: number): string => 'training/main'

const getEducationBranchColor = (_index: number): string => 'bg-orange-500'

const getEducationBranchLineColor = (_index: number): string => 'bg-orange-500'

const getEducationBranchNameColor = (_index: number): string => 'text-orange-400'

const getEducationCommitHash = (_index: number): string => '9e4f2a1'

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

  // Experience animation
  if (experienceRef.value) {
    gsap.to(experienceRef.value, {
      opacity: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: experienceRef.value,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })

    // Animate experience items
    const items = experienceRef.value.querySelectorAll('.git-commit')
    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }

  // Education animation
  if (educationRef.value) {
    gsap.to(educationRef.value, {
      opacity: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: educationRef.value,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })

    // Animate education items
    const items = educationRef.value.querySelectorAll('.git-commit')
    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }
})
</script>
