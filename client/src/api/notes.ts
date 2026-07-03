import http from './http.js'
import type { Note } from '@/types'

/** Get all notes with optional keyword filter */
export async function fetchNotes(keyword?: string): Promise<Note[]> {
  const params = new URLSearchParams()
  if (keyword) params.set('keyword', keyword)

  const query = params.toString()
  return http.get(`/notes${query ? '?' + query : ''}`)
}

/** Get a single note by ID */
export async function fetchNote(id: string): Promise<Note> {
  return http.get(`/notes/${id}`)
}

/** Create a new note */
export async function createNote(data: { title: string; content?: string }): Promise<Note> {
  return http.post('/notes', data)
}

/** Update an existing note */
export async function updateNote(id: string, data: Partial<Note>): Promise<Note> {
  return http.put(`/notes/${id}`, data)
}

/** Delete a note */
export async function deleteNote(id: string): Promise<void> {
  return http.delete(`/notes/${id}`)
}
