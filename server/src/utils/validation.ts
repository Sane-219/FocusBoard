import type { TaskInput } from '../types/task.js'
import type { NoteInput } from '../types/note.js'

const VALID_PRIORITIES = ['low', 'medium', 'high']

/** Validate task creation/update input */
export function validateTaskInput(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['请求体无效'] }
  }

  if (data.title !== undefined) {
    if (typeof data.title !== 'string' || data.title.trim() === '') {
      errors.push('标题不能为空')
    }
  }

  if (data.priority !== undefined) {
    if (!VALID_PRIORITIES.includes(data.priority)) {
      errors.push('优先级必须是 low、medium 或 high')
    }
  }

  if (data.completed !== undefined) {
    if (typeof data.completed !== 'boolean' && data.completed !== 0 && data.completed !== 1) {
      errors.push('completed 必须是布尔值')
    }
  }

  return { valid: errors.length === 0, errors }
}

/** Validate note creation/update input */
export function validateNoteInput(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['请求体无效'] }
  }

  if (data.title !== undefined) {
    if (typeof data.title !== 'string' || data.title.trim() === '') {
      errors.push('标题不能为空')
    }
  }

  return { valid: errors.length === 0, errors }
}

/** Validate imported data structure */
export function validateImportData(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['数据格式无效'] }
  }

  if (data.tasks !== undefined) {
    if (!Array.isArray(data.tasks)) {
      errors.push('tasks 必须是数组')
    } else {
      for (let i = 0; i < data.tasks.length; i++) {
        const t = data.tasks[i]
        if (!t.id || !t.title || !['low', 'medium', 'high'].includes(t.priority)) {
          errors.push(`tasks[${i}] 格式无效`)
          break
        }
      }
    }
  }

  if (data.notes !== undefined) {
    if (!Array.isArray(data.notes)) {
      errors.push('notes 必须是数组')
    } else {
      for (let i = 0; i < data.notes.length; i++) {
        const n = data.notes[i]
        if (!n.id || !n.title) {
          errors.push(`notes[${i}] 格式无效`)
          break
        }
      }
    }
  }

  return { valid: errors.length === 0, errors }
}
