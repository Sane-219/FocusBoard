import http from './http.js'
import type { Task, Priority } from '@/types'

interface TaskFilters {
  keyword?: string
  completed?: string
  category?: string
  priority?: string
}

/** Get all tasks with optional filters */
export async function fetchTasks(filters: TaskFilters = {}): Promise<Task[]> {
  const params = new URLSearchParams()
  if (filters.keyword) params.set('keyword', filters.keyword)
  if (filters.completed) params.set('completed', filters.completed)
  if (filters.category) params.set('category', filters.category)
  if (filters.priority) params.set('priority', filters.priority)

  const query = params.toString()
  return http.get(`/tasks${query ? '?' + query : ''}`)
}

/** Get a single task by ID */
export async function fetchTask(id: string): Promise<Task> {
  return http.get(`/tasks/${id}`)
}

/** Create a new task */
export async function createTask(data: {
  title: string
  description?: string
  category?: string
  priority?: Priority
  dueDate?: string
  completed?: boolean
}): Promise<Task> {
  return http.post('/tasks', data)
}

/** Update an existing task */
export async function updateTask(id: string, data: Partial<Task>): Promise<Task> {
  return http.put(`/tasks/${id}`, data)
}

/** Toggle task completed status */
export async function toggleTask(id: string): Promise<Task> {
  return http.patch(`/tasks/${id}/toggle`)
}

/** Delete a task */
export async function deleteTask(id: string): Promise<void> {
  return http.delete(`/tasks/${id}`)
}
