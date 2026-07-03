import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AppSettings, ExportData } from '@/types'
import { settingsApi } from '@/api'
import { useTaskStore } from './taskStore'
import { useNoteStore } from './noteStore'

const defaultSettings: AppSettings = {
  theme: 'light',
  defaultTaskCategory: '默认',
  version: '2.0.0',
}

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref<AppSettings>({ ...defaultSettings })
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchSettings() {
    loading.value = true
    error.value = null
    try {
      settings.value = await settingsApi.fetchSettings()
    } catch (e: any) {
      error.value = e.message || '获取设置失败'
      console.error('Failed to fetch settings:', e)
    } finally {
      loading.value = false
    }
  }

  async function updateSettings(partial: Partial<AppSettings>) {
    try {
      for (const [key, value] of Object.entries(partial)) {
        await settingsApi.updateSetting(key, String(value))
      }
      settings.value = { ...settings.value, ...partial }
    } catch (e: any) {
      error.value = e.message || '更新设置失败'
      throw e
    }
  }

  async function downloadExport() {
    try {
      await settingsApi.downloadExport()
    } catch (e: any) {
      error.value = e.message || '导出失败'
      throw e
    }
  }

  async function importData(data: ExportData) {
    try {
      await settingsApi.importData(data)
      const taskStore = useTaskStore()
      const noteStore = useNoteStore()
      await Promise.all([
        taskStore.fetchTasks(),
        noteStore.fetchNotes(),
        fetchSettings(),
      ])
    } catch (e: any) {
      error.value = e.message || '导入失败'
      throw e
    }
  }

  async function clearAllData() {
    try {
      await settingsApi.clearAllData()
      const taskStore = useTaskStore()
      const noteStore = useNoteStore()
      taskStore.replaceAll([])
      noteStore.replaceAll([])
      settings.value = { ...defaultSettings }
    } catch (e: any) {
      error.value = e.message || '清空数据失败'
      throw e
    }
  }

  /** Migrate localStorage data to backend */
  async function migrateFromLocalStorage(): Promise<{ taskCount: number; noteCount: number } | null> {
    try {
      const rawTasks = localStorage.getItem('focusboard_tasks')
      const rawNotes = localStorage.getItem('focusboard_notes')
      const rawSettings = localStorage.getItem('focusboard_settings')

      const tasks = rawTasks ? JSON.parse(rawTasks) : []
      const notes = rawNotes ? JSON.parse(rawNotes) : []
      const lsSettings = rawSettings ? JSON.parse(rawSettings) : {}

      if (tasks.length === 0 && notes.length === 0) {
        return null
      }

      const exportData: ExportData = {
        tasks,
        notes,
        settings: { ...defaultSettings, ...lsSettings },
        exportedAt: new Date().toISOString(),
      }

      await importData(exportData)
      return { taskCount: tasks.length, noteCount: notes.length }
    } catch (e: any) {
      error.value = e.message || '迁移失败'
      throw e
    }
  }

  /** Check if localStorage has old data */
  function hasLocalStorageData(): boolean {
    try {
      const rawTasks = localStorage.getItem('focusboard_tasks')
      const rawNotes = localStorage.getItem('focusboard_notes')
      if (rawTasks) {
        const tasks = JSON.parse(rawTasks)
        if (Array.isArray(tasks) && tasks.length > 0) return true
      }
      if (rawNotes) {
        const notes = JSON.parse(rawNotes)
        if (Array.isArray(notes) && notes.length > 0) return true
      }
    } catch { /* ignore */ }
    return false
  }

  /** Clear localStorage old data */
  function clearLocalStorageData() {
    try {
      const keysToRemove: string[] = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith('focusboard_')) keysToRemove.push(key)
      }
      keysToRemove.forEach(k => localStorage.removeItem(k))
    } catch { /* ignore */ }
  }

  return {
    settings,
    loading,
    error,
    fetchSettings,
    updateSettings,
    downloadExport,
    importData,
    clearAllData,
    migrateFromLocalStorage,
    hasLocalStorageData,
    clearLocalStorageData,
  }
})
