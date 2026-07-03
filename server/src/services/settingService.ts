import db from '../db/connection.js'
import type { Setting, AppSettings } from '../types/setting.js'
import { nowISO } from '../utils/date.js'

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  defaultTaskCategory: '默认',
  version: '2.0.0',
}

/** Get all settings as key-value object */
export function getSettings(): AppSettings {
  const rows = db.prepare('SELECT key, value FROM settings').all() as Setting[]

  const result: Record<string, string> = {}
  for (const row of rows) {
    result[row.key] = row.value
  }

  return {
    theme: (result.theme as any) ?? DEFAULT_SETTINGS.theme,
    defaultTaskCategory: result.defaultTaskCategory ?? DEFAULT_SETTINGS.defaultTaskCategory,
    version: result.version ?? DEFAULT_SETTINGS.version,
  }
}

/** Get a single setting by key */
export function getSettingByKey(key: string): string | null {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key) as Setting | undefined
  return row?.value ?? null
}

/** Update or insert a setting */
export function setSetting(key: string, value: string): void {
  const now = nowISO()
  db.prepare(
    'INSERT INTO settings (key, value, updatedAt) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value=?, updatedAt=?'
  ).run(key, value, now, value, now)
}
