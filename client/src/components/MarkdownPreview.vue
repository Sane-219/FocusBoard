<script setup lang="ts">
import { computed } from 'vue'
import { renderMarkdown } from '@/utils'

const props = defineProps<{
  content: string
}>()

const html = computed(() => renderMarkdown(props.content))
</script>

<template>
  <div class="markdown-preview" v-html="html"></div>
</template>

<style scoped>
.markdown-preview {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--text-primary);
}

.markdown-preview :deep(h1) {
  font-size: 1.5rem;
  margin: 1rem 0 0.5rem;
}

.markdown-preview :deep(h2) {
  font-size: 1.25rem;
  margin: 0.8rem 0 0.4rem;
}

.markdown-preview :deep(h3) {
  font-size: 1.1rem;
  margin: 0.6rem 0 0.3rem;
}

.markdown-preview :deep(code) {
  background: var(--bg-hover);
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  font-size: 0.85em;
}

.markdown-preview :deep(ul) {
  padding-left: 1.5rem;
  margin: 0.5rem 0;
}

.markdown-preview :deep(strong) {
  font-weight: 700;
}
</style>
