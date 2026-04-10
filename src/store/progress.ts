import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ModuleProgress {
  id: number
  name: string
  completed: boolean
  quizScore: number | null
  evidenceChecked: boolean
}

type SyncStatus = 'idle' | 'pending' | 'success' | 'error'

interface ProgressStore {
  // Module tracking
  modules: ModuleProgress[]
  initModules: () => void
  updateModuleProgress: (id: number, progress: Partial<ModuleProgress>) => void
  getOverallProgress: () => number
  isModuleUnlocked: (id: number) => boolean

  // Backend sync
  userId: string
  displayName: string
  syncStatus: SyncStatus
  lastSynced: string | null
  syncError: string | null

  setDisplayName: (name: string) => void
  syncToBackend: () => Promise<void>
  loadFromBackend: (userId: string) => Promise<void>
  clearSyncError: () => void
}

const initialModules: ModuleProgress[] = [
  { id: 0, name: 'M0: Preparación', completed: false, quizScore: null, evidenceChecked: false },
  { id: 1, name: 'M1: Fundamentos', completed: false, quizScore: null, evidenceChecked: false },
  { id: 2, name: 'M2: Power Query', completed: false, quizScore: null, evidenceChecked: false },
  { id: 3, name: 'M3: DAX Esencial', completed: false, quizScore: null, evidenceChecked: false },
  { id: 4, name: 'M4: Visualizaciones Básicas', completed: false, quizScore: null, evidenceChecked: false },
  { id: 5, name: 'M5: Interactividad', completed: false, quizScore: null, evidenceChecked: false },
  { id: 6, name: 'M6: Diseño Profesional', completed: false, quizScore: null, evidenceChecked: false },
  { id: 7, name: 'M7: Análisis Avanzado', completed: false, quizScore: null, evidenceChecked: false },
  { id: 8, name: 'M8: Publicación', completed: false, quizScore: null, evidenceChecked: false },
  { id: 9, name: 'M9: Service Avanzado', completed: false, quizScore: null, evidenceChecked: false },
  { id: 10, name: 'M10: Fabric & AI', completed: false, quizScore: null, evidenceChecked: false },
  { id: 11, name: 'Proyecto Final', completed: false, quizScore: null, evidenceChecked: false },
  { id: 12, name: 'M3B: Laboratorio DAX', completed: false, quizScore: null, evidenceChecked: false },
  { id: 13, name: 'M4B: Proyecto Demográfico', completed: false, quizScore: null, evidenceChecked: false },
  { id: 14, name: 'Lab: ETL Complejo', completed: false, quizScore: null, evidenceChecked: false },
  { id: 15, name: 'Lab: DAX Challenge', completed: false, quizScore: null, evidenceChecked: false },
  { id: 16, name: 'Lab: Storytelling', completed: false, quizScore: null, evidenceChecked: false },
  { id: 17, name: 'Lab: RRHH Analytics', completed: false, quizScore: null, evidenceChecked: false },
  { id: 18, name: 'Lab: Supply Chain', completed: false, quizScore: null, evidenceChecked: false },
  { id: 19, name: 'Lab: Marketing ROI', completed: false, quizScore: null, evidenceChecked: false },
]

// Generate or retrieve user ID
const generateUserId = (): string => {
  const stored = localStorage.getItem('novatech-userId')
  if (stored) return stored
  const newId = crypto.randomUUID()
  localStorage.setItem('novatech-userId', newId)
  return newId
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      modules: initialModules,
      userId: generateUserId(),
      displayName: 'Aprendiz',
      syncStatus: 'idle',
      lastSynced: null,
      syncError: null,

      initModules: () => {
        set({ modules: initialModules })
      },

      updateModuleProgress: (id: number, progress: Partial<ModuleProgress>) => {
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === id ? { ...m, ...progress } : m
          )
        }))
        
        // Auto-sync after update
        const state = get()
        state.syncToBackend()
      },

      getOverallProgress: () => {
        const { modules } = get()
        const completed = modules.filter((m) => m.completed).length
        return Math.round((completed / modules.length) * 100)
      },

      isModuleUnlocked: (id: number) => {
        if (id === 0) return true
        const { modules } = get()
        const previousModule = modules[id - 1]
        return previousModule?.completed || true
      },

      setDisplayName: (name: string) => {
        set({ displayName: name })
      },

      syncToBackend: async () => {
        set({ syncStatus: 'pending', syncError: null })
        try {
          const state = get()
          const response = await fetch(`/api/progress/${state.userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              progress: state.modules,
              displayName: state.displayName
            })
          })

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
          }

          set({
            syncStatus: 'success',
            lastSynced: new Date().toISOString(),
            syncError: null
          })

          // Auto-reset status after 3 seconds
          setTimeout(() => {
            set({ syncStatus: 'idle' })
          }, 3000)
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : 'Unknown error'
          set({
            syncStatus: 'error',
            syncError: errorMsg
          })
        }
      },

      loadFromBackend: async (userId: string) => {
        set({ syncStatus: 'pending', syncError: null })
        try {
          const response = await fetch(`/api/progress/${userId}`)

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
          }

          const data = await response.json()
          set({
            userId: data.userId,
            displayName: data.displayName,
            modules: data.progress,
            lastSynced: data.updatedAt,
            syncStatus: 'success',
            syncError: null
          })

          // Auto-reset status after 3 seconds
          setTimeout(() => {
            set({ syncStatus: 'idle' })
          }, 3000)
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : 'Unknown error'
          set({
            syncStatus: 'error',
            syncError: errorMsg
          })
        }
      },

      clearSyncError: () => {
        set({ syncError: null })
      }
    }),
    {
      name: 'novatech-progress'
    }
  )
)
