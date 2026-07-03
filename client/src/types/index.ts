export type Priority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  description: string
  category: string
  priority: Priority
  dueDate: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

export interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface AppSettings {
  theme: 'light' | 'dark'
  defaultTaskCategory: string
  version: string
}

export interface ExportData {
  tasks: Task[]
  notes: Note[]
  settings: AppSettings
  exportedAt: string
}
