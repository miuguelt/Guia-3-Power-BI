import { useState, useCallback } from 'react'
import { useToast } from '../components/ui/Toast'
import { useProgressStore } from '../store/progress'

interface UseModuleQuizOptions {
  moduleId: number
  passingScore?: number
  onPass?: (score: number) => void
  onFail?: (score: number) => void
}

interface UseModuleQuizReturn {
  showQuiz: boolean
  setShowQuiz: (show: boolean) => void
  handleQuizComplete: (score: number) => void
  isCompleted: boolean
  quizScore: number | null
}

export const useModuleQuiz = ({
  moduleId,
  passingScore = 70,
  onPass,
  onFail,
}: UseModuleQuizOptions): UseModuleQuizReturn => {
  const [showQuiz, setShowQuiz] = useState(false)
  const { addToast } = useToast()
  const updateModuleProgress = useProgressStore((s) => s.updateModuleProgress)
  const module = useProgressStore((s) => s.modules[moduleId])

  const handleQuizComplete = useCallback(
    (score: number) => {
      if (score >= passingScore) {
        updateModuleProgress(moduleId, { completed: true, quizScore: score })
        addToast({
          type: 'success',
          message: `¡Excelente! Obtuviste ${score}%. Módulo completado.`,
          duration: 4000,
        })
        onPass?.(score)
      } else {
        addToast({
          type: 'error',
          message: `Necesitas ${passingScore}%. Obtuviste ${score}%. Intenta de nuevo.`,
          duration: 4000,
        })
        setShowQuiz(false)
        onFail?.(score)
      }
    },
    [moduleId, passingScore, updateModuleProgress, addToast, onPass, onFail]
  )

  return {
    showQuiz,
    setShowQuiz,
    handleQuizComplete,
    isCompleted: module?.completed ?? false,
    quizScore: module?.quizScore ?? null,
  }
}
