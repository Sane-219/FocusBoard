<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useNoteStore } from '@/stores'
import type { Note } from '@/types'
import PageHeader from '@/components/PageHeader.vue'
import NoteList from '@/components/NoteList.vue'
import NoteForm from '@/components/NoteForm.vue'
import MarkdownPreview from '@/components/MarkdownPreview.vue'

const noteStore = useNoteStore()

const showForm = ref(false)
const editingNote = ref<Note | null>(null)
const previewNote = ref<Note | null>(null)

onMounted(() => {
  if (noteStore.notes.length === 0) noteStore.fetchNotes()
})

function openCreate() {
  editingNote.value = null
  showForm.value = true
}

function openEdit(note: Note) {
  editingNote.value = note
  showForm.value = true
}

async function handleSubmit(data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) {
  try {
    if (editingNote.value) {
      await noteStore.updateNote(editingNote.value.id, data)
    } else {
      await noteStore.addNote(data)
    }
    showForm.value = false
    editingNote.value = null
  } catch { /* error handled in store */ }
}

async function handleDelete(id: string) {
  if (!confirm('确定删除此笔记？')) return
  await noteStore.deleteNote(id)
  if (previewNote.value?.id === id) previewNote.value = null
}
</script>

<template>
  <div>
    <PageHeader title="笔记管理" subtitle="记录想法、知识和待办事项">
      <div class="search-bar" style="min-width: 200px;">
        <span class="search-icon">🔍</span>
        <input v-model="noteStore.searchQuery" class="input" placeholder="搜索笔记..." />
      </div>
      <button class="btn btn-primary" @click="openCreate">+ 新建笔记</button>
    </PageHeader>

    <div class="notes-layout">
      <NoteList
        :notes="noteStore.filteredNotes"
        @edit="openEdit"
        @delete="handleDelete"
      />

      <!-- Preview panel -->
      <div v-if="previewNote" class="preview-panel card">
        <div class="preview-header">
          <h3>{{ previewNote.title }}</h3>
          <button class="btn-icon" @click="previewNote = null">&times;</button>
        </div>
        <MarkdownPreview :content="previewNote.content" />
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="modal" style="max-width: 620px;">
        <div class="modal-header">
          <h3 class="modal-title">{{ editingNote ? '编辑笔记' : '新建笔记' }}</h3>
          <button class="modal-close" @click="showForm = false">&times;</button>
        </div>
        <NoteForm :note="editingNote" @submit="handleSubmit" @cancel="showForm = false" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.notes-layout {
  display: flex;
  gap: 1.5rem;
}

.preview-panel {
  width: 380px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  max-height: calc(100vh - 4rem);
  overflow-y: auto;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.preview-header h3 {
  font-size: 1.1rem;
  margin: 0;
}

@media (max-width: 900px) {
  .preview-panel {
    display: none;
  }
}
</style>
