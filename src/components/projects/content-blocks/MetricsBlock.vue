<template>
  <div ref="metricsRef" class="metrics-block">
    <h3 v-if="data.title" class="text-xl md:text-2xl font-bold mb-8 text-center">
      {{ data.title }}
    </h3>
    
    <div 
      class="grid gap-6"
      :class="gridClass"
    >
      <div
        v-for="(metric, index) in data.items"
        :key="index"
        ref="metricRefs"
        class="metric-item glass p-8 rounded-xl text-center hover:scale-[1.05] transition-all duration-300 cursor-hover-target opacity-0"
      >
        <div class="text-4xl md:text-5xl mb-3">{{ metric.icon }}</div>
        <div class="text-3xl md:text-4xl font-bold gradient-text-primary mb-2">{{ metric.value }}</div>
        <div class="text-sm md:text-base text-dark-600 dark:text-dark-400 font-medium">{{ metric.label }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { MetricsBlock } from '@/types'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  data: MetricsBlock
}

const props = defineProps<Props>()

const metricsRef = ref<HTMLElement | null>(null)
const metricRefs = ref<HTMLElement[]>([])

const gridClass = computed(() => {
  const columns = props.data.columns || 3
  const classes = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4'
  }
  return classes[columns as keyof typeof classes] || 'grid-cols-2 md:grid-cols-3'
})

onMounted(() => {
  if (metricRefs.value.length > 0) {
    metricRefs.value.forEach((metric, index) => {
      gsap.fromTo(
        metric,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: index * 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: metric,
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

