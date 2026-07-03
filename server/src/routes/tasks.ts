import { Router, type Request, type Response, type NextFunction } from 'express'
import * as taskService from '../services/taskService.js'
import { validateTaskInput } from '../utils/validation.js'
import { createError } from '../middleware/errorHandler.js'

const router = Router()

// GET /api/tasks — list all tasks with optional filters
router.get('/', (req: Request, res: Response) => {
  const tasks = taskService.getTasks({
    keyword: req.query.keyword as string,
    completed: req.query.completed as string,
    category: req.query.category as string,
    priority: req.query.priority as string,
  })
  res.json({ success: true, data: tasks })
})

// GET /api/tasks/:id — get single task
router.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  const task = taskService.getTaskById(req.params.id)
  if (!task) {
    return next(createError(404, '任务不存在'))
  }
  res.json({ success: true, data: task })
})

// POST /api/tasks — create task
router.post('/', (req: Request, res: Response, next: NextFunction) => {
  const validation = validateTaskInput(req.body)
  if (!validation.valid) {
    return next(createError(400, validation.errors.join('; ')))
  }

  if (!req.body.title || req.body.title.trim() === '') {
    return next(createError(400, '标题不能为空'))
  }

  const task = taskService.createTask(req.body)
  res.status(201).json({ success: true, data: task })
})

// PUT /api/tasks/:id — update task
router.put('/:id', (req: Request, res: Response, next: NextFunction) => {
  const validation = validateTaskInput(req.body)
  if (!validation.valid) {
    return next(createError(400, validation.errors.join('; ')))
  }

  const task = taskService.updateTask(req.params.id, req.body)
  if (!task) {
    return next(createError(404, '任务不存在'))
  }
  res.json({ success: true, data: task })
})

// PATCH /api/tasks/:id/toggle — toggle completed
router.patch('/:id/toggle', (req: Request, res: Response, next: NextFunction) => {
  const task = taskService.toggleTask(req.params.id)
  if (!task) {
    return next(createError(404, '任务不存在'))
  }
  res.json({ success: true, data: task })
})

// DELETE /api/tasks/:id — delete task
router.delete('/:id', (req: Request, res: Response, next: NextFunction) => {
  const deleted = taskService.deleteTask(req.params.id)
  if (!deleted) {
    return next(createError(404, '任务不存在'))
  }
  res.json({ success: true, message: '删除成功' })
})

export default router
