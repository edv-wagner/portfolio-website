<template>
  <div class="project-detail-page">
    <!-- Navbar -->
    <Navbar />

    <div v-if="project" class="min-h-screen pt-24 pb-20">
      <!-- Header -->
      <section class="bg-gradient-to-br from-primary-500/10 via-purple-500/10 to-pink-500/10 py-20">
        <div class="container-custom px-6">
          <div class="max-w-4xl mx-auto">
            <!-- Back Button -->
            <a
              href="/#projects"
              class="inline-flex items-center gap-2 text-dark-600 dark:text-dark-400 hover:text-primary-500 dark:hover:text-primary-400 mb-8 cursor-hover-target"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
              Zurück
            </a>

            <!-- Project Header -->
            <div class="flex items-center gap-4 mb-6">
              <div class="text-4xl md:text-6xl">{{ project.icon || '💻' }}</div>
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-2">
                  <h1 class="text-3xl md:text-6xl font-bold">{{ project.title }}</h1>
                  <!-- Status Badge -->
                  <span 
                    v-if="project.status === 'in-progress'"
                    class="px-3 py-1 text-xs md:text-sm font-bold bg-yellow-500 text-white rounded-full shadow-lg flex items-center gap-2"
                  >
                    <span class="inline-block w-2 h-2 bg-white rounded-full animate-pulse"></span>
                    In Progress
                  </span>
                  <span 
                    v-else-if="project.status === 'planned'"
                    class="px-3 py-1 text-xs md:text-sm font-bold bg-blue-500 text-white rounded-full shadow-lg"
                  >
                    🔮 Geplant
                  </span>
                  <span 
                    v-else-if="project.status === 'live'"
                    class="px-3 py-1 text-xs md:text-sm font-bold bg-purple-500 text-white rounded-full shadow-lg flex items-center gap-2"
                  >
                    🚀 Live
                  </span>
                </div>
              </div>
            </div>
            <p class="text-lg md:text-xl text-dark-600 dark:text-dark-400">
              {{ project.description }}
            </p>
          </div>
        </div>
      </section>
