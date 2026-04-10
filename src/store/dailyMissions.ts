import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Mission {
  id: string
  title: string
  description: string
  type: 'study_time' | 'complete_module' | 'quiz_score' | 'streak'
  target: number
  current: number
  completed: boolean
  xpReward: number
}

interface DailyMissionsState {
  missions: Mission[]
  lastReset: string
  streak: number
  totalXP: number
  
  // Actions
  generateDailyMissions: () => void
  updateMissionProgress: (type: string, value: number) => void
  checkAndReset: () => void
  getCompletedCount: () => number
  getTotalCount: () => number
}

const getToday = () => new Date().toISOString().split('T')[0]

const generateRandomMissions = (): Mission[] => {
  const missionTemplates = [
    {
      id: 'study_30min',
      title: 'Estudiante Dedicado',
      description: 'Estudia durante 30 minutos',
      type: 'study_time' as const,
      target: 1800,
      xpReward: 100
    },
    {
      id: 'study_1hour',
      title: 'Maratón de Aprendizaje',
      description: 'Estudia durante 1 hora',
      type: 'study_time' as const,
      target: 3600,
      xpReward: 200
    },
    {
      id: 'complete_module',
      title: 'Completar Módulo',
      description: 'Completa 1 módulo o laboratorio',
      type: 'complete_module' as const,
      target: 1,
      xpReward: 150
    },
    {
      id: 'perfect_quiz',
      title: 'Quiz Perfecto',
      description: 'Obtén 100% en un quiz',
      type: 'quiz_score' as const,
      target: 100,
      xpReward: 300
    },
    {
      id: 'maintain_streak',
      title: 'Mantener Rach',
      description: 'Mantén tu racha de días consecutivos',
      type: 'streak' as const,
      target: 3,
      xpReward: 250
    }
  ]
  
  // Seleccionar 3 misiones aleatorias
  const shuffled = [...missionTemplates].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, 3).map(m => ({
    ...m,
    current: 0,
    completed: false
  }))
}

export const useDailyMissionsStore = create<DailyMissionsState>()(
  persist(
    (set, get) => ({
      missions: [],
      lastReset: '',
      streak: 0,
      totalXP: 0,

      generateDailyMissions: () => {
        const today = getToday()
        set({
          missions: generateRandomMissions(),
          lastReset: today
        })
      },

      checkAndReset: () => {
        const today = getToday()
        const { lastReset, missions } = get()
        
        if (lastReset !== today) {
          // Calcular si se completaron las misiones del día anterior para la racha
          const completedYesterday = missions.filter(m => m.completed).length
          const totalYesterday = missions.length
          
          if (totalYesterday > 0 && completedYesterday >= 2) {
            // Mantener o incrementar racha
            set(state => ({ streak: state.streak + 1 }))
          } else if (totalYesterday > 0 && completedYesterday < 2) {
            // Resetear racha
            set({ streak: 0 })
          }
          
          // Generar nuevas misiones
          get().generateDailyMissions()
        } else if (missions.length === 0) {
          // Primera vez
          get().generateDailyMissions()
        }
      },

      updateMissionProgress: (type: string, value: number) => {
        const { missions } = get()
        
        const updatedMissions = missions.map(mission => {
          if (mission.type === type && !mission.completed) {
            const newCurrent = Math.min(mission.current + value, mission.target)
            const completed = newCurrent >= mission.target
            
            if (completed && !mission.completed) {
              // Recompensa XP
              set(state => ({ totalXP: state.totalXP + mission.xpReward }))
            }
            
            return {
              ...mission,
              current: newCurrent,
              completed
            }
          }
          return mission
        })
        
        set({ missions: updatedMissions })
      },

      getCompletedCount: () => {
        return get().missions.filter(m => m.completed).length
      },

      getTotalCount: () => {
        return get().missions.length
      }
    }),
    {
      name: 'daily-missions-storage'
    }
  )
)
