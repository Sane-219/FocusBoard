import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Note } from '@/types'
import { noteApi } from '@/api'

export const useNoteStore = defineStore('notes', () => {
  const notes = ref<Note[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')

  async function fetchNotes() {
    loading.value = true
    error.value = null
    try {
      notes.value = await noteApi.fetchNotes()
    } catch (e: any) {
      error.value = e.message || '获取笔记失败'
      console.error('Failed to fetch notes:', e)
    } finally {
      loading.value = false
    }
  }

  const filteredNotes = computed(() => {
    let list = [...notes.value]

    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      list = list.filter(
        n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
      )
    }

    // Sort by updatedAt desc
    list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())

    return list
  })

  const recentNotes = computed(() => {
    return [...notes.value]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
  })

  async function addNote(data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const newNote = await noteApi.createNote(data)
      notes.value.unshift(newNote)
      return newNote
    } catch (e: any) {
      error.value = e.message || '创建笔记失败'
      throw e
    }
  }

  async function updateNote(id: string, data: Partial<Omit<Note, 'id' | 'createdAt'>>) {
    try {
      const updated = await noteApi.updateNote(id, data)
      const idx = notes.value.findIndex(n => n.id === id)
      if (idx !== -1) notes.value[idx] = updated
      return updated
    } catch (e: any) {
      error.value = e.message || '更新笔记失败'
      throw e
    }
  }

  async function deleteNote(id: string) {
    try {
      await noteApi.deleteNote(id)
      notes.value = notes.value.filter(n => n.id !== id)
    } catch (e: any) {
      error.value = e.message || '删除笔记失败'
      throw e
    }
  }

  function replaceAll(newNotes: Note[]) {
    notes.value = newNotes
  }

  return {
    notes,
    filteredNotes,
    recentNotes,
    loading,
    error,
    searchQuery,
    fetchNotes,
    addNote,
    updateNote,
    deleteNote,
    replaceAll,
  }
})
