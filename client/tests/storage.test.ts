import { describe, it, expect, beforeEach, vi } from 'vitest'
import { storageGet, storageSet, storageRemove, storageClearAll } from '../src/utils/storage'

describe('storageGet', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns fallback when key does not exist', () => {
    expect(storageGet('nonexistent', 'default')).toBe('default')
  })

  it('returns parsed value when key exists', () => {
    localStorage.setItem('focusboard_test', JSON.stringify({ a: 1 }))
    expect(storageGet('test', {})).toEqual({ a: 1 })
  })

  it('returns fallback when JSON is corrupted', () => {
    localStorage.setItem('focusboard_test', '{invalid json!!!')
    expect(storageGet('test', 'fallback')).toBe('fallback')
  })

  it('returns fallback when localStorage throws', () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage error')
    })
    expect(storageGet('key', 42)).toBe(42)
    spy.mockRestore()
  })
})

describe('storageSet', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('stores JSON stringified value', () => {
    storageSet('mykey', { x: 10 })
    expect(JSON.parse(localStorage.getItem('focusboard_mykey')!)).toEqual({ x: 10 })
  })

  it('does not throw when localStorage is full', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    expect(() => storageSet('key', 'value')).not.toThrow()
    spy.mockRestore()
  })
})

describe('storageRemove', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('removes the key', () => {
    localStorage.setItem('focusboard_key', 'val')
    storageRemove('key')
    expect(localStorage.getItem('focusboard_key')).toBeNull()
  })
})

describe('storageClearAll', () => {
  it('removes only app-prefixed keys', () => {
    localStorage.setItem('focusboard_a', '1')
    localStorage.setItem('focusboard_b', '2')
    localStorage.setItem('other_key', '3')
    storageClearAll()
    expect(localStorage.getItem('focusboard_a')).toBeNull()
    expect(localStorage.getItem('focusboard_b')).toBeNull()
    expect(localStorage.getItem('other_key')).toBe('3')
  })
})
