import { FC } from 'react'
import { NavLink } from 'react-router-dom'
import { useProgressStore } from '../../store/progress'
import { getModuleById, getModulesBySection } from '../../data/moduleMeta'
import {
  CheckCircle, Lock, BookOpen, FileText,
  Database, Award, Calculator, LayoutDashboard,
  ChevronRight, Trophy, BarChart3, Settings, Heart, ChevronDown
} from 'lucide-react'

export const Sidebar: FC = () => {
  const modules = useProgressStore((s) => s.modules)
  const isUnlocked = useProgressStore((s) => s.isModuleUnlocked)
  const getOverallProgress = useProgressStore((s) => s.getOverallProgress)
  const collapsedSections = useProgressStore((s) => s.collapsedSections)
  const toggleSection = useProgressStore((s) => s.toggleSection)
  const progress = getOverallProgress()

  const isCollapsed = (sectionId: string) => collapsedSections.includes(sectionId)

  const renderModuleLink = (id: number) => {
    const mod = modules.find(m => m.id === id)
    const moduleMeta = getModuleById(id)
    if (!mod || !moduleMeta) return null

    const unlocked = isUnlocked(id)
    const path = moduleMeta.path

    return (
      <NavLink
        key={id}
        to={path}
        className={({ isActive }) => `
          flex items-center gap-3 px-3 py-2 rounded-xl transition-all relative group
          ${
            isActive
              ? 'bg-novatech-primary text-white shadow-md shadow-novatech-primary/20'
              : unlocked
              ? 'text-gray-600 hover:bg-gray-100'
              : 'text-gray-300 opacity-60 cursor-not-allowed'
          }
        `}
        onClick={(e) => {
          if (!unlocked) e.preventDefault()
        }}
      >
        <div className={`w-2 h-2 rounded-full ${
          mod.completed ? 'bg-novatech-success' : unlocked ? 'bg-novatech-primary' : 'bg-gray-300'
        }`} />
        <span className="flex-1 text-sm font-medium truncate">{moduleMeta.shortName}</span>
        {mod.completed ? (
          <CheckCircle size={14} className="text-novatech-success" />
        ) : !unlocked ? (
          <Lock size={14} className="text-gray-400" />
        ) : (
          <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </NavLink>
    )
  }

  return (
    <aside className="w-72 bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col z-40">
      <div className="p-6">
        <div className="flex items-center gap-2 px-2 mb-8">
          <div className="w-8 h-8 bg-novatech-primary rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-novatech-primary/30">N</div>
          <span className="font-black text-xl tracking-tighter text-gray-900">NOVATECH</span>
        </div>

        <nav className="space-y-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold transition-all ${
                isActive
                  ? 'bg-gray-900 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          {/* FASE 1 */}
          <div>
            <button
              onClick={() => toggleSection('fundamentos')}
              className="flex items-center justify-between w-full px-3 mb-2 group"
              aria-expanded={!isCollapsed('fundamentos')}
            >
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Fundamentos & Datos</p>
              <ChevronDown size={12} className={`text-gray-400 transition-transform ${isCollapsed('fundamentos') ? '-rotate-90' : ''}`} />
            </button>
            {!isCollapsed('fundamentos') && (
              <div className="space-y-1">
                {[0, 1, 2].map(id => renderModuleLink(id))}
              </div>
            )}
          </div>

          {/* FASE 2 */}
          <div>
            <button
              onClick={() => toggleSection('viz-dax')}
              className="flex items-center justify-between w-full px-3 mb-2 group"
              aria-expanded={!isCollapsed('viz-dax')}
            >
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Visualización & DAX</p>
              <ChevronDown size={12} className={`text-gray-400 transition-transform ${isCollapsed('viz-dax') ? '-rotate-90' : ''}`} />
            </button>
            {!isCollapsed('viz-dax') && (
              <div className="space-y-1">
                {[3, 4, 5].map(id => renderModuleLink(id))}
              </div>
            )}
          </div>

          {/* FASE 3 */}
          <div>
            <button
              onClick={() => toggleSection('avanzado')}
              className="flex items-center justify-between w-full px-3 mb-2 group"
              aria-expanded={!isCollapsed('avanzado')}
            >
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Avanzado & Entrega</p>
              <ChevronDown size={12} className={`text-gray-400 transition-transform ${isCollapsed('avanzado') ? '-rotate-90' : ''}`} />
            </button>
            {!isCollapsed('avanzado') && (
              <div className="space-y-1">
                {[6, 7, 8].map(id => renderModuleLink(id))}
              </div>
            )}
          </div>

          {/* FASE 4 */}
          <div>
            <button
              onClick={() => toggleSection('cloud')}
              className="flex items-center justify-between w-full px-3 mb-2 group"
              aria-expanded={!isCollapsed('cloud')}
            >
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Cloud & Arquitectura</p>
              <ChevronDown size={12} className={`text-gray-400 transition-transform ${isCollapsed('cloud') ? '-rotate-90' : ''}`} />
            </button>
            {!isCollapsed('cloud') && (
              <div className="space-y-1">
                {[9, 10].map(id => renderModuleLink(id))}
              </div>
            )}
          </div>

          {/* PROYECTOS */}
          <div>
            <button
              onClick={() => toggleSection('proyectos')}
              className="flex items-center justify-between w-full px-3 mb-2 group"
              aria-expanded={!isCollapsed('proyectos')}
            >
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Proyectos & Certificación</p>
              <ChevronDown size={12} className={`text-gray-400 transition-transform ${isCollapsed('proyectos') ? '-rotate-90' : ''}`} />
            </button>
            {!isCollapsed('proyectos') && (
              <div className="space-y-1">
                {[11].map(id => renderModuleLink(id))}
                <NavLink
                  to="/quiz-sena"
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-2 rounded-xl transition-all
                    ${isActive
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'}
                  `}
                >
                  <BookOpen size={16} />
                  <span className="text-sm font-bold">Quiz Final (40 Preg.)</span>
                </NavLink>
              </div>
            )}
          </div>

          {/* LABORATORIOS PRÁCTICOS */}
          <div>
            <button
              onClick={() => toggleSection('laboratorios')}
              className="flex items-center justify-between w-full px-3 mb-2 group"
              aria-expanded={!isCollapsed('laboratorios')}
            >
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Laboratorios Prácticos</p>
              <ChevronDown size={12} className={`text-gray-400 transition-transform ${isCollapsed('laboratorios') ? '-rotate-90' : ''}`} />
            </button>
            {!isCollapsed('laboratorios') && (
              <div className="space-y-1">
                {[12, 13, 14, 15, 16, 17, 18, 19].map(id => renderModuleLink(id))}
              </div>
            )}
          </div>

          {/* RECURSOS */}
          <div className="pt-4 border-t border-gray-100">
            <button
              onClick={() => toggleSection('recursos')}
              className="flex items-center justify-between w-full px-3 mb-2 group"
              aria-expanded={!isCollapsed('recursos')}
            >
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Recursos</p>
              <ChevronDown size={12} className={`text-gray-400 transition-transform ${isCollapsed('recursos') ? '-rotate-90' : ''}`} />
            </button>
            {!isCollapsed('recursos') && (
              <div className="space-y-1">
                <NavLink to="/cheatsheets" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 transition-all">
                  <FileText size={16} />
                  <span className="text-sm font-medium">Guías Rápidas</span>
                </NavLink>
                <NavLink to="/datasets" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all">
                  <Database size={16} />
                  <span className="text-sm font-medium">Banco de Datos</span>
                </NavLink>
                <NavLink to="/asistente-dax" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-all">
                  <Calculator size={16} />
                  <span className="text-sm font-medium">Asistente DAX</span>
                </NavLink>
                <NavLink to="/logros" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-amber-50 hover:text-amber-600 transition-all">
                  <Trophy size={16} />
                  <span className="text-sm font-medium">Logros</span>
                </NavLink>
                <NavLink to="/favoritos" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-rose-50 hover:text-rose-600 transition-all">
                  <Heart size={16} />
                  <span className="text-sm font-medium">Favoritos</span>
                </NavLink>
                <NavLink to="/notas" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-pink-50 hover:text-pink-600 transition-all">
                  <BookOpen size={16} />
                  <span className="text-sm font-medium">Mis Notas</span>
                </NavLink>
                <NavLink to="/analiticas" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-cyan-50 hover:text-cyan-600 transition-all">
                  <BarChart3 size={16} />
                  <span className="text-sm font-medium">Analytics</span>
                </NavLink>
                <NavLink to="/configuracion" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all">
                  <Settings size={16} />
                  <span className="text-sm font-medium">Configuración</span>
                </NavLink>
                <NavLink to="/certificado" className="flex items-center gap-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-yellow-50 hover:text-yellow-600 transition-all">
                  <Award size={16} />
                  <span className="text-sm font-medium">Certificado</span>
                </NavLink>
              </div>
            )}
          </div>
        </nav>
      </div>
      
      {/* Footer Sidebar */}
      <div className="mt-auto p-6 bg-gray-50 border-t border-gray-100">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center">
          <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Tu Nivel</p>
          <p className="text-sm font-bold text-gray-900">
            {progress >= 80 ? 'Analista Senior' : progress >= 50 ? 'Analista Intermedio' : progress >= 20 ? 'Analista Junior' : 'Principiante'}
          </p>
          <div className="mt-2 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-novatech-primary h-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </aside>
  )
}
