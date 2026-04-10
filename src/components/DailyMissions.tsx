import { useEffect } from 'react'
import { useDailyMissionsStore } from '../store/dailyMissions'
import { Card } from './ui/Card'
import { CheckCircle, Circle, Clock, Target, Zap, Trophy, Flame } from 'lucide-react'

export function DailyMissions() {
  const { missions, streak, totalXP, checkAndReset, getCompletedCount, getTotalCount } = useDailyMissionsStore()

  useEffect(() => {
    checkAndReset()
  }, [checkAndReset])

  const completedCount = getCompletedCount()
  const totalCount = getTotalCount()
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    return `${mins}m`
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'study_time': return <Clock size={18} />
      case 'complete_module': return <Target size={18} />
      case 'quiz_score': return <Trophy size={18} />
      case 'streak': return <Flame size={18} />
      default: return <Zap size={18} />
    }
  }

  const getProgressText = (mission: typeof missions[0]) => {
    switch (mission.type) {
      case 'study_time':
        return `${formatTime(mission.current)} / ${formatTime(mission.target)}`
      case 'quiz_score':
        return `${mission.current}% / ${mission.target}%`
      default:
        return `${mission.current} / ${mission.target}`
    }
  }

  if (missions.length === 0) {
    return null
  }

  return (
    <Card title="Misiones Diarias" icon={<Zap size={22} className="text-amber-500" />}>
      <div className="space-y-4">
        {/* Progress Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-600">Progreso:</span>
            <span className="text-lg font-black text-amber-600">{completedCount}/{totalCount}</span>
          </div>
          <div className="flex items-center gap-3">
            {streak > 0 && (
              <div className="flex items-center gap-1 text-orange-500">
                <Flame size={16} />
                <span className="font-bold text-sm">{streak} días</span>
              </div>
            )}
            <div className="flex items-center gap-1 text-purple-600">
              <Trophy size={16} />
              <span className="font-bold text-sm">{totalXP} XP</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Missions List */}
        <div className="space-y-3">
          {missions.map((mission) => (
            <div 
              key={mission.id}
              className={`p-4 rounded-2xl border-2 transition-all ${
                mission.completed 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-white border-gray-100'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-xl ${
                  mission.completed 
                    ? 'bg-green-500 text-white' 
                    : 'bg-amber-100 text-amber-600'
                }`}>
                  {mission.completed ? <CheckCircle size={18} /> : getIcon(mission.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`font-bold text-sm truncate ${
                      mission.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                    }`}>
                      {mission.title}
                    </h4>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      mission.completed 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      +{mission.xpReward} XP
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{mission.description}</p>
                  
                  {/* Progress */}
                  <div className="flex items-center justify-between">
                    <div className="flex-1 mr-3">
                      <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all ${
                            mission.completed ? 'bg-green-500' : 'bg-amber-400'
                          }`}
                          style={{ width: `${Math.min((mission.current / mission.target) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-500 whitespace-nowrap">
                      {getProgressText(mission)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All completed message */}
        {completedCount === totalCount && totalCount > 0 && (
          <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200 text-center">
            <CheckCircle className="mx-auto text-green-500 mb-2" size={32} />
            <p className="font-bold text-green-800">¡Misiones Completadas!</p>
            <p className="text-sm text-green-600">Has ganado {missions.reduce((sum, m) => sum + (m.completed ? m.xpReward : 0), 0)} XP hoy</p>
          </div>
        )}
      </div>
    </Card>
  )
}
