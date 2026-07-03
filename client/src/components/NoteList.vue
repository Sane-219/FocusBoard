<script setup lang="ts">
import type { PropType } from 'vue'
import type { Note } from '@/types'
import NoteItem from './NoteItem.vue'

defineProps({
  notes: { type: Array as PropType<Note[]>, required: true },
})

const emit = defineEmits<{
  edit: [note: Note]
  delete: [id: string]
}>()
</script>

<template>
  <div class="note-list">
    <template v-if="notes.length > 0">
      <NoteItem
        v-for="note in notes"
        :key="note.id"
        :note="note"
        @edit="emit('edit', $event)"
        @delete="emit('delete', $event)"
      />
    </template>
    <div v-else class="empty-state">
      <div class="empty-state-icon">📝</div>
      <p>暂无笔记</p>
    </div>
  </div>
</template>

<style scoped>
.note-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
</style>
