<template>
  <div id="app" class="relative min-h-screen overflow-x-hidden">
    <!-- Scroll Progress Bar -->
    <ScrollProgress />
    
    <!-- Main Content -->
    <router-view v-slot="{ Component, route }">
      <transition
        :name="transitionName"
        mode="out-in"
      >
        <component :is="Component" :key="route.path" />
      </transition>
    </router-view>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useThemeStore } from '@/store/theme'
import ScrollProgress from '@/components/ScrollProgress.vue'

const themeStore = useThemeStore()
const transitionName = ref('fade')

onMounted(() => {
  // Initialize theme
  themeStore.initializeTheme()
  
  // Enhanced smooth scrolling for anchor links using event delegation
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    const anchor = target.closest('a[href^="#"]')
    
    if (anchor) {
      const href = anchor.getAttribute('href')
      if (href && href !== '#') {
        e.preventDefault()
        const targetElement = document.querySelector(href)
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }
    }
  })
})
</script>

<style scoped>
/* Route Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

