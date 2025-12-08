import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Theme } from '@/types'

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<Theme>('dark')
  const isTransitioning = ref(false)

  // Initialize theme from localStorage or system preference
  const initializeTheme = () => {
    const stored = localStorage.getItem('theme') as Theme | null
    if (stored) {
      theme.value = stored
    } else {
      theme.value = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    applyTheme(theme.value)
  }

  // Apply theme to document
  const applyTheme = (newTheme: Theme) => {
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // Toggle theme with animation
  const toggleTheme = () => {
    isTransitioning.value = true
    document.body.classList.add('disable-transitions')
    
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    
    setTimeout(() => {
      document.body.classList.remove('disable-transitions')
      isTransitioning.value = false
    }, 100)
  }

  // Watch theme changes
  watch(theme, (newTheme) => {
    applyTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  })

  return {
    theme,
    isTransitioning,
    initializeTheme,
    toggleTheme
  }
})

