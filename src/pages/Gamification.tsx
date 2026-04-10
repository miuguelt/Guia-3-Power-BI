import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { useProgressStore } from '../store/progress'
import { 
  Trophy, Medal, Star, Zap, Target, Brain,
  CheckCircle, Lock, Flame, Crown, Award,
  TrendingUp, Calendar, Clock, Share2, Users, Package, Megaphone
} from 'lucide-react'

// Definición de badges
interface Badge {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  color: string
  bgColor: string
  condition: (progress: ReturnType<typeof useProgressStore.getState>) => boolean
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  xp: number
}

const badges: Badge[] = [
  // Badges de Progreso de Módulos
  {
    id: 'first-steps',
    name: 'Primeros Pasos',
    description: 'Completar el Módulo 0: Preparación',
    icon: <Star size={24} />,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    condition: (s) => s.modules.find(m => m.id === 0)?.completed || false,
    rarity: 'common',
    xp: 100
  },
  {
    id: 'query-master',
    name: 'Query Master',
    description: 'Completar M2: Power Query',
    icon: <Zap size={24} />,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    condition: (s) => s.modules.find(m => m.id === 2)?.completed || false,
    rarity: 'common',
    xp: 200
  },
  {
    id: 'dax-wizard',
    name: 'DAX Wizard',
    description: 'Completar M3: DAX Esencial con 90%+',
    icon: <Brain size={24} />,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    condition: (s) => {
      const m = s.modules.find(m => m.id === 3)
      return (m?.completed && (m?.quizScore || 0) >= 90) || false
    },
    rarity: 'rare',
    xp: 500
  },
  {
    id: 'viz-expert',
    name: 'Viz Expert',
    description: 'Completar M4, M5 y M6 de Visualización',
    icon: <Target size={24} />,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    condition: (s) => 
      [4, 5, 6].every(id => s.modules.find(m => m.id === id)?.completed),
    rarity: 'rare',
    xp: 600
  },
  {
    id: 'cloud-master',
    name: 'Cloud Master',
    description: 'Completar M8: Publicación y M9: Service Avanzado',
    icon: <Share2 size={24} />,
    color: 'text-sky-600',
    bgColor: 'bg-sky-50',
    condition: (s) => 
      [8, 9].every(id => s.modules.find(m => m.id === id)?.completed || false),
    rarity: 'rare',
    xp: 700
  },
  {
    id: 'fabric-pioneer',
    name: 'Fabric Pioneer',
    description: 'Completar M10: Microsoft Fabric',
    icon: <Medal size={24} />,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    condition: (s) => s.modules.find(m => m.id === 10)?.completed || false,
    rarity: 'epic',
    xp: 1000
  },
  
  // Badges de Laboratorios
  {
    id: 'etl-master',
    name: 'ETL Master',
    description: 'Completar Laboratorio 1: ETL Complejo',
    icon: <Zap size={24} />,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    condition: (s) => s.modules.find(m => m.id === 14)?.completed || false,
    rarity: 'rare',
    xp: 400
  },
  {
    id: 'dax-challenger',
    name: 'DAX Challenger',
    description: 'Completar Laboratorio 2: DAX Challenge',
    icon: <Trophy size={24} />,
    color: 'text-pink-600',
    bgColor: 'bg-pink-50',
    condition: (s) => s.modules.find(m => m.id === 15)?.completed || false,
    rarity: 'rare',
    xp: 400
  },
  {
    id: 'storyteller',
    name: 'Storyteller',
    description: 'Completar Laboratorio 3: Storytelling',
    icon: <Award size={24} />,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    condition: (s) => s.modules.find(m => m.id === 16)?.completed || false,
    rarity: 'rare',
    xp: 400
  },
  {
    id: 'hr-analyst',
    name: 'HR Analyst',
    description: 'Completar Laboratorio 4: RRHH Analytics',
    icon: <Users size={24} />,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    condition: (s) => s.modules.find(m => m.id === 17)?.completed || false,
    rarity: 'rare',
    xp: 400
  },
  {
    id: 'supply-chain-master',
    name: 'Supply Chain Master',
    description: 'Completar Laboratorio 5: Supply Chain',
    icon: <Package size={24} />,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    condition: (s) => s.modules.find(m => m.id === 18)?.completed || false,
    rarity: 'rare',
    xp: 400
  },
  {
    id: 'marketing-pro',
    name: 'Marketing Pro',
    description: 'Completar Laboratorio 6: Marketing ROI',
    icon: <Megaphone size={24} />,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    condition: (s) => s.modules.find(m => m.id === 19)?.completed || false,
    rarity: 'rare',
    xp: 400
  },

  // Badges de Progreso General
  {
    id: 'halfway',
    name: 'Mitad del Camino',
    description: 'Completar 50% de todos los módulos',
    icon: <TrendingUp size={24} />,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    condition: (s) => {
      const completed = s.modules.filter(m => m.completed).length
      return completed >= Math.ceil(s.modules.length / 2)
    },
    rarity: 'rare',
    xp: 800
  },
  {
    id: 'all-star',
    name: 'All-Star',
    description: 'Completar todos los módulos principales',
    icon: <Crown size={24} />,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    condition: (s) => s.modules.filter(m => m.id <= 10).every(m => m.completed),
    rarity: 'epic',
    xp: 2000
  },
  {
    id: 'perfect-score',
    name: 'Perfect Score',
    description: 'Obtener 100% en 5 quizzes diferentes',
    icon: <Flame size={24} />,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    condition: (s) => 
      s.modules.filter(m => m.quizScore === 100).length >= 5,
    rarity: 'legendary',
    xp: 3000
  },

  // Badges Especiales
  {
    id: 'speed-runner',
    name: 'Speed Runner',
    description: 'Completar un módulo en menos de 1 hora',
    icon: <Clock size={24} />,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    condition: () => false, // Requeriría tracking de tiempo
    rarity: 'epic',
    xp: 500
  },
  {
    id: 'consistent',
    name: 'Consistente',
    description: 'Estudiar 7 días consecutivos',
    icon: <Calendar size={24} />,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    condition: () => false, // Requeriría tracking de login diario
    rarity: 'epic',
    xp: 700
  }
]

