import { describe, it, expect } from 'vitest'
import { isOverdue, isDueToday, formatDate, getTodayISO } from '../src/utils/date'

describe('isOverdue', () => {
  it('returns false if task is completed', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    expect(isOverdue(yesterday, true)).toBe(false)
  })

  it('returns false if dueDate is empty', () => {
    expect(isOverdue('', false)).toBe(false)
  })

  it('returns false if dueDate is invalid', () => {
    expect(isOverdue('not-a-date', false)).toBe(false)
  })

  it('returns true if due date is in the past and not completed', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    expect(isOverdue(yesterday, false)).toBe(true)
  })

  it('returns false if due date is in the future', () => {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]
    expect(isOverdue(tomorrow, false)).toBe(false)
  })

  it('returns false if due date is today', () => {
    const today = getTodayISO()
    expect(isOverdue(today, false)).toBe(false)
  })
})

describe('isDueToday', () => {
  it('returns true for today', () => {
    expect(isDueToday(getTodayISO())).toBe(true)
  })

  it('returns false for yesterday', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    expect(isDueToday(yesterday)).toBe(false)
  })

  it('returns false for empty string', () => {
    expect(isDueToday('')).toBe(false)
  })
})

describe('formatDate', () => {
  it('formats a valid date string', () => {
    const result = formatDate('2024-01-15')
    expect(result).toContain('2024')
    expect(result).toContain('01')
    expect(result).toContain('15')
  })

  it('returns empty string for invalid input', () => {
    expect(formatDate('')).toBe('')
    expect(formatDate('invalid')).toBe('')
  })
})
