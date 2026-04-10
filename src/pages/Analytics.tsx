import { useMemo } from 'react'
import { Card } from '../components/ui/Card'
import { useProgressStore } from '../store/progress'
import { useStudyTimeStore } from '../store/studyTime'
import { 
  TrendingUp, Clock, Target, Award, Brain,
  BarChart3, PieChart, Activity, Calendar, Cloud, CheckCircle, Users, Package, Megaphone, Timer
} from 'lucide-react'

const AnalyticsDashboard = () => {
  const modules = useProgressStore((s) => s.modules)

  const stats = useMemo(() => {
    const completed = modules.filter(m => m.completed)
    const withQuiz = modules.filter(m => m.quizScore !== null)
    
    const avgScore = withQuiz.length > 0
      ? withQuiz.reduce((sum, m) => sum + (m.quizScore || 0), 0) / withQuiz.length
      : 0

    const byCategory = {
      fundamentals: modules.filter(m => [0, 1, 2].includes(m.id)),
      visualization: modules.filter(m => [3, 4, 5].includes(m.id)),
      advanced: modules.filter(m => [6, 7, 8].includes(m.id)),
      cloud: modules.filter(m => [9, 10].includes(m.id)),
      labs: modules.filter(m => [12, 13, 14, 15, 16, 17, 18, 19].includes(m.id))
    }

    // Lab-specific stats
    const labs = modules.filter(m => [12, 13, 14, 15, 16, 17, 18, 19].includes(m.id))
    const newLabs = modules.filter(m => [17, 18, 19].includes(m.id))
    
    return {
      totalModules: modules.length,
      completedModules: completed.length,
      completionRate: Math.round((completed.length / modules.length) * 100),
      avgQuizScore: Math.round(avgScore),
      perfectScores: modules.filter(m => m.quizScore === 100).length,
      totalXP: completed.length * 100 + withQuiz.length * 50,
      byCategory,
      labsCompleted: labs.filter(m => m.completed).length,
      labsTotal: labs.length,
      newLabsCompleted: newLabs.filter(m => m.completed).length,
      newLabsAvgQuiz: newLabs.filter(m => m.quizScore !== null).length > 0
        ? Math.round(newLabs.reduce((sum, m) => sum + (m.quizScore || 0), 0) / newLabs.filter(m => m.quizScore !== null).length)
        : 0
    }
  }, [modules])

  const CategoryCard = ({ title, modules, icon: Icon, color }: any) => {
    const completed = modules.filter((m: any) => m.completed).length
    const progress = modules.length > 0 ? (completed / modules.length) * 100 : 0
    
    return (
      <div className={`p-5 rounded-2xl border-2 ${color} bg-white`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Icon size={20} />
            <h3 className="font-bold text-gray-900">{title}</h3>
          </div>
          <span className="text-2xl font-black">{completed}/{modules.length}</span>
        </div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div className="h-full bg-current transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-xs text-gray-500 mt-2">{Math.round(progress)}% completado</p>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h1 className="text-4xl font-black tracking-tighter mb-4">
            Dashboard de <span className="text-yellow-300">Analytics</span>
          </h1>
          <p className="text-blue-100 max-w-xl leading-relaxed">
            Visualiza tu progreso, identifica áreas de mejora y celebra tus logros.
          </p>
        </div>
        <BarChart3 size={180} className="absolute top-0 right-0 opacity-10" />
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-4xl font-black text-emerald-600 mb-2">{stats.completionRate}%</div>
          <div className="text-xs font-bold text-gray-400 uppercase">Completado</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-4xl font-black text-blue-600 mb-2">{stats.avgQuizScore}</div>
          <div className="text-xs font-bold text-gray-400 uppercase">Promedio Quiz</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-4xl font-black text-purple-600 mb-2">{stats.perfectScores}</div>
          <div className="text-xs font-bold text-gray-400 uppercase">Puntuaciones Perfectas</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-4xl font-black text-amber-600 mb-2">{stats.totalXP.toLocaleString()}</div>
          <div className="text-xs font-bold text-gray-400 uppercase">XP Total</div>
        </div>
      </div>

      {/* Progress by Category */}
      <Card title="Progreso por Categoría" icon={<PieChart size={22} />}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <CategoryCard 
            title="Fundamentos" 
            modules={stats.byCategory.fundamentals} 
            icon={Brain}
            color="border-emerald-200 text-emerald-600"
          />
          <CategoryCard 
            title="Visualización" 
            modules={stats.byCategory.visualization} 
            icon={Target}
            color="border-blue-200 text-blue-600"
          />
          <CategoryCard 
            title="Avanzado" 
            modules={stats.byCategory.advanced} 
            icon={Activity}
            color="border-purple-200 text-purple-600"
          />
          <CategoryCard 
            title="Cloud & Fabric" 
            modules={stats.byCategory.cloud} 
            icon={Cloud}
            color="border-sky-200 text-sky-600"
          />
          <CategoryCard 
            title="Laboratorios" 
            modules={stats.byCategory.labs} 
            icon={Award}
            color="border-amber-200 text-amber-600"
          />
        </div>
      </Card>

      {/* New Labs Metrics */}
      <Card title="Laboratorios Especializados" icon={<TrendingUp size={22} />}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border-2 border-blue-200 bg-blue-50/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Users size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">RRHH Analytics</h3>
                <p className="text-xs text-gray-500">Lab 4</p>
              </div>
            </div>
            <div className="text-2xl font-black text-blue-600 mb-1">
              {stats.newLabsCompleted >= 1 ? '✓ Completado' : 'Pendiente'}
            </div>
          </div>
          
          <div className="p-5 rounded-2xl border-2 border-green-200 bg-green-50/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                <Package size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Supply Chain</h3>
                <p className="text-xs text-gray-500">Lab 5</p>
              </div>
            </div>
            <div className="text-2xl font-black text-green-600 mb-1">
              {stats.newLabsCompleted >= 2 ? '✓ Completado' : 'Pendiente'}
            </div>
          </div>
          
          <div className="p-5 rounded-2xl border-2 border-purple-200 bg-purple-50/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <Megaphone size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Marketing ROI</h3>
                <p className="text-xs text-gray-500">Lab 6</p>
              </div>
            </div>
            <div className="text-2xl font-black text-purple-600 mb-1">
              {stats.newLabsCompleted >= 3 ? '✓ Completado' : 'Pendiente'}
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-gray-600">Progreso Labs Especializados</span>
            <span className="text-lg font-black text-amber-600">{stats.newLabsCompleted}/3</span>
          </div>
          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden mt-2">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-purple-500 transition-all"
              style={{ width: `${(stats.newLabsCompleted / 3) * 100}%` }}
            />
          </div>
          {stats.newLabsAvgQuiz > 0 && (
            <p className="text-xs text-gray-500 mt-2">
              Promedio Quiz: <span className="font-bold text-gray-700">{stats.newLabsAvgQuiz}%</span>
            </p>
          )}
        </div>
      </Card>

      {/* Module Details */}
      <Card title="Detalle por Módulo" icon={<Activity size={22} />}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-xs font-black text-gray-400 uppercase">Módulo</th>
                <th className="text-center py-3 px-4 text-xs font-black text-gray-400 uppercase">Estado</th>
                <th className="text-center py-3 px-4 text-xs font-black text-gray-400 uppercase">Quiz Score</th>
                <th className="text-center py-3 px-4 text-xs font-black text-gray-400 uppercase">Evidencia</th>
              </tr>
            </thead>
            <tbody>
              {modules.map(mod => (
                <tr key={mod.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="font-medium text-gray-900">{mod.name}</div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {mod.completed ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                        <Award size={12} /> Completado
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs font-bold">
                        Pendiente
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {mod.quizScore !== null ? (
                      <span className={`font-bold ${
                        mod.quizScore >= 90 ? 'text-emerald-600' :
                        mod.quizScore >= 70 ? 'text-blue-600' :
                        'text-amber-600'
                      }`}>
                        {mod.quizScore}%
                      </span>
                    ) : (
                      <span className="text-gray-300">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {mod.evidenceChecked ? (
                      <span className="text-emerald-600">
                        <CheckCircle size={18} className="mx-auto" />
                      </span>
                    ) : (
                      <span className="text-gray-300">
                        <Clock size={18} className="mx-auto" />
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default AnalyticsDashboard
