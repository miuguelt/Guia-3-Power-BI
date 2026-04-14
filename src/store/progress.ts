import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MODULES, getModuleById } from '../data/moduleMeta'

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

  // UI state
  collapsedSections: string[]
  toggleSection: (sectionId: string) => void

  setDisplayName: (name: string) => void
  syncToBackend: () => Promise<void>
  loadFromBackend: (userId: string) => Promise<void>
  clearSyncError: () => void
}

const initialModules: ModuleProgress[] = MODULES.map(m => ({
  id: m.id,
  name: m.shortName,
  completed: false,
  quizScore: null,
  evidenceChecked: false
}))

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
      collapsedSections: [],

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
      },

      toggleSection: (sectionId: string) => {
        set((state) => ({
          collapsedSections: state.collapsedSections.includes(sectionId)
            ? state.collapsedSections.filter(id => id !== sectionId)
            : [...state.collapsedSections, sectionId]
        }))
      }
    }),
    {
      name: 'novatech-progress'
    }
  )
)
