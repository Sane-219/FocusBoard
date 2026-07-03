import { describe, it, expect } from 'vitest'
import { calcCompletionRate, countByCategory, countByPriority } from '../src/utils/stats'
import type { Task } from '../src/types'

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: '1',
    title: 'Test',
    description: '',
    category: '默认',
    priority: 'medium',
    dueDate: '',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

describe('calcCompletionRate', () => {
  it('returns 0 for empty array', () => {
    expect(calcCompletionRate([])).toBe(0)
  })

  it('returns 100 when all completed', () => {
    const tasks = [makeTask({ completed: true }), makeTask({ completed: true })]
    expect(calcCompletionRate(tasks)).toBe(100)
  })

  it('returns 0 when none completed', () => {
    const tasks = [makeTask({ completed: false }), makeTask({ completed: false })]
    expect(calcCompletionRate(tasks)).toBe(0)
  })

  it('returns 50 for half completed', () => {
    const tasks = [makeTask({ completed: true }), makeTask({ completed: false })]
    expect(calcCompletionRate(tasks)).toBe(50)
  })

  it('rounds to nearest integer', () => {
    const tasks = [
      makeTask({ completed: true }),
      makeTask({ completed: false }),
      makeTask({ completed: false }),
    ]
    expect(calcCompletionRate(tasks)).toBe(33)
  })
})

describe('countByCategory', () => {
  it('returns empty object for no tasks', () => {
    expect(countByCategory([])).toEqual({})
  })

  it('groups tasks by category', () => {
    const tasks = [
      makeTask({ category: '工作' }),
      makeTask({ category: '工作' }),
      makeTask({ category: '生活' }),
    ]
    expect(countByCategory(tasks)).toEqual({ '工作': 2, '生活': 1 })
  })

  it('uses "未分类" for empty category', () => {
    const tasks = [makeTask({ category: '' })]
    expect(countByCategory(tasks)).toEqual({ '未分类': 1 })
  })
})

describe('countByPriority', () => {
  it('counts tasks by priority', () => {
    const tasks = [
      makeTask({ priority: 'high' }),
      makeTask({ priority: 'high' }),
      makeTask({ priority: 'low' }),
    ]
    expect(countByPriority(tasks)).toEqual({ high: 2, medium: 0, low: 1 })
  })
})
