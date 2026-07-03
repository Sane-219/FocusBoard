import app from './app.js'
import { initDatabase } from './db/init.js'

const PORT = process.env.PORT || 3000

// Initialize database
initDatabase()

app.listen(PORT, () => {
  console.log(`🚀 FocusBoard API server running at http://localhost:${PORT}`)
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`)
})
