import express from 'express'
import cors from 'cors'
import progressRouter from './routes/progress.js'
import db from './db.js'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  })
})

// Mount routes
app.use('/api', progressRouter)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════╗
║  NovaTech Power BI Backend Running           ║
╠══════════════════════════════════════════════╣
║  🚀 Server: http://localhost:${PORT}         ║
║  📊 Health: http://localhost:${PORT}/api/health        ║
║  💾 Database: ./novatech.db                  ║
╚══════════════════════════════════════════════╝
  `)
})

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...')
  db.close()
  process.exit(0)
})
