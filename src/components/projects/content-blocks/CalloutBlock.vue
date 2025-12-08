<template>
  <div 
    ref="calloutRef"
    class="callout-block p-6 md:p-8 rounded-xl border-l-4 opacity-0"
    :class="calloutClasses"
  >
    <div class="flex items-start gap-4">
      <div class="text-3xl md:text-4xl flex-shrink-0">{{ icon }}</div>
      <div class="flex-1">
        <h4 v-if="data.title" class="text-lg md:text-xl font-bold mb-2">
          {{ data.title }}
        </h4>
        <div class="prose prose-sm dark:prose-invert max-w-none">
          <p v-for="(paragraph, index) in paragraphs" :key="index" class="mb-2 last:mb-0">
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { CalloutBlock } from '@/types'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  data: CalloutBlock
}

const props = defineProps<Props>()

const calloutRef = ref<HTMLElement | null>(null)

const paragraphs = computed(() => {
  return props.data.content.split('\n\n').filter(p => p.trim().length > 0)
})

const calloutClasses = computed(() => {
  const style = props.data.style || 'info'
  const styles = {
    info: 'bg-blue-50 dark:bg-blue-950/30 border-blue-500 text-blue-900 dark:text-blue-100',
    success: 'bg-green-50 dark:bg-green-950/30 border-green-500 text-green-900 dark:text-green-100',
    warning: 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-500 text-yellow-900 dark:text-yellow-100',
    error: 'bg-red-50 dark:bg-red-950/30 border-red-500 text-red-900 dark:text-red-100'
  }
  return styles[style]
})

const icon = computed(() => {
  const style = props.data.style || 'info'
  const icons = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌'
  }
  return icons[style]
})

onMounted(() => {
  if (calloutRef.value) {
    gsap.to(calloutRef.value, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: calloutRef.value,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    })
  }
})
</script>

<style scoped>
.callout-block {
  transform: translateX(-20px);
}
</style>

