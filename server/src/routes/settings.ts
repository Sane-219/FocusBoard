import { Router, type Request, type Response, type NextFunction } from 'express'
import * as settingService from '../services/settingService.js'
import { createError } from '../middleware/errorHandler.js'

const router = Router()

// GET /api/settings — get all settings
router.get('/', (_req: Request, res: Response) => {
  const settings = settingService.getSettings()
  res.json({ success: true, data: settings })
})

// GET /api/settings/:key — get single setting
router.get('/:key', (req: Request, res: Response, next: NextFunction) => {
  const value = settingService.getSettingByKey(req.params.key)
  if (value === null) {
    return next(createError(404, '设置项不存在'))
  }
  res.json({ success: true, data: { key: req.params.key, value } })
})

// PUT /api/settings/:key — update setting
router.put('/:key', (req: Request, res: Response, next: NextFunction) => {
  if (!req.body || typeof req.body.value === 'undefined') {
    return next(createError(400, '请提供 value 字段'))
  }

  settingService.setSetting(req.params.key, String(req.body.value))
  res.json({ success: true, data: { key: req.params.key, value: String(req.body.value) } })
})

export default router
