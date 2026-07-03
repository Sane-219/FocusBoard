import db from '../db/connection.js'
import type { Note, NoteInput } from '../types/note.js'
import { generateId } from '../utils/id.js'
import { nowISO } from '../utils/date.js'

interface NoteFilters {
  keyword?: string
}

/** Get all notes with optional filters */
export function getNotes(filters: NoteFilters = {}): Note[] {
  let sql = 'SELECT * FROM notes WHERE 1=1'
  const params: any[] = []

  if (filters.keyword) {
    sql += ' AND (title LIKE ? OR content LIKE ?)'
    const kw = `%${filters.keyword}%`
    params.push(kw, kw)
  }

  sql += ' ORDER BY updatedAt DESC'

  return db.prepare(sql).all(...params) as Note[]
}

/** Get a single note by ID */
export function getNoteById(id: string): Note | undefined {
  return db.prepare('SELECT * FROM notes WHERE id = ?').get(id) as Note | undefined
}

/** Create a new note */
export function createNote(input: NoteInput): Note {
  const now = nowISO()
  const note: Note = {
    id: generateId(),
    title: input.title.trim(),
    content: input.content ?? '',
    createdAt: now,
    updatedAt: now,
  }

  db.prepare(
    'INSERT INTO notes (id, title, content, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)'
  ).run(note.id, note.title, note.content, note.createdAt, note.updatedAt)

  return note
}

/** Update an existing note */
export function updateNote(id: string, input: Partial<NoteInput>): Note | null {
  const existing = getNoteById(id)
  if (!existing) return null

  const now = nowISO()
  const updated: Note = {
    ...existing,
    title: input.title !== undefined ? input.title.trim() : existing.title,
    content: input.content ?? existing.content,
    updatedAt: now,
  }

  db.prepare(
    'UPDATE notes SET title=?, content=?, updatedAt=? WHERE id=?'
  ).run(updated.title, updated.content, updated.updatedAt, id)

  return updated
}

/** Delete a note */
export function deleteNote(id: string): boolean {
  const result = db.prepare('DELETE FROM notes WHERE id = ?').run(id)
  return result.changes > 0
}
