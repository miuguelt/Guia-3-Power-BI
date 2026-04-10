import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface LeaderboardEntry {
  id: string
  name: string
  avatar: string
  progress: number
  completedModules: number
  totalXP: number
  studyTime: number
  streak: number
  isCurrentUser: boolean
}

interface LeaderboardState {
  entries: LeaderboardEntry[]
  userId: string
  userName: string
  
  // Actions
  generateMockData: () => void
  updateUserStats: (stats: Partial<LeaderboardEntry>) => void
  getUserRank: () => number
  getTopUsers: (count: number) => LeaderboardEntry[]
  getNearbyUsers: (range: number) => LeaderboardEntry[]
}

const generateMockUsers = (): LeaderboardEntry[] => {
  const names = [
    'Ana García', 'Carlos Ruiz', 'María López', 'Juan Martínez',
    'Laura Torres', 'Pedro Sánchez', 'Sofia Ramírez', 'Diego Herrera',
    'Valentina Castro', 'Andrés Vargas', 'Camila Rojas', 'Mateo Díaz',
    'Isabella Morales', 'Sebastián Ortega', 'Luciana Mendoza',
    'Tomás Aguilar', 'Emma Silva', 'Lucas Fuentes', 'Antonella Bravo',
    'Benjamín Paredes', 'Renata Campos', 'Facundo Arias', 'Julieta Luna'
  ]
  
  const avatars = [
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Zack',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Molly',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Bear',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Gizmo'
  ]
  
  return names.map((name, index) => ({
    id: `user-${index}`,
    name,
    avatar: avatars[index % avatars.length] + index,
    progress: Math.floor(Math.random() * 100),
    completedModules: Math.floor(Math.random() * 20),
    totalXP: Math.floor(Math.random() * 5000),
    studyTime: Math.floor(Math.random() * 50000),
    streak: Math.floor(Math.random() * 30),
    isCurrentUser: false
  }))
}

export const useLeaderboardStore = create<LeaderboardState>()(
  persist(
    (set, get) => ({
      entries: [],
      userId: '',
      userName: '',

      generateMockData: () => {
        const { userId, userName, entries } = get()
        
        // Si ya hay datos, no regenerar
        if (entries.length > 0) return
        
        // Generar ID único para el usuario si no existe
        const newUserId = userId || `user-${Date.now()}`
        const newUserName = userName || 'Tú'
        
        const mockUsers = generateMockUsers()
        
        // Insertar usuario actual en posición aleatoria (top 50%)
        const randomPosition = Math.floor(Math.random() * (mockUsers.length / 2))
        const currentUser: LeaderboardEntry = {
          id: newUserId,
          name: newUserName,
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
          progress: 0,
          completedModules: 0,
          totalXP: 0,
          studyTime: 0,
          streak: 0,
          isCurrentUser: true
        }
        
        mockUsers.splice(randomPosition, 0, currentUser)
        
        // Ordenar por XP
        const sorted = mockUsers.sort((a, b) => b.totalXP - a.totalXP)
        
        set({ 
          entries: sorted,
          userId: newUserId,
          userName: newUserName
        })
      },

      updateUserStats: (stats) => {
        const { entries, userId } = get()
        
        const updatedEntries = entries.map(entry => {
          if (entry.id === userId) {
            return { ...entry, ...stats }
          }
          return entry
        })
        
        // Reordenar por XP
        const sorted = updatedEntries.sort((a, b) => b.totalXP - a.totalXP)
        
        set({ entries: sorted })
      },

      getUserRank: () => {
        const { entries, userId } = get()
        const index = entries.findIndex(e => e.id === userId)
        return index + 1
      },

      getTopUsers: (count: number) => {
        return get().entries.slice(0, count)
      },

      getNearbyUsers: (range: number) => {
        const { entries, userId } = get()
        const userIndex = entries.findIndex(e => e.id === userId)
        
        if (userIndex === -1) return entries.slice(0, range * 2 + 1)
        
        const start = Math.max(0, userIndex - range)
        const end = Math.min(entries.length, userIndex + range + 1)
        
        return entries.slice(start, end)
      }
    }),
    {
      name: 'leaderboard-storage'
    }
  )
)
