<template>
  <div ref="workflowRef" class="workflow-block">
    <h3 v-if="data.title" class="text-xl md:text-2xl font-bold mb-8 text-center">
      {{ data.title }}
    </h3>
    
    <div class="relative max-w-4xl mx-auto">
      <!-- Connection Line -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-500 via-purple-500 to-pink-500 hidden md:block" />
      
      <!-- Steps -->
      <div class="space-y-12">
        <div
          v-for="(step, index) in data.steps"
          :key="index"
          ref="stepRefs"
          class="workflow-step relative opacity-0"
          :class="index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'"
        >
          <!-- Step Content -->
          <div class="glass p-6 rounded-xl hover:scale-[1.02] transition-all duration-300 relative">
            <!-- Step Number Badge -->
            <div 
              class="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10"
              :class="index % 2 === 0 ? 'md:right-4' : 'md:left-4 md:right-auto'"
            >
              {{ step.number }}
            </div>
            
            <!-- Icon -->
            <div v-if="step.icon" class="text-4xl mb-3" :class="index % 2 === 0 ? '' : 'md:ml-auto md:text-right'">
              {{ step.icon }}
            </div>
            
            <!-- Title -->
            <h4 class="text-lg md:text-xl font-bold mb-2">
              {{ step.title }}
            </h4>
            
            <!-- Description -->
            <p class="text-sm md:text-base text-dark-600 dark:text-dark-400">
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { WorkflowBlock } from '@/types'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  data: WorkflowBlock
}

defineProps<Props>()

const workflowRef = ref<HTMLElement | null>(null)
const stepRefs = ref<HTMLElement[]>([])

onMounted(() => {
  if (stepRefs.value.length > 0) {
    stepRefs.value.forEach((step, index) => {
      gsap.to(step, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.2,
        scrollTrigger: {
          trigger: step,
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
.workflow-step {
  transform: translateY(20px);
}

@media (min-width: 768px) {
  .md\:pr-1\/2 {
    padding-right: calc(50% + 2rem);
  }
  
  .md\:pl-1\/2 {
    padding-left: calc(50% + 2rem);
  }
}
</style>

