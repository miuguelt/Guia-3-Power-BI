import { useEffect, useState } from 'react'
import { useStudyTimeStore } from '../store/studyTime'
import { Play, Pause, Square, Clock } from 'lucide-react'

interface StudyTimerProps {
  moduleId: number
  moduleName: string
}

export function StudyTimer({ moduleId, moduleName }: StudyTimerProps) {
  const {
    currentSession,
    isTimerRunning,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
    getCurrentSessionTime
  } = useStudyTimeStore()

  const [displayTime, setDisplayTime] = useState(0)
  const isActive = currentSession?.moduleId === moduleId && isTimerRunning
  const isPaused = currentSession?.moduleId === moduleId && !isTimerRunning

  // Actualizar tiempo cada segundo
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>

    if (isActive) {
      interval = setInterval(() => {
        setDisplayTime(getCurrentSessionTime())
      }, 1000)
    } else if (isPaused) {
      setDisplayTime(getCurrentSessionTime())
    } else {
      setDisplayTime(0)
    }

    return () => clearInterval(interval)
  }, [isActive, isPaused, getCurrentSessionTime])

  // Formatear tiempo
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStart = () => {
    startTimer(moduleId, moduleName)
  }

  const handlePause = () => {
    pauseTimer()
  }

  const handleResume = () => {
    resumeTimer()
  }

  const handleStop = () => {
    stopTimer()
  }

  // Determinar estado del timer
  const showStart = !currentSession || currentSession.moduleId !== moduleId
  const showPaused = isPaused
  const showRunning = isActive

  return (
    <div className={`rounded-2xl p-4 border-2 transition-all ${
      showRunning 
        ? 'bg-amber-50 border-amber-200 shadow-md' 
        : showPaused
          ? 'bg-yellow-50 border-yellow-200'
          : 'bg-gray-50 border-gray-200'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${
            showRunning 
              ? 'bg-amber-500 text-white animate-pulse' 
              : showPaused
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-200 text-gray-600'
          }`}>
            <Clock size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">
              {showRunning ? 'Estudiando...' : showPaused ? 'Pausado' : 'Timer de Estudio'}
            </h3>
            <p className={`font-mono text-lg font-black ${
              showRunning ? 'text-amber-600' : showPaused ? 'text-yellow-600' : 'text-gray-600'
            }`}>
              {formatTime(displayTime)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {showStart && (
            <button
              onClick={handleStart}
              className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm transition-colors"
            >
              <Play size={16} />
              Iniciar
            </button>
          )}

          {showRunning && (
            <>
              <button
                onClick={handlePause}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-bold text-sm transition-colors"
              >
                <Pause size={16} />
                Pausar
              </button>
              <button
                onClick={handleStop}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-sm transition-colors"
              >
                <Square size={16} />
                Finalizar
              </button>
            </>
          )}

          {showPaused && (
            <>
              <button
                onClick={handleResume}
                className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm transition-colors"
              >
                <Play size={16} />
                Continuar
              </button>
              <button
                onClick={handleStop}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-sm transition-colors"
              >
                <Square size={16} />
                Finalizar
              </button>
            </>
          )}
        </div>
      </div>

      {showRunning && (
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 h-1 bg-amber-200 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 animate-pulse" style={{ width: '100%' }} />
          </div>
          <span className="text-xs text-amber-600 font-medium">Grabando tiempo...</span>
        </div>
      )}
    </div>
  )
}
