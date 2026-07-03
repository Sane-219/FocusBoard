<script setup lang="ts">
import type { PropType } from 'vue'
import type { Note } from '@/types'
import { formatDateTime } from '@/utils'

defineProps({
  note: { type: Object as PropType<Note>, required: true },
})

const emit = defineEmits<{
  edit: [note: Note]
  delete: [id: string]
}>()
</script>

<template>
  <div class="note-item card">
    <div class="note-header">
      <h3 class="note-title">{{ note.title }}</h3>
      <div class="note-actions">
        <button class="btn-icon" title="编辑" @click="emit('edit', note)">✏️</button>
        <button class="btn-icon" title="删除" @click="emit('delete', note.id)">🗑️</button>
      </div>
    </div>
    <p class="note-preview">{{ note.content.substring(0, 120) }}{{ note.content.length > 120 ? '...' : '' }}</p>
    <div class="note-meta">
      <span>更新于 {{ formatDateTime(note.updatedAt) }}</span>
    </div>
  </div>
</template>

<style scoped>
.note-item {
  transition: box-shadow 0.15s;
}
.note-item:hover {
  box-shadow: var(--shadow-md);
}
.note-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}
.note-title {
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0;
}
.note-actions {
  display: flex;
  gap: 0.25rem;
  flex-shrink: 0;
}
.note-preview {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 0.5rem;
  line-height: 1.5;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
.note-meta {
  margin-top: 0.75rem;
  font-size: 0.75rem;
  color: var(--text-muted);
}
</style>
