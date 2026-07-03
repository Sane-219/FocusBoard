import { describe, it, expect } from 'vitest'
import { validateImportData } from '../src/utils/validate'

describe('validateImportData', () => {
  it('returns null for non-object input', () => {
    expect(validateImportData(null)).toBeNull()
    expect(validateImportData(undefined)).toBeNull()
    expect(validateImportData('string')).toBeNull()
    expect(validateImportData(123)).toBeNull()
  })

  it('returns null for completely invalid structure', () => {
    expect(validateImportData({ foo: 'bar' })).toEqual({
      tasks: [],
      notes: [],
      settings: { theme: 'light', defaultTaskCategory: '默认', version: '1.0.0' },
      exportedAt: expect.any(String),
    })
  })

  it('accepts valid tasks', () => {
    const data = {
      tasks: [
        {
          id: 'abc',
          title: 'Task 1',
          description: '',
          category: '默认',
          priority: 'high',
          dueDate: '',
          completed: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      notes: [],
      settings: { theme: 'light', defaultTaskCategory: '默认', version: '1.0.0' },
    }
    const result = validateImportData(data)
    expect(result).not.toBeNull()
    expect(result!.tasks).toHaveLength(1)
  })

  it('filters out invalid tasks', () => {
    const data = {
      tasks: [
        { id: 'abc', title: 'Valid', completed: false, priority: 'low' },
        { title: 'No id', completed: false, priority: 'low' },
        { id: 123, title: 'Bad id type', completed: false, priority: 'low' },
      ],
      notes: [],
    }
    const result = validateImportData(data)
    expect(result!.tasks).toHaveLength(1)
    expect(result!.tasks[0].id).toBe('abc')
  })

  it('accepts valid notes', () => {
    const data = {
      tasks: [],
      notes: [
        {
          id: 'n1',
          title: 'Note 1',
          content: 'Hello world',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    }
    const result = validateImportData(data)
    expect(result!.notes).toHaveLength(1)
  })

  it('filters out invalid notes', () => {
    const data = {
      tasks: [],
      notes: [
        { id: 'n1', title: 'Valid', content: 'ok' },
        { id: 'n2', title: 123, content: 'bad title type' },
        { content: 'no title or id' },
      ],
    }
    const result = validateImportData(data)
    expect(result!.notes).toHaveLength(1)
  })

  it('provides default settings when missing', () => {
    const data = { tasks: [], notes: [] }
    const result = validateImportData(data)
    expect(result!.settings).toEqual({
      theme: 'light',
      defaultTaskCategory: '默认',
      version: '1.0.0',
    })
  })
})
