<template>
  <section id="projects" ref="sectionRef" class="section bg-dark-50 dark:bg-dark-900 relative pt-12 md:pt-32 pb-32 md:pb-32">
    <div class="container-custom">
      <!-- Section Title -->
      <div ref="titleRef" class="text-center mb-16 opacity-0">
        <h2 class="text-3xl md:text-6xl font-bold mb-4">
          Ausgewählte <span class="gradient-text-primary">Projekte</span>
        </h2>
        <p class="text-dark-600 dark:text-dark-400 text-base md:text-lg max-w-2xl mx-auto">
          Eine Auswahl meiner Arbeiten in Webentwicklung, Security und Infrastruktur
        </p>
      </div>

      <!-- Projects Grid -->
      <div ref="gridRef" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div
          v-for="project in projects"
          :key="project.id"
          ref="projectCards"
          class="project-card glass rounded-2xl overflow-hidden cursor-hover-target opacity-0 flex flex-col"
          @mouseenter="handleCardHover"
          @mousemove="handleCardMove"
          @mouseleave="handleCardLeave"
        >
          <!-- Project Image/Placeholder -->
          <div class="relative h-48 bg-gradient-to-br from-primary-500 to-purple-600 overflow-hidden">
            <!-- Real Image if available -->
            <template v-if="project.image">
              <img 
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-black/10" />
            </template>
            <!-- Icon Fallback when no image -->
            <template v-else>
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-6xl opacity-50">{{ project.icon || '💻' }}</div>
              </div>
              <div class="absolute inset-0 bg-black/20" />
            </template>
            
            <!-- Status Badge -->
            <div v-if="project.status" class="absolute top-3 right-3">
              <span 
                v-if="project.status === 'in-progress'"
                class="px-3 py-1 text-xs font-bold bg-yellow-500 text-white rounded-full shadow-lg flex items-center gap-1"
              >
                <span class="inline-block w-2 h-2 bg-white rounded-full animate-pulse"></span>
                In Progress
              </span>
              <span 
                v-else-if="project.status === 'planned'"
                class="px-3 py-1 text-xs font-bold bg-blue-500 text-white rounded-full shadow-lg"
              >
                🔮 Geplant
              </span>
              <span 
                v-else-if="project.status === 'live'"
                class="px-3 py-1 text-xs font-bold bg-purple-500 text-white rounded-full shadow-lg flex items-center gap-1"
              >
                🚀 Live
              </span>
            </div>
          </div>

          <!-- Project Content -->
          <div class="p-6 flex flex-col flex-1">
            <h3 class="text-xl md:text-2xl font-bold mb-3">{{ project.title }}</h3>
            <p class="text-sm md:text-base text-dark-600 dark:text-dark-400 mb-4">{{ project.description }}</p>

            <!-- Tech Stack Tags -->
            <div class="flex flex-wrap gap-2 mb-4 flex-1">
              <span
                v-for="tag in project.tags.slice(0, 10)"
                :key="tag"
                class="px-3 py-1 text-xs font-semibold bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full h-fit"
              >
                {{ tag }}
              </span>
            </div>

            <!-- View Project Button -->
            <router-link 
              :to="`/projects/${project.id}`"
              class="btn btn-outline w-full block text-center mt-auto"
            >
              Projekt ansehen →
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Wavy Divider to TechStack Section -->
    <WaveDivider color="white" />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import WaveDivider from '@/components/WaveDivider.vue'
import type { Project } from '@/types'
import projectsData from '@/content/projects.json'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const gridRef = ref<HTMLElement | null>(null)
const projectCards = ref<HTMLElement[]>([])

// Load projects from JSON
const projects: Project[] = projectsData as Project[]

const handleCardHover = (e: MouseEvent) => {
  const card = e.currentTarget as HTMLElement
  gsap.to(card, {
    scale: 1.05,
    duration: 0.3,
    ease: 'power2.out'
  })
}

const handleCardMove = (e: MouseEvent) => {
  const card = e.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  
  const rotateX = ((y - centerY) / centerY) * -10
  const rotateY = ((x - centerX) / centerX) * 10

  gsap.to(card, {
    rotateX,
    rotateY,
    duration: 0.3,
    ease: 'power2.out',
    transformPerspective: 1000
  })
}

const handleCardLeave = (e: MouseEvent) => {
  const card = e.currentTarget as HTMLElement
  gsap.to(card, {
    scale: 1,
    rotateX: 0,
    rotateY: 0,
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

  // Staggered card animations
  if (projectCards.value.length > 0) {
    projectCards.value.forEach((card, index) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.1,
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      })
    })
  }
})
</script>

<style scoped>
.project-card {
  transform-style: preserve-3d;
  transition: box-shadow 0.3s ease;
}

.project-card:hover {
  box-shadow: 0 20px 60px rgba(14, 165, 233, 0.3);
}
</style>

