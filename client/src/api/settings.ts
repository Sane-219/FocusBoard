import http from './http.js'
import type { AppSettings, ExportData } from '@/types'

/** Get all settings */
export async function fetchSettings(): Promise<AppSettings> {
  return http.get('/settings')
}

/** Update a single setting */
export async function updateSetting(key: string, value: string): Promise<void> {
  return http.put(`/settings/${key}`, { value })
}

/** Export all data */
export async function exportData(): Promise<ExportData> {
  return http.get('/export')
}

/** Import data (overwrite) */
export async function importData(data: ExportData): Promise<{ taskCount: number; noteCount: number }> {
  return http.post('/import', data)
}

/** Clear all data */
export async function clearAllData(): Promise<void> {
  return http.delete('/data')
}

/** Download export as JSON file */
export async function downloadExport(): Promise<void> {
  const data = await exportData()
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `focusboard-backup-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}
