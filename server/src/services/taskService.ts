import db from '../db/connection.js'
import type { Task, TaskInput } from '../types/task.js'
import { generateId } from '../utils/id.js'
import { nowISO } from '../utils/date.js'

interface TaskFilters {
  keyword?: string
  completed?: string
  category?: string
  priority?: string
}

/** Get all tasks with optional filters */
export function getTasks(filters: TaskFilters = {}): Task[] {
  let sql = 'SELECT * FROM tasks WHERE 1=1'
  const params: any[] = []

  if (filters.keyword) {
    sql += ' AND (title LIKE ? OR description LIKE ?)'
    const kw = `%${filters.keyword}%`
    params.push(kw, kw)
  }

  if (filters.completed !== undefined && filters.completed !== '') {
    sql += ' AND completed = ?'
    params.push(filters.completed === 'true' || filters.completed === '1' ? 1 : 0)
  }

  if (filters.category) {
    sql += ' AND category = ?'
    params.push(filters.category)
  }

  if (filters.priority) {
    sql += ' AND priority = ?'
    params.push(filters.priority)
  }

  sql += ' ORDER BY createdAt DESC'

  return db.prepare(sql).all(...params) as Task[]
}

/** Get a single task by ID */
export function getTaskById(id: string): Task | undefined {
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as Task | undefined
}

/** Create a new task */
export function createTask(input: TaskInput): Task {
  const now = nowISO()
  const task: Task = {
    id: generateId(),
    title: input.title.trim(),
    description: input.description ?? '',
    category: input.category ?? '默认',
    priority: input.priority ?? 'medium',
    dueDate: input.dueDate ?? '',
    completed: input.completed ? 1 : 0,
    createdAt: now,
    updatedAt: now,
  }

  db.prepare(
    'INSERT INTO tasks (id, title, description, category, priority, dueDate, completed, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(task.id, task.title, task.description, task.category, task.priority, task.dueDate, task.completed, task.createdAt, task.updatedAt)

  return task
}

/** Update an existing task */
export function updateTask(id: string, input: Partial<TaskInput>): Task | null {
  const existing = getTaskById(id)
  if (!existing) return null

  const now = nowISO()
  const updated: Task = {
    ...existing,
    title: input.title !== undefined ? input.title.trim() : existing.title,
    description: input.description ?? existing.description,
    category: input.category ?? existing.category,
    priority: input.priority ?? existing.priority,
    dueDate: input.dueDate ?? existing.dueDate,
    completed: input.completed !== undefined ? (input.completed ? 1 : 0) : existing.completed,
    updatedAt: now,
  }

  db.prepare(
    'UPDATE tasks SET title=?, description=?, category=?, priority=?, dueDate=?, completed=?, updatedAt=? WHERE id=?'
  ).run(updated.title, updated.description, updated.category, updated.priority, updated.dueDate, updated.completed, updated.updatedAt, id)

  return updated
}

/** Toggle task completed status */
export function toggleTask(id: string): Task | null {
  const existing = getTaskById(id)
  if (!existing) return null

  const now = nowISO()
  const newCompleted = existing.completed ? 0 : 1

  db.prepare('UPDATE tasks SET completed=?, updatedAt=? WHERE id=?').run(newCompleted, now, id)

  return { ...existing, completed: newCompleted, updatedAt: now }
}

/** Delete a task */
export function deleteTask(id: string): boolean {
  const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id)
  return result.changes > 0
}

/** Get all unique categories */
export function getCategories(): string[] {
  const rows = db.prepare('SELECT DISTINCT category FROM tasks WHERE category IS NOT NULL AND category != ""').all() as { category: string }[]
  return rows.map(r => r.category).sort()
}
