<template>
  <div
    ref="cursorRef"
    class="cursor-dot"
    :class="{ 'cursor-hover': isHovering }"
  />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const cursorRef = ref<HTMLElement | null>(null)
const isHovering = ref(false)
const mousePosition = { x: 0, y: 0 }

onMounted(() => {
  if (!cursorRef.value) return

  // Hide default cursor
  document.body.style.cursor = 'none'

  // Mouse move handler
  const handleMouseMove = (e: MouseEvent) => {
    mousePosition.x = e.clientX
    mousePosition.y = e.clientY

    gsap.to(cursorRef.value, {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      duration: 0,
      ease: 'none'
    })
  }

  // Hover detection for interactive elements
  const handleMouseOver = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (
      target.tagName === 'A' ||
      target.tagName === 'BUTTON' ||
      target.classList.contains('cursor-hover-target') ||
      target.closest('a') ||
      target.closest('button')
    ) {
      isHovering.value = true
    }
  }

  const handleMouseOut = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (
      target.tagName === 'A' ||
      target.tagName === 'BUTTON' ||
      target.classList.contains('cursor-hover-target') ||
      target.closest('a') ||
      target.closest('button')
    ) {
      isHovering.value = false
    }
  }

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseover', handleMouseOver)
  document.addEventListener('mouseout', handleMouseOut)

  onUnmounted(() => {
    document.body.style.cursor = 'auto'
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseover', handleMouseOver)
    document.removeEventListener('mouseout', handleMouseOut)
  })
})
</script>

<style scoped>
@media (max-width: 768px) {
  .cursor-dot {
    display: none;
  }
}
</style>

