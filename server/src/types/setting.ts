export interface Setting {
  key: string
  value: string
  updatedAt: string
}

export interface AppSettings {
  theme: 'light' | 'dark'
  defaultTaskCategory: string
  version: string
}
