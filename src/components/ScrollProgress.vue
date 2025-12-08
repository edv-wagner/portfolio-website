<template>
  <div class="scroll-progress" :style="{ width: scrollProgress + '%' }" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const scrollProgress = ref(0)

const updateScrollProgress = () => {
  const windowHeight = window.innerHeight
  const documentHeight = document.documentElement.scrollHeight
  const scrollTop = window.scrollY

  const totalScroll = documentHeight - windowHeight
  const currentProgress = (scrollTop / totalScroll) * 100

  scrollProgress.value = Math.min(currentProgress, 100)
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollProgress)
  updateScrollProgress()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress)
})
</script>