const rarityColors = {
  common: 'border-gray-200 bg-gray-50',
  rare: 'border-blue-200 bg-blue-50/30',
  epic: 'border-purple-200 bg-purple-50/30',
  legendary: 'border-amber-200 bg-amber-50/30'
}

const rarityNames = {
  common: 'Común',
  rare: 'Raro',
  epic: 'Épico',
  legendary: 'Legendario'
}

const Gamification = () => {
  const modules = useProgressStore((s) => s.modules)
  
  // Calcular badges desbloqueados
  const store = useProgressStore.getState()
  const unlockedBadges = badges.filter(b => b.condition(store))
  const lockedBadges = badges.filter(b => !b.condition(store))
  
  const totalXP = unlockedBadges.reduce((sum, b) => sum + b.xp, 0)
  const progressPercentage = (unlockedBadges.length / badges.length) * 100

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-amber-500 via-purple-500 to-pink-500 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Sistema de Logros
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Tu Progreso <span className="text-yellow-200">& Badges</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-6">
            Completa módulos, laboratorios y quizzes para desbloquear badges. 
            Acumula XP y demuestra tu maestría en Power BI.
          </p>
          
          {/* Stats */}
          <div className="flex gap-6">
            <div className="bg-white/20 backdrop-blur rounded-2xl p-4 border border-white/30">
              <div className="text-3xl font-black">{unlockedBadges.length}</div>
              <div className="text-xs font-bold text-white/70 uppercase">Badges</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-2xl p-4 border border-white/30">
              <div className="text-3xl font-black">{totalXP.toLocaleString()}</div>
              <div className="text-xs font-bold text-white/70 uppercase">XP Total</div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-2xl p-4 border border-white/30">
              <div className="text-3xl font-black">{progressPercentage.toFixed(0)}%</div>
              <div className="text-xs font-bold text-white/70 uppercase">Completado</div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <Trophy size={180} />
        </div>
      </div>

      {/* Progress to Next Level */}
      <Card title="Progreso General" icon={<TrendingUp size={22} />}>
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-bold text-gray-600">
            <span>Nivel: {Math.floor(totalXP / 1000) + 1}</span>
            <span>{totalXP % 1000} / 1000 XP</span>
          </div>
          <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 via-purple-500 to-pink-500 transition-all duration-700"
              style={{ width: `${(totalXP % 1000) / 10}%` }}
            />
          </div>
          <p className="text-xs text-gray-500">
            {1000 - (totalXP % 1000)} XP restantes para el siguiente nivel
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Unlocked Badges */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">
              Badges Desbloqueados
            </h2>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
              {unlockedBadges.length} / {badges.length}
            </span>
          </div>
          
          {unlockedBadges.length === 0 ? (
            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-200 text-center">
              <Lock size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Aún no has desbloqueado badges.</p>
              <p className="text-sm text-gray-400 mt-2">¡Completa módulos para ganar tu primer badge!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {unlockedBadges.map((badge) => (
                <div 
                  key={badge.id}
                  className={`p-4 rounded-2xl border-2 ${rarityColors[badge.rarity]} relative overflow-hidden group hover:shadow-lg transition-all`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl ${badge.bgColor} ${badge.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      {badge.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900 text-sm truncate">{badge.name}</h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          badge.rarity === 'legendary' ? 'bg-amber-100 text-amber-700' :
                          badge.rarity === 'epic' ? 'bg-purple-100 text-purple-700' :
                          badge.rarity === 'rare' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {rarityNames[badge.rarity]}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">{badge.description}</p>
                      <div className="mt-2 flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star size={12} />
                        +{badge.xp} XP
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2">
                    <CheckCircle size={16} className="text-green-500" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Locked Badges */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">
              Próximos Desafíos
            </h2>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">
              {lockedBadges.length} pendientes
            </span>
          </div>
          
          <div className="space-y-3">
            {lockedBadges.slice(0, 6).map((badge) => (
              <div 
                key={badge.id}
                className="p-4 rounded-2xl border-2 border-gray-100 bg-gray-50/50 opacity-60 hover:opacity-80 transition-opacity"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-200 text-gray-400 flex items-center justify-center flex-shrink-0">
                    <Lock size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-600 text-sm">{badge.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-gray-200 text-gray-500">
                        {rarityNames[badge.rarity]}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">{badge.description}</p>
                  </div>
                  <div className="text-xs font-bold text-gray-400">
                    +{badge.xp} XP
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {lockedBadges.length > 6 && (
            <p className="text-center text-sm text-gray-400">
              +{lockedBadges.length - 6} badges más por desbloquear
            </p>
          )}
        </div>
      </div>

      {/* Tips */}
      <ProTip>
        <strong>Consejo:</strong> Los badges de laboratorios otorgan el triple de XP que los módulos básicos. ¡Prioriza completar los laboratorios prácticos para subir de nivel más rápido!
      </ProTip>

      {/* Leaderboard Preview */}
      <Card title="Ranking Global (Próximamente)" icon={<Trophy size={22} />}>
        <div className="p-8 text-center text-gray-400">
          <p className="font-medium">El sistema de ranking global estará disponible pronto.</p>
          <p className="text-sm mt-2">Compite con otros aprendices y sube en la tabla de líderes.</p>
        </div>
      </Card>
    </div>
  )
}

export default Gamification
