import { Router, type Request, type Response, type NextFunction } from 'express'
import * as noteService from '../services/noteService.js'
import { validateNoteInput } from '../utils/validation.js'
import { createError } from '../middleware/errorHandler.js'

const router = Router()

// GET /api/notes — list all notes
router.get('/', (req: Request, res: Response) => {
  const notes = noteService.getNotes({
    keyword: req.query.keyword as string,
  })
  res.json({ success: true, data: notes })
})

// GET /api/notes/:id — get single note
router.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  const note = noteService.getNoteById(req.params.id)
  if (!note) {
    return next(createError(404, '笔记不存在'))
  }
  res.json({ success: true, data: note })
})

// POST /api/notes — create note
router.post('/', (req: Request, res: Response, next: NextFunction) => {
  const validation = validateNoteInput(req.body)
  if (!validation.valid) {
    return next(createError(400, validation.errors.join('; ')))
  }

  if (!req.body.title || req.body.title.trim() === '') {
    return next(createError(400, '标题不能为空'))
  }

  const note = noteService.createNote(req.body)
  res.status(201).json({ success: true, data: note })
})

// PUT /api/notes/:id — update note
router.put('/:id', (req: Request, res: Response, next: NextFunction) => {
  const validation = validateNoteInput(req.body)
  if (!validation.valid) {
    return next(createError(400, validation.errors.join('; ')))
  }

  const note = noteService.updateNote(req.params.id, req.body)
  if (!note) {
    return next(createError(404, '笔记不存在'))
  }
  res.json({ success: true, data: note })
})

// DELETE /api/notes/:id — delete note
router.delete('/:id', (req: Request, res: Response, next: NextFunction) => {
  const deleted = noteService.deleteNote(req.params.id)
  if (!deleted) {
    return next(createError(404, '笔记不存在'))
  }
  res.json({ success: true, message: '删除成功' })
})

export default router
