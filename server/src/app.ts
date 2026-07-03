import express from 'express'
import cors from 'cors'
import taskRoutes from './routes/tasks.js'
import noteRoutes from './routes/notes.js'
import settingRoutes from './routes/settings.js'
import importExportRoutes from './routes/importExport.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))

// API routes
app.use('/api/tasks', taskRoutes)
app.use('/api/notes', noteRoutes)
app.use('/api/settings', settingRoutes)
app.use('/api/export', importExportRoutes)
app.use('/api/import', importExportRoutes)
app.use('/api/data', importExportRoutes)

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'FocusBoard API is running', version: '2.0.0' })
})

// Error handling
app.use(errorHandler)

export default app
