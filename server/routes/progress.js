import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET /api/progress/:userId - Retrieve user progress
router.get('/progress/:userId', async (req, res) => {
  const { userId } = req.params

  if (!userId) {
    return res.status(400).json({ error: 'userId is required' })
  }

  try {
    const user = await db.getUser(userId)

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const progressData = JSON.parse(user.progress_json)

    res.json({
      userId: user.user_id,
      displayName: user.display_name,
      progress: progressData,
      createdAt: user.created_at,
      updatedAt: user.updated_at
    })
  } catch (error) {
    console.error('Error fetching progress:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// POST /api/progress/:userId - Save/update user progress
router.post('/progress/:userId', async (req, res) => {
  const { userId } = req.params
  const { progress, displayName } = req.body

  if (!userId) {
    return res.status(400).json({ error: 'userId is required' })
  }

  if (!progress) {
    return res.status(400).json({ error: 'progress data is required' })
  }

  try {
    const progressJson = JSON.stringify(progress)
    const name = displayName || 'Aprendiz'

    await db.setUser(userId, name, progressJson)
    await db.addLog(userId, 'sync')

    res.json({ ok: true, userId, message: 'Progress saved successfully' })
  } catch (error) {
    console.error('Error saving progress:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// GET /api/stats - Get basic statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = await db.getStats()
    res.json({
      ...stats,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
