import { useEffect } from 'react'
import { useStreakStore } from '../../store/streak'
import { Flame, Calendar, Trophy } from 'lucide-react'

export const StreakWidget = () => {
  const { getStreakStatus, recordStudyDay } = useStreakStore()
  const status = getStreakStatus()
  
  // Auto-registrar cuando se monta el componente (simula que el usuario está estudiando)
  useEffect(() => {
    recordStudyDay()
  }, [])
  
  const getStreakMessage = () => {
    if (status.currentStreak === 0) {
      return '¡Empieza hoy tu racha de estudio!'
    } else if (status.currentStreak === 1) {
      return '¡Primer día! Sigue así.'
    } else if (status.currentStreak < 7) {
      return `¡${status.currentStreak} días seguidos! Vas bien.`
    } else if (status.currentStreak < 30) {
      return `¡${status.currentStreak} días! Impresionante constancia.`
    } else {
      return `¡${status.currentStreak} días! Eres un maestro del hábito.`
    }
  }
  
  const getTimeRemaining = () => {
    if (!status.nextStudyDeadline) return null
    
    const now = new Date()
    const diff = status.nextStudyDeadline.getTime() - now.getTime()
    
    if (diff <= 0) return '¡Hoy es el último día!'
    
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    return `${hours}h ${minutes}m restantes`
  }

  return (
    <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Flame size={24} className="text-yellow-300" fill="currentColor" />
            <span className="text-4xl font-black">{status.currentStreak}</span>
            <span className="text-orange-100 text-sm font-medium">días</span>
          </div>
          <p className="text-orange-100 text-sm">{getStreakMessage()}</p>
        </div>
        
        <div className="text-right">
          <div className="flex items-center gap-1 text-yellow-300 mb-1">
            <Trophy size={16} />
            <span className="text-xs font-bold">Récord: {status.longestStreak}</span>
          </div>
          <div className="flex items-center gap-1 text-orange-100">
            <Calendar size={14} />
            <span className="text-xs">{status.totalStudyDays} total</span>
          </div>
        </div>
      </div>
      
      {status.isStreakActive && status.nextStudyDeadline && (
        <div className="mt-4 pt-4 border-t border-white/20">
          <div className="flex items-center justify-between text-sm">
            <span className="text-orange-100">Para mantener tu racha:</span>
            <span className="font-bold text-yellow-300">{getTimeRemaining()}</span>
          </div>
          <div className="mt-2 w-full bg-white/20 h-2 rounded-full overflow-hidden">
            <div 
              className="h-full bg-yellow-300 transition-all"
              style={{ width: `${Math.min((status.currentStreak / 30) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
