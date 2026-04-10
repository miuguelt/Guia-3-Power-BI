import { useEffect } from 'react'
import { Card } from '../components/ui/Card'
import { useLeaderboardStore } from '../store/leaderboard'
import { useProgressStore } from '../store/progress'
import { useStudyTimeStore } from '../store/studyTime'
import { useDailyMissionsStore } from '../store/dailyMissions'
import { 
  Trophy, Medal, Star, TrendingUp, Users, Target, 
  Clock, Flame, ChevronUp, ChevronDown, Minus
} from 'lucide-react'

const formatTime = (seconds: number) => {
  const hours = Math.floor(seconds / 3600)
  return `${hours}h`
}

const formatNumber = (num: number) => {
  return num.toLocaleString()
}

export default function Leaderboard() {
  const { entries, generateMockData, getUserRank, getTopUsers, getNearbyUsers, updateUserStats } = useLeaderboardStore()
  const modules = useProgressStore((s) => s.modules)
  const { getTotalStudyTime, getCurrentStreak } = useStudyTimeStore()
  const { totalXP: missionsXP } = useDailyMissionsStore()

  useEffect(() => {
    generateMockData()
  }, [generateMockData])

  // Actualizar estadísticas del usuario actual
  useEffect(() => {
    const completedCount = modules.filter(m => m.completed).length
    const progress = Math.round((completedCount / modules.length) * 100)
    const studyTime = getTotalStudyTime()
    const streak = getCurrentStreak()
    const progressXP = completedCount * 100
    const totalXP = progressXP + missionsXP

    updateUserStats({
      progress,
      completedModules: completedCount,
      totalXP,
      studyTime,
      streak
    })
  }, [modules, getTotalStudyTime, getCurrentStreak, missionsXP, updateUserStats])

  const userRank = getUserRank()
  const topUsers = getTopUsers(5)
  const nearbyUsers = getNearbyUsers(3)

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Competición Amigable
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Leaderboard <span className="text-yellow-200">Global</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-6">
            Compite con otros estudiantes y mantén tu racha de aprendizaje. 
            Todos los rankings son anónimos.
          </p>
          
          {/* User Stats */}
          <div className="flex gap-6">
            <div className="bg-white/20 backdrop-blur rounded-2xl p-4 border border-white/30">
              <div className="text-3xl font-black">#{userRank}</div>
              <div className="text-xs font-bold text-white/70 uppercase">Tu Posición</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-2xl p-4 border border-white/30">
              <div className="text-3xl font-black">{formatNumber(entries.find(e => e.isCurrentUser)?.totalXP || 0)}</div>
              <div className="text-xs font-bold text-white/70 uppercase">XP Total</div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <Trophy size={180} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top 5 */}
        <div className="lg:col-span-2 space-y-6">
          <Card title="Top Estudiantes" icon={<Trophy size={22} className="text-amber-500" />}>
            <div className="space-y-3">
              {topUsers.map((user, index) => (
                <div 
                  key={user.id}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    user.isCurrentUser 
                      ? 'bg-amber-50 border-amber-200 shadow-md' 
                      : 'bg-white border-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg ${
                      index === 0 ? 'bg-yellow-400 text-yellow-900' :
                      index === 1 ? 'bg-gray-300 text-gray-700' :
                      index === 2 ? 'bg-amber-600 text-amber-100' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {index < 3 ? (
                        <Medal size={20} />
                      ) : (
                        index + 1
                      )}
                    </div>

                    {/* Avatar */}
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-12 h-12 rounded-xl bg-gray-100"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-900 truncate">
                          {user.isCurrentUser ? 'Tú' : user.name}
                        </h3>
                        {user.isCurrentUser && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-bold">
                            TÚ
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Target size={12} />
                          {user.progress}% progreso
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Star size={12} />
                          {user.completedModules} módulos
                        </span>
                      </div>
                    </div>

                    {/* XP */}
                    <div className="text-right">
                      <div className="text-lg font-black text-purple-600">
                        {formatNumber(user.totalXP)}
                      </div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase">XP</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Your Position Context */}
          <Card title="Tu Posición" icon={<TrendingUp size={22} className="text-blue-500" />}>
            <div className="space-y-3">
              {nearbyUsers.map((user, index) => (
                <div 
                  key={user.id}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    user.isCurrentUser 
                      ? 'bg-blue-50 border-blue-200 shadow-md' 
                      : 'bg-white border-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Rank */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${
                      user.isCurrentUser ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {entries.findIndex(e => e.id === user.id) + 1}
                    </div>

                    {/* Avatar */}
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-10 h-10 rounded-lg bg-gray-100"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold truncate ${
                        user.isCurrentUser ? 'text-blue-900' : 'text-gray-700'
                      }`}>
                        {user.isCurrentUser ? 'Tú' : user.name}
                      </h3>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-bold text-purple-600">
                          {formatNumber(user.totalXP)}
                        </div>
                        <div className="text-[10px] text-gray-400">XP</div>
                      </div>
                      
                      {/* Trend */}
                      {user.isCurrentUser ? (
                        <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                          <ChevronUp size={16} />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-gray-100 text-gray-400 flex items-center justify-center">
                          <Minus size={16} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <Card title="Tus Estadísticas" icon={<Star size={22} className="text-purple-500" />}>
            <div className="space-y-4">
              <StatItem 
                icon={<Trophy size={16} />}
                label="Posición Global"
                value={`#${userRank}`}
                color="text-amber-600"
              />
              <StatItem 
                icon={<Target size={16} />}
                label="Progreso"
                value={`${entries.find(e => e.isCurrentUser)?.progress || 0}%`}
                color="text-blue-600"
              />
              <StatItem 
                icon={<Users size={16} />}
                label="Módulos"
                value={`${entries.find(e => e.isCurrentUser)?.completedModules || 0}/20`}
                color="text-green-600"
              />
              <StatItem 
                icon={<Clock size={16} />}
                label="Tiempo de Estudio"
                value={formatTime(entries.find(e => e.isCurrentUser)?.studyTime || 0)}
                color="text-purple-600"
              />
              <StatItem 
                icon={<Flame size={16} />}
                label="Racha"
                value={`${entries.find(e => e.isCurrentUser)?.streak || 0} días`}
                color="text-orange-600"
              />
            </div>
          </Card>

          <Card title="Motivación" icon={<TrendingUp size={22} className="text-green-500" />}>
            <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-200">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-bold text-green-800">¡Sigue así!</span> Estás en el 
                <span className="font-bold text-green-700"> top {Math.ceil((userRank / entries.length) * 100)}% </span> 
                de todos los estudiantes. Completa más módulos para subir en el ranking.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function StatItem({ icon, label, value, color }: { 
  icon: React.ReactNode
  label: string
  value: string
  color: string
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-white ${color}`}>
          {icon}
        </div>
        <span className="text-sm font-medium text-gray-600">{label}</span>
      </div>
      <span className={`font-black ${color}`}>{value}</span>
    </div>
  )
}
