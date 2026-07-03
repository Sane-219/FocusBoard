import { Router, type Request, type Response, type NextFunction } from 'express'
import db from '../db/connection.js'
import * as taskService from '../services/taskService.js'
import * as noteService from '../services/noteService.js'
import * as settingService from '../services/settingService.js'
import { validateImportData } from '../utils/validation.js'
import { createError } from '../middleware/errorHandler.js'
import { nowISO } from '../utils/date.js'

const router = Router()

// GET /api/export — export all data
router.get('/', (_req: Request, res: Response) => {
  const tasks = taskService.getTasks()
  const notes = noteService.getNotes()
  const settings = settingService.getSettings()

  res.json({
    success: true,
    data: {
      tasks,
      notes,
      settings,
      exportedAt: nowISO(),
    },
  })
})

// POST /api/import — import data (overwrite)
router.post('/', (req: Request, res: Response, next: NextFunction) => {
  const validation = validateImportData(req.body)
  if (!validation.valid) {
    return next(createError(400, validation.errors.join('; ')))
  }

  const { tasks = [], notes = [], settings } = req.body

  // Use transaction for atomicity
  const importAll = db.transaction(() => {
    // Clear existing data
    db.prepare('DELETE FROM tasks').run()
    db.prepare('DELETE FROM notes').run()

    // Insert tasks
    const insertTask = db.prepare(
      'INSERT INTO tasks (id, title, description, category, priority, dueDate, completed, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )
    for (const t of tasks) {
      insertTask.run(
        t.id, t.title, t.description ?? '', t.category ?? '默认',
        t.priority ?? 'medium', t.dueDate ?? '', t.completed ? 1 : 0,
        t.createdAt ?? nowISO(), t.updatedAt ?? nowISO()
      )
    }

    // Insert notes
    const insertNote = db.prepare(
      'INSERT INTO notes (id, title, content, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)'
    )
    for (const n of notes) {
      insertNote.run(n.id, n.title, n.content ?? '', n.createdAt ?? nowISO(), n.updatedAt ?? nowISO())
    }

    // Update settings
    if (settings) {
      if (settings.theme) settingService.setSetting('theme', settings.theme)
      if (settings.defaultTaskCategory) settingService.setSetting('defaultTaskCategory', settings.defaultTaskCategory)
      if (settings.version) settingService.setSetting('version', settings.version)
    }
  })

  try {
    importAll()
    res.json({
      success: true,
      data: { taskCount: tasks.length, noteCount: notes.length },
      message: `成功导入 ${tasks.length} 个任务和 ${notes.length} 个笔记`,
    })
  } catch (err) {
    next(createError(500, '导入失败：数据库写入错误'))
  }
})

// DELETE /api/data — clear all data
router.delete('/', (_req: Request, res: Response, next: NextFunction) => {
  try {
    db.prepare('DELETE FROM tasks').run()
    db.prepare('DELETE FROM notes').run()
    db.prepare('DELETE FROM settings').run()

    // Re-insert default settings
    const now = nowISO()
    db.prepare('INSERT INTO settings (key, value, updatedAt) VALUES (?, ?, ?)').run('theme', 'light', now)
    db.prepare('INSERT INTO settings (key, value, updatedAt) VALUES (?, ?, ?)').run('defaultTaskCategory', '默认', now)
    db.prepare('INSERT INTO settings (key, value, updatedAt) VALUES (?, ?, ?)').run('version', '2.0.0', now)

    res.json({ success: true, message: '所有数据已清空' })
  } catch (err) {
    next(createError(500, '清空数据失败'))
  }
})

export default router
