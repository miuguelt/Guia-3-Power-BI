import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface StreakStore {
  lastStudyDate: string | null
  currentStreak: number
  longestStreak: number
  studyDays: string[] // Array de fechas en formato ISO (YYYY-MM-DD)
  totalStudyDays: number
  
  recordStudyDay: () => void
  getStreakStatus: () => {
    currentStreak: number
    longestStreak: number
    totalStudyDays: number
    isStreakActive: boolean
    nextStudyDeadline: Date | null
  }
}

export const useStreakStore = create<StreakStore>()(
  persist(
    (set, get) => ({
      lastStudyDate: null,
      currentStreak: 0,
      longestStreak: 0,
      studyDays: [],
      totalStudyDays: 0,

      recordStudyDay: () => {
        const today = new Date()
        const todayStr = today.toISOString().split('T')[0]
        
        const { lastStudyDate, studyDays, currentStreak, longestStreak } = get()
        
        // Si ya estudió hoy, no hacer nada
        if (lastStudyDate === todayStr) {
          return
        }
        
        const yesterday = new Date(today)
        yesterday.setDate(yesterday.getDate() - 1)
        const yesterdayStr = yesterday.toISOString().split('T')[0]
        
        let newStreak = 1
        
        // Si estudió ayer, incrementar streak
        if (lastStudyDate === yesterdayStr) {
          newStreak = currentStreak + 1
        }
        
        const newLongestStreak = Math.max(longestStreak, newStreak)
        const newStudyDays = [...studyDays, todayStr]
        
        set({
          lastStudyDate: todayStr,
          currentStreak: newStreak,
          longestStreak: newLongestStreak,
          studyDays: newStudyDays,
          totalStudyDays: newStudyDays.length
        })
      },

      getStreakStatus: () => {
        const { currentStreak, longestStreak, totalStudyDays, lastStudyDate } = get()
        
        // Verificar si el streak está activo (estudió hoy o ayer)
        const today = new Date().toISOString().split('T')[0]
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yesterdayStr = yesterday.toISOString().split('T')[0]
        
        const isStreakActive = lastStudyDate === today || lastStudyDate === yesterdayStr
        
        // Calcular deadline para mantener streak
        let nextStudyDeadline: Date | null = null
        if (isStreakActive && lastStudyDate === today) {
          const tomorrow = new Date()
          tomorrow.setDate(tomorrow.getDate() + 1)
          tomorrow.setHours(23, 59, 59, 999)
          nextStudyDeadline = tomorrow
        } else if (isStreakActive && lastStudyDate === yesterdayStr) {
          const todayDeadline = new Date()
          todayDeadline.setHours(23, 59, 59, 999)
          nextStudyDeadline = todayDeadline
        }
        
        return {
          currentStreak: isStreakActive ? currentStreak : 0,
          longestStreak,
          totalStudyDays,
          isStreakActive,
          nextStudyDeadline
        }
      }
    }),
    {
      name: 'novatech-streak'
    }
  )
)
