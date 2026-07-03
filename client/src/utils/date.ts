/** Format a date string to a human-readable local date string */
export function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return ''
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

/** Format a date string to a human-readable local datetime string */
export function formatDateTime(dateStr: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return ''
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** Get today's date in YYYY-MM-DD format */
export function getTodayISO(): string {
  return new Date().toISOString().split('T')[0]
}

/** Get current ISO datetime string */
export function nowISO(): string {
  return new Date().toISOString()
}

/** Check if a due date has passed and the task is not completed */
export function isOverdue(dueDate: string, completed: boolean): boolean {
  if (completed || !dueDate) return false
  const due = new Date(dueDate)
  if (isNaN(due.getTime())) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  due.setHours(0, 0, 0, 0)
  return due < today
}

/** Check if a due date is today */
export function isDueToday(dueDate: string): boolean {
  if (!dueDate) return false
  return dueDate === getTodayISO()
}
