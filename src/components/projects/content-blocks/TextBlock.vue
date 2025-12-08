<template>
  <div class="text-block">
    <h3 v-if="data.title" class="text-xl md:text-2xl font-bold mb-4">
      {{ data.title }}
    </h3>
    <div class="prose prose-lg dark:prose-invert max-w-none">
      <p v-for="(paragraph, index) in paragraphs" :key="index" class="mb-4 text-dark-700 dark:text-dark-300 leading-relaxed">
        {{ paragraph }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TextBlock } from '@/types'

interface Props {
  data: TextBlock
}

const props = defineProps<Props>()

const paragraphs = computed(() => {
  return props.data.content.split('\n\n').filter(p => p.trim().length > 0)
})
</script>

