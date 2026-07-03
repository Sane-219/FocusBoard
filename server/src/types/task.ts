export type Priority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  description: string
  category: string
  priority: Priority
  dueDate: string
  completed: number // SQLite uses 0/1 for boolean
  createdAt: string
  updatedAt: string
}

export interface TaskInput {
  title: string
  description?: string
  category?: string
  priority?: Priority
  dueDate?: string
  completed?: boolean
}