<br></br>
      <!-- Content -->
      <section class="section">
        <div class="container-custom px-6">
          <div class="max-w-4xl mx-auto">
            <!-- Main Project Image -->
            <div class="mb-8 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer relative h-[500px] bg-dark-100 dark:bg-dark-800" @click="openLightbox(selectedImage)">
              <img 
                :src="selectedImage" 
                :alt="project.title"
                class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                @error="handleImageError"
              />
              <!-- Zoom Hint -->
              <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
                <div class="bg-white/90 dark:bg-dark-800/90 px-4 py-2 rounded-lg flex items-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  <span class="text-sm font-medium">Vergrößern</span>
                </div>
              </div>
            </div>

            <!-- Image Gallery (wenn mehrere Bilder vorhanden) -->
            <div v-if="project.images && project.images.length > 0" class="mb-12">
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <!-- Main Image Thumbnail -->
                <div 
                  class="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 group"
                  :class="{ 'ring-4 ring-primary-500': selectedImage === project.image }"
                  @click="selectImage(project.image)"
                >
                  <img 
                    :src="project.image" 
                    :alt="`${project.title} - Hauptbild`"
                    class="w-full h-32 object-cover"
                  />
                </div>
                
                <!-- Additional Images -->
                <div 
                  v-for="(img, index) in project.images"
                  :key="index"
                  class="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 group"
                  :class="{ 'ring-4 ring-primary-500': selectedImage === img }"
                  @click="selectImage(img)"
                >
                  <img 
                    :src="img" 
                    :alt="`${project.title} - Bild ${index + 2}`"
                    class="w-full h-32 object-cover"
                  />
                </div>
              </div>
            </div>

            <!-- Content Blocks or Long Description -->
            <div class="mb-12">
              <!-- Content Blocks (if defined) -->
              <div v-if="project.contentBlocks && project.contentBlocks.length > 0" class="space-y-8">
                <h2 class="text-2xl md:text-3xl font-bold mb-8">Über das Projekt</h2>
                <component
                  v-for="(block, index) in project.contentBlocks"
                  :key="index"
                  :is="getBlockComponent(block.type)"
                  :data="block"
                />
              </div>
              
              <!-- Fallback: Traditional Long Description -->
              <div v-else-if="project.longDescription" class="glass p-8 rounded-2xl">
                <h2 class="text-2xl md:text-3xl font-bold mb-6">Über das Projekt</h2>
                <p class="text-base md:text-lg text-dark-700 dark:text-dark-300 leading-relaxed whitespace-pre-line">
                  {{ project.longDescription }}
                </p>
              </div>
            </div>

            <!-- Technologies -->
            <div class="mb-12">
              <h2 class="text-2xl md:text-3xl font-bold mb-6">Tags</h2>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="px-4 py-2 text-sm font-semibold bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full border border-primary-500/20"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- Links -->
            <div v-if="project.link || project.github" class="flex flex-wrap gap-4">
              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener"
                class="btn btn-primary cursor-hover-target"
              >
                🌐 Live Demo
              </a>
              <a
                v-if="project.github"
                :href="project.github"
                target="_blank"
                rel="noopener"
                class="btn btn-outline cursor-hover-target"
              >
                <svg class="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Loading State -->
    <div v-else class="min-h-screen flex items-center justify-center pt-24">
      <div class="text-center">
        <div class="text-4xl md:text-6xl mb-4">🔍</div>
        <p class="text-lg md:text-xl text-dark-600 dark:text-dark-400">Projekt nicht gefunden</p>
        <router-link to="/projects" class="btn btn-primary mt-6 cursor-hover-target">
          Zurück zu allen Projekten
        </router-link>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <transition name="lightbox">
      <div 
        v-if="isLightboxOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
        @click="closeLightbox"
      >
        <!-- Close Button -->
        <button
          class="absolute top-4 right-4 p-2 text-white hover:text-primary-400 transition-colors z-10"
          @click.stop="closeLightbox"
        >
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Image -->
        <div class="relative w-full h-full flex items-center justify-center p-4" @click.stop>
          <img 
            :src="lightboxImage"
            :alt="project?.title"
            class="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>

        <!-- Navigation (if multiple images) -->
        <div v-if="project && getAllImages().length > 1" class="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 pointer-events-none">
          <button
            class="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all pointer-events-auto"
            @click.stop="previousImage"
          >
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            class="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all pointer-events-auto"
            @click.stop="nextImage"
          >
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <!-- Image Counter -->
        <div v-if="project && getAllImages().length > 1" class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm">
          {{ currentImageIndex + 1 }} / {{ getAllImages().length }}
        </div>
      </div>
    </transition>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import type { Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import TextBlock from '@/components/projects/content-blocks/TextBlock.vue'
import WorkflowBlock from '@/components/projects/content-blocks/WorkflowBlock.vue'
import FeaturesBlock from '@/components/projects/content-blocks/FeaturesBlock.vue'
import MetricsBlock from '@/components/projects/content-blocks/MetricsBlock.vue'
import CalloutBlock from '@/components/projects/content-blocks/CalloutBlock.vue'
import projectsData from '@/content/projects.json'
import type { Project } from '@/types'

const route = useRoute()
const router = useRouter()

const projects: Project[] = projectsData as Project[]
const project = computed(() => {
  const id = route.params.id as string
  return projects.find(p => p.id === id)
})

// Content Block Component Mapping
const blockComponents: Record<string, Component> = {
  text: TextBlock,
  workflow: WorkflowBlock,
  features: FeaturesBlock,
  metrics: MetricsBlock,
  callout: CalloutBlock
}

const getBlockComponent = (type: string): Component => {
  return blockComponents[type] || TextBlock
}

// Selected image for gallery
const selectedImage = ref('')

// Lightbox state
const isLightboxOpen = ref(false)
const lightboxImage = ref('')
const currentImageIndex = ref(0)

const getAllImages = () => {
  if (!project.value) return []
  return [project.value.image, ...(project.value.images || [])]
}

const selectImage = (img: string) => {
  selectedImage.value = img
}

const openLightbox = (img: string) => {
  lightboxImage.value = img
  const allImages = getAllImages()
  currentImageIndex.value = allImages.indexOf(img)
  isLightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  isLightboxOpen.value = false
  document.body.style.overflow = ''
}

const nextImage = () => {
  const allImages = getAllImages()
  currentImageIndex.value = (currentImageIndex.value + 1) % allImages.length
  lightboxImage.value = allImages[currentImageIndex.value]
  selectedImage.value = lightboxImage.value
}

const previousImage = () => {
  const allImages = getAllImages()
  currentImageIndex.value = (currentImageIndex.value - 1 + allImages.length) % allImages.length
  lightboxImage.value = allImages[currentImageIndex.value]
  selectedImage.value = lightboxImage.value
}

const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.src = 'https://via.placeholder.com/1200x600/667eea/ffffff?text=Project+Image'
}

// Keyboard navigation
const handleKeydown = (e: KeyboardEvent) => {
  if (!isLightboxOpen.value) return
  
  if (e.key === 'Escape') {
    closeLightbox()
  } else if (e.key === 'ArrowLeft') {
    previousImage()
  } else if (e.key === 'ArrowRight') {
    nextImage()
  }
}

onMounted(() => {
  // Update document title
  if (project.value) {
    document.title = `${project.value.title} - Sebastian Wagner`
    // Set initial selected image
    selectedImage.value = project.value.image
  }
  
  // Redirect if project not found
  if (!project.value) {
    setTimeout(() => {
      router.push('/projects')
    }, 3000)
  }

  // Add keyboard listeners
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  // Clean up
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* Lightbox Transition */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

/* Main Image Container needs relative positioning */
.group {
  position: relative;
}
</style>

