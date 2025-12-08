<template>
  <div ref="featuresRef" class="features-block">
    <h3 v-if="data.title" class="text-xl md:text-2xl font-bold mb-8 text-center">
      {{ data.title }}
    </h3>
    
    <div 
      class="grid gap-6"
      :class="gridClass"
    >
      <div
        v-for="(feature, index) in data.items"
        :key="index"
        ref="featureRefs"
        class="feature-item glass p-6 rounded-xl hover:scale-[1.02] transition-all duration-300 cursor-hover-target opacity-0"
      >
        <div class="text-3xl md:text-4xl mb-4">{{ feature.icon }}</div>
        <h4 class="text-lg md:text-xl font-bold mb-2">{{ feature.title }}</h4>
        <p class="text-sm md:text-base text-dark-600 dark:text-dark-400">{{ feature.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { FeaturesBlock } from '@/types'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  data: FeaturesBlock
}

const props = defineProps<Props>()

const featuresRef = ref<HTMLElement | null>(null)
const featureRefs = ref<HTMLElement[]>([])

const gridClass = computed(() => {
  const columns = props.data.columns || 2
  const classes = {
    1: 'grid-cols-1',
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4'
  }
  return classes[columns as keyof typeof classes] || 'md:grid-cols-2'
})

onMounted(() => {
  if (featureRefs.value.length > 0) {
    featureRefs.value.forEach((feature, index) => {
      gsap.to(feature, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: index * 0.1,
        scrollTrigger: {
          trigger: feature,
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
.feature-item {
  transform: translateY(20px);
}
</style>

