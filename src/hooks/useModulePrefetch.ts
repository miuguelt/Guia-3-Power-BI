import { useEffect } from 'react'
import { useProgressStore } from '../store/progress'
import { MODULES } from '../data/moduleMeta'

export function useModulePrefetch(currentModuleId: number | null) {
  const modules = useProgressStore((s) => s.modules)
  const isModuleUnlocked = useProgressStore((s) => s.isModuleUnlocked)

  useEffect(() => {
    if (currentModuleId === null) return

    // Find the next unlocked module
    const nextModuleId = MODULES.find(m => 
      m.id > currentModuleId && 
      isModuleUnlocked(m.id) &&
      !modules.find(mod => mod.id === m.id)?.completed
    )?.id

    if (nextModuleId !== undefined) {
      const nextModule = MODULES.find(m => m.id === nextModuleId)
      if (nextModule) {
        // Prefetch the route for the next module
        import(`../pages/${nextModule.path.replace('/', '').replace('modulo', 'M').replace('laboratorio', 'Lab').replace(/[^a-zA-Z0-9]/g, '')}.tsx`).catch(() => {
          // Silently fail if prefetch fails
        })
      }
    }
  }, [currentModuleId, modules, isModuleUnlocked])
}
