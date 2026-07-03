import type { Task } from '@/types'
import { isOverdue } from './date'

/** Calculate task completion rate as a percentage (0-100) */
export function calcCompletionRate(tasks: Task[]): number {
  if (tasks.length === 0) return 0
  const completed = tasks.filter(t => t.completed).length
  return Math.round((completed / tasks.length) * 100)
}

/** Count tasks by category */
export function countByCategory(tasks: Task[]): Record<string, number> {
  const map: Record<string, number> = {}
  for (const t of tasks) {
    const cat = t.category || '未分类'
    map[cat] = (map[cat] || 0) + 1
  }
  return map
}

/** Count tasks by priority */
export function countByPriority(tasks: Task[]): Record<string, number> {
  const map: Record<string, number> = { low: 0, medium: 0, high: 0 }
  for (const t of tasks) {
    map[t.priority] = (map[t.priority] || 0) + 1
  }
  return map
}

/** Count overdue tasks */
export function countOverdue(tasks: Task[]): number {
  return tasks.filter(t => isOverdue(t.dueDate, t.completed)).length
}
