import type { Task } from './task.js'
import type { Note } from './note.js'
import type { AppSettings } from './setting.js'

export interface ExportData {
  tasks: Task[]
  notes: Note[]
  settings: AppSettings
  exportedAt: string
}
