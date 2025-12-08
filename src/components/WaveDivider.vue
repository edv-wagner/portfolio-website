<template>
  <div class="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
    <svg class="relative block w-full h-24 md:h-32" viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Animated wave path with organic, playful curves -->
      <path 
        :class="fillClass"
        d="M0,0 C150,80 250,40 400,60 C550,80 650,20 800,40 C950,60 1050,100 1200,80 L1200,120 L0,120 Z"
      >
        <animate
          attributeName="d"
          dur="8s"
          repeatCount="indefinite"
          values="
            M0,0 C150,80 250,40 400,60 C550,80 650,20 800,40 C950,60 1050,100 1200,80 L1200,120 L0,120 Z;
            M0,20 C200,100 300,30 450,70 C600,90 700,10 850,50 C1000,70 1100,90 1200,60 L1200,120 L0,120 Z;
            M0,40 C180,60 280,100 420,50 C580,20 680,80 820,60 C980,40 1080,80 1200,50 L1200,120 L0,120 Z;
            M0,0 C150,80 250,40 400,60 C550,80 650,20 800,40 C950,60 1050,100 1200,80 L1200,120 L0,120 Z
          "
        />
      </path>
      
      <!-- Second layer for more depth -->
      <path 
        :class="fillClass"
        d="M0,20 C170,90 290,30 430,65 C570,85 680,25 820,45 C960,65 1070,95 1200,75 L1200,120 L0,120 Z"
        opacity="0.5"
      >
        <animate
          attributeName="d"
          dur="6s"
          repeatCount="indefinite"
          values="
            M0,20 C170,90 290,30 430,65 C570,85 680,25 820,45 C960,65 1070,95 1200,75 L1200,120 L0,120 Z;
            M0,30 C210,105 310,25 460,75 C610,95 710,15 860,55 C1010,75 1110,85 1200,65 L1200,120 L0,120 Z;
            M0,10 C190,70 300,95 440,55 C590,25 690,75 830,65 C990,45 1090,75 1200,55 L1200,120 L0,120 Z;
            M0,20 C170,90 290,30 430,65 C570,85 680,25 820,45 C960,65 1070,95 1200,75 L1200,120 L0,120 Z
          "
        />
      </path>
    </svg>
  </div>
</template>

<script setup lang="ts">
interface Props {
  color?: 'light' | 'dark' | 'white'
}

const props = withDefaults(defineProps<Props>(), {
  color: 'light'
})

const fillClass = computed(() => {
  switch (props.color) {
    case 'white':
      return 'fill-white dark:fill-dark-950'
    case 'light':
      return 'fill-dark-50 dark:fill-dark-900'
    case 'dark':
      return 'fill-white dark:fill-dark-950'
    default:
      return 'fill-dark-50 dark:fill-dark-900'
  }
})
</script>

<script lang="ts">
import { computed } from 'vue'
</script>

