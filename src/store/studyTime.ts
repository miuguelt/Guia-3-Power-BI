import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface StudySession {
  moduleId: number
  moduleName: string
  startTime: string
  endTime?: string
  duration: number // en segundos
  date: string
}

interface DailyStudy {
  date: string
  totalTime: number // en segundos
  sessions: number
}

interface StudyTimeStore {
  // Estado
  currentSession: StudySession | null
  isTimerRunning: boolean
  studyHistory: StudySession[]
  dailyStats: DailyStudy[]
  
  // Acciones del timer
  startTimer: (moduleId: number, moduleName: string) => void
  pauseTimer: () => void
  resumeTimer: () => void
  stopTimer: () => void
  
  // Estadísticas
  getTodayStudyTime: () => number
  getWeekStudyTime: () => number
  getTotalStudyTime: () => number
  getModuleStudyTime: (moduleId: number) => number
  getCurrentSessionTime: () => number
  
  // Rachas
  getCurrentStreak: () => number
  getLongestStreak: () => number
}

const getToday = () => new Date().toISOString().split('T')[0]

export const useStudyTimeStore = create<StudyTimeStore>()(
  persist(
    (set, get) => ({
      // Estado inicial
      currentSession: null,
      isTimerRunning: false,
      studyHistory: [],
      dailyStats: [],

      // Iniciar timer
      startTimer: (moduleId, moduleName) => {
        const now = new Date()
        const session: StudySession = {
          moduleId,
          moduleName,
          startTime: now.toISOString(),
          duration: 0,
          date: getToday()
        }
        set({ currentSession: session, isTimerRunning: true })
      },

      // Pausar timer
      pauseTimer: () => {
        const { currentSession, isTimerRunning } = get()
        if (!currentSession || !isTimerRunning) return

        const now = new Date()
        const start = new Date(currentSession.startTime)
        const elapsed = Math.floor((now.getTime() - start.getTime()) / 1000)
        
        set({
          currentSession: {
            ...currentSession,
            duration: currentSession.duration + elapsed
          },
          isTimerRunning: false
        })
      },

      // Reanudar timer
      resumeTimer: () => {
        const { currentSession } = get()
        if (!currentSession) return

        set({
          currentSession: {
            ...currentSession,
            startTime: new Date().toISOString()
          },
          isTimerRunning: true
        })
      },

      // Detener timer y guardar
      stopTimer: () => {
        const { currentSession, isTimerRunning, studyHistory, dailyStats } = get()
        if (!currentSession) return

        let finalDuration = currentSession.duration
        if (isTimerRunning) {
          const now = new Date()
          const start = new Date(currentSession.startTime)
          finalDuration += Math.floor((now.getTime() - start.getTime()) / 1000)
        }

        const completedSession: StudySession = {
          ...currentSession,
          endTime: new Date().toISOString(),
          duration: finalDuration
        }

        // Actualizar estadísticas diarias
        const today = getToday()
        const existingDaily = dailyStats.find(d => d.date === today)
        const updatedDailyStats = existingDaily
          ? dailyStats.map(d => 
              d.date === today 
                ? { ...d, totalTime: d.totalTime + finalDuration, sessions: d.sessions + 1 }
                : d
            )
          : [...dailyStats, { date: today, totalTime: finalDuration, sessions: 1 }]

        set({
          currentSession: null,
          isTimerRunning: false,
          studyHistory: [...studyHistory, completedSession],
          dailyStats: updatedDailyStats
        })
      },

      // Obtener tiempo de estudio de hoy
      getTodayStudyTime: () => {
        const today = getToday()
        const todayStat = get().dailyStats.find(d => d.date === today)
        return todayStat?.totalTime || 0
      },

      // Obtener tiempo de estudio de la semana
      getWeekStudyTime: () => {
        const today = new Date()
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
        
        return get().dailyStats
          .filter(d => new Date(d.date) >= weekAgo)
          .reduce((sum, d) => sum + d.totalTime, 0)
      },

      // Obtener tiempo total de estudio
      getTotalStudyTime: () => {
        return get().dailyStats.reduce((sum, d) => sum + d.totalTime, 0)
      },

      // Obtener tiempo de estudio por módulo
      getModuleStudyTime: (moduleId: number) => {
        return get().studyHistory
          .filter(s => s.moduleId === moduleId)
          .reduce((sum, s) => sum + s.duration, 0)
      },

      // Obtener tiempo de sesión actual
      getCurrentSessionTime: () => {
        const { currentSession, isTimerRunning } = get()
        if (!currentSession) return 0

        let duration = currentSession.duration
        if (isTimerRunning) {
          const now = new Date()
          const start = new Date(currentSession.startTime)
          duration += Math.floor((now.getTime() - start.getTime()) / 1000)
        }
        return duration
      },

      // Obtener racha actual
      getCurrentStreak: () => {
        const { dailyStats } = get()
        if (dailyStats.length === 0) return 0

        const sorted = [...dailyStats].sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        )

        const today = getToday()
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yesterdayStr = yesterday.toISOString().split('T')[0]

        // Verificar si hay estudio hoy o ayer
        const lastStudy = sorted[0]
        if (lastStudy.date !== today && lastStudy.date !== yesterdayStr) {
          return 0
        }

        // Contar días consecutivos
        let streak = 1
        for (let i = 1; i < sorted.length; i++) {
          const current = new Date(sorted[i - 1].date)
          const prev = new Date(sorted[i].date)
          const diffDays = Math.floor((current.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24))
          
          if (diffDays === 1) {
            streak++
          } else {
            break
          }
        }

        return streak
      },

      // Obtener racha más larga
      getLongestStreak: () => {
        const { dailyStats } = get()
        if (dailyStats.length === 0) return 0

        const sorted = [...dailyStats].sort((a, b) => 
          new Date(a.date).getTime() - new Date(b.date).getTime()
        )

        let longestStreak = 1
        let currentStreak = 1

        for (let i = 1; i < sorted.length; i++) {
          const current = new Date(sorted[i].date)
          const prev = new Date(sorted[i - 1].date)
          const diffDays = Math.floor((current.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24))
          
          if (diffDays === 1) {
            currentStreak++
            longestStreak = Math.max(longestStreak, currentStreak)
          } else {
            currentStreak = 1
          }
        }

        return longestStreak
      }
    }),
    {
      name: 'study-time-storage'
    }
  )
)
