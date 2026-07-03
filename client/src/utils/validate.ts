import type { Task, Note, AppSettings, ExportData } from '@/types'

/** Validate that an object looks like a valid Task */
function isValidTask(obj: any): obj is Task {
  return (
    typeof obj === 'object' &&
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.completed === 'boolean' &&
    ['low', 'medium', 'high'].includes(obj.priority)
  )
}

/** Validate that an object looks like a valid Note */
function isValidNote(obj: any): obj is Note {
  return (
    typeof obj === 'object' &&
    typeof obj.id === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.content === 'string'
  )
}

/** Validate imported JSON data structure. Returns null if invalid. */
export function validateImportData(data: any): ExportData | null {
  if (!data || typeof data !== 'object') return null

  const tasks = Array.isArray(data.tasks) ? data.tasks.filter(isValidTask) : []
  const notes = Array.isArray(data.notes) ? data.notes.filter(isValidNote) : []

  const settings: AppSettings = {
    theme: data.settings?.theme === 'dark' ? 'dark' : 'light',
    defaultTaskCategory: typeof data.settings?.defaultTaskCategory === 'string'
      ? data.settings.defaultTaskCategory
      : '默认',
    version: typeof data.settings?.version === 'string'
      ? data.settings.version
      : '1.0.0',
  }

  return { tasks, notes, settings, exportedAt: data.exportedAt || new Date().toISOString() }
}

/** Read and parse a JSON file from File input, returns null on error */
export function readJsonFile(file: File): Promise<any> {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        resolve(JSON.parse(reader.result as string))
      } catch {
        resolve(null)
      }
    }
    reader.onerror = () => resolve(null)
    reader.readAsText(file)
  })
}
