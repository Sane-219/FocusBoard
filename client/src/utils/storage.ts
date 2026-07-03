const STORAGE_PREFIX = 'focusboard_'

/** Safely read a value from localStorage with fallback */
export function storageGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

/** Safely write a value to localStorage */
export function storageSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
  } catch (e) {
    console.warn(`Failed to write to localStorage [${key}]:`, e)
  }
}

/** Safely remove a value from localStorage */
export function storageRemove(key: string): void {
  try {
    localStorage.removeItem(STORAGE_PREFIX + key)
  } catch (e) {
    console.warn(`Failed to remove from localStorage [${key}]:`, e)
  }
}

/** Clear all app-related keys from localStorage */
export function storageClearAll(): void {
  try {
    const keysToRemove: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(key)
      }
    }
    keysToRemove.forEach(k => localStorage.removeItem(k))
  } catch (e) {
    console.warn('Failed to clear localStorage:', e)
  }
}
