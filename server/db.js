import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = process.env.DATA_DIR || __dirname
const dbPath = path.join(dataDir, 'novatech_db.json')

class JsonDB {
  constructor(filePath) {
    this.filePath = filePath
    this.data = {
      user_progress: {},
      sync_logs: []
    }
    this.isLoaded = false
  }

  async load() {
    if (this.isLoaded) return
    try {
      const content = await fs.readFile(this.filePath, 'utf-8')
      this.data = JSON.parse(content)
      this.isLoaded = true
    } catch (error) {
      if (error.code === 'ENOENT') {
        await this.save() // Create file if it doesn't exist
        this.isLoaded = true
      } else {
        console.error('Error loading DB:', error)
      }
    }
  }

  async save() {
    try {
      await fs.writeFile(this.filePath, JSON.stringify(this.data, null, 2), 'utf-8')
    } catch (error) {
      console.error('Error saving DB:', error)
    }
  }

  async getUser(userId) {
    await this.load()
    return this.data.user_progress[userId] || null
  }

  async setUser(userId, displayName, progressJson) {
    await this.load()
    const now = new Date().toISOString()
    const existing = this.data.user_progress[userId]
    
    this.data.user_progress[userId] = {
      user_id: userId,
      display_name: displayName,
      progress_json: progressJson,
      created_at: existing ? existing.created_at : now,
      updated_at: now
    }
    await this.save()
  }

  async addLog(userId, action) {
    await this.load()
    this.data.sync_logs.push({
      user_id: userId,
      action,
      timestamp: new Date().toISOString()
    })
    // Keep logs manageable
    if (this.data.sync_logs.length > 1000) {
      this.data.sync_logs = this.data.sync_logs.slice(-1000)
    }
    await this.save()
  }

  async getStats() {
    await this.load()
    return {
      totalUsers: Object.keys(this.data.user_progress).length,
      totalSyncs: this.data.sync_logs.length
    }
  }
}

const db = new JsonDB(dbPath)
export default db
