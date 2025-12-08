<template>
  <div ref="overlayRef" class="page-transition-overlay" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const overlayRef = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!overlayRef.value) return

  // Initial state - hidden
  gsap.set(overlayRef.value, {
    scaleY: 0,
    transformOrigin: 'top center'
  })

  const handleTransitionStart = () => {
    if (!overlayRef.value) return
    
    gsap.timeline()
      .to(overlayRef.value, {
        scaleY: 1,
        duration: 0.5,
        ease: 'power3.inOut'
      })
  }

  const handleTransitionEnd = () => {
    if (!overlayRef.value) return
    
    gsap.timeline()
      .to(overlayRef.value, {
        scaleY: 0,
        transformOrigin: 'bottom center',
        duration: 0.5,
        ease: 'power3.inOut',
        delay: 0.2
      })
  }

  window.addEventListener('page-transition-start', handleTransitionStart)
  window.addEventListener('page-transition-end', handleTransitionEnd)

  onUnmounted(() => {
    window.removeEventListener('page-transition-start', handleTransitionStart)
    window.removeEventListener('page-transition-end', handleTransitionEnd)
  })
})
</script>

