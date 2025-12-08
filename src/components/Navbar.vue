<template>
  <nav
    ref="navRef"
    class="fixed top-0 left-0 right-0 z-50"
  >
    <div class="glass">
      <div class="container-custom">
        <div class="flex items-center justify-between py-4 px-6">
          <!-- Logo -->
          <router-link
            to="/"
            class="text-xl md:text-2xl font-bold gradient-text-primary cursor-hover-target"
          >
            SW
          </router-link>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center gap-6">
            <template v-for="link in navLinks" :key="link.path">
              <router-link
                v-if="!link.path.startsWith('#')"
                :to="link.path"
                class="nav-link cursor-hover-target flex items-center gap-2"
                active-class="nav-link-active"
              >
                <span class="text-lg">{{ link.icon }}</span>
                <span>{{ link.name }}</span>
              </router-link>
              <a
                v-else
                :href="link.path"
                class="nav-link cursor-hover-target flex items-center gap-2"
              >
                <span class="text-lg">{{ link.icon }}</span>
                <span>{{ link.name }}</span>
              </a>
            </template>
          </div>

          <!-- Theme Toggle & Mobile Menu -->
          <div class="flex items-center gap-4">
            <!-- Theme Toggle -->
            <button
              class="p-2 rounded-lg glass cursor-hover-target hover:scale-110 transition-transform"
              @click="themeStore.toggleTheme()"
            >
              <svg
                v-if="themeStore.theme === 'dark'"
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <svg
                v-else
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>

            <!-- Mobile Menu Toggle -->
            <button
              class="md:hidden p-2 cursor-hover-target"
              @click="isMobileMenuOpen = !isMobileMenuOpen"
            >
              <svg
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  v-if="!isMobileMenuOpen"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
                <path
                  v-else
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="mobile-menu">
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden glass border-t border-white/10"
      >
        <div class="container-custom px-6 py-4 flex flex-col gap-4">
          <template v-for="link in navLinks" :key="link.path">
            <router-link
              v-if="!link.path.startsWith('#')"
              :to="link.path"
              class="nav-link cursor-hover-target flex items-center gap-2"
              active-class="nav-link-active"
              @click="isMobileMenuOpen = false"
            >
              <span class="text-lg">{{ link.icon }}</span>
              <span>{{ link.name }}</span>
            </router-link>
            <a
              v-else
              :href="link.path"
              class="nav-link cursor-hover-target flex items-center gap-2"
              @click="isMobileMenuOpen = false"
            >
              <span class="text-lg">{{ link.icon }}</span>
              <span>{{ link.name }}</span>
            </a>
          </template>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useThemeStore } from '@/store/theme'

const themeStore = useThemeStore()
const navRef = ref<HTMLElement | null>(null)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Start', path: '/', icon: '🏠' },
  { name: 'Über mich', path: '#about', icon: '👤' },
  { name: 'Lebenslauf', path: '#experience', icon: '📋' },
  { name: 'Projekte', path: '#projects', icon: '💼' },
  { name: 'Techstack', path: '#techstack', icon: '⚡' },
  { name: 'Kontakt', path: '#contact', icon: '✉️' }
]
</script>

<style scoped>
.nav-link {
  @apply relative text-dark-700 dark:text-dark-300;
  @apply hover:text-primary-500 dark:hover:text-primary-400;
  @apply transition-colors duration-300;
  @apply font-medium;
}

.nav-link::after {
  content: '';
  @apply absolute bottom-0 left-0 w-0 h-0.5;
  @apply bg-primary-500;
  @apply transition-all duration-300;
}

.nav-link:hover::after,
.nav-link-active::after {
  @apply w-full;
}

.nav-link-active {
  @apply text-primary-500 dark:text-primary-400;
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

