import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { useProgressStore } from '../store/progress'
import { DailyMissions } from '../components/DailyMissions'
import { QuickPractice } from '../components/QuickPractice'
import { 
  ArrowRight, BarChart3, BookOpen, Calculator, 
  Database, FileText, Trophy, Zap, Clock, 
  ChevronRight, Target, Users, Package, Megaphone
} from 'lucide-react'

export default function Home() {
  const modules = useProgressStore((s) => s.modules)
  const getProgress = useProgressStore((s) => s.getOverallProgress)

  const completedModules = modules.filter((m) => m.completed).length
  const progress = getProgress()

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Hero Section - Dashboard Style */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <div className="bg-novatech-primary/20 text-novatech-primary text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-novatech-primary/30">
              Bienvenido de nuevo
            </div>
            <h1 className="text-4xl font-black tracking-tighter mb-4">
              Domina Power BI <span className="text-novatech-primary">desde cero</span>
            </h1>
            <p className="text-gray-400 max-w-md leading-relaxed mb-8">
              Continúa tu formación profesional con el dataset realista de NovaTech Solutions y las guías certificadas del SENA.
            </p>
            <Link
              to="/modulo/0"
              className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-novatech-primary hover:text-white transition-all shadow-lg"
            >
              Continuar Aprendizaje <ArrowRight size={18} />
            </Link>
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-novatech-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <BarChart3 size={120} />
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-80">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="p-2 bg-novatech-primary/10 text-novatech-primary rounded-xl w-fit">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900">{progress}%</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Progreso</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="p-2 bg-green-50 text-novatech-success rounded-xl w-fit">
              <Trophy size={20} />
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900">{completedModules}</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Módulos</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between sm:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl w-fit">
                <Target size={20} />
              </div>
              <span className="text-[10px] font-black text-blue-600 uppercase">Siguiente Paso</span>
            </div>
            <p className="text-sm font-bold text-gray-800">Módulo {modules.find(m => !m.completed)?.id}: {modules.find(m => !m.completed)?.name.split(':')[1]}</p>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Course Overview - Left (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6 px-2">
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Ruta de Formación</h2>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Fase Actual: {progress < 30 ? 'Fundamentos' : progress < 70 ? 'Análisis' : 'Experto'}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  M0-M2: Datos & ETL
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Transformación de datos con Power Query y conceptos esenciales de BI.</p>
                <div className="flex items-center text-xs font-black text-blue-500 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
                  Explorar Fase <ChevronRight size={14} />
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                  M3-M5: DAX & Visualización
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Cálculos complejos y diseño de tableros interactivos profesionales.</p>
                <div className="flex items-center text-xs font-black text-purple-500 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
                  Explorar Fase <ChevronRight size={14} />
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  M6-M8: Diseño & Entrega
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4"> storytelling con datos y publicación en Power BI Service.</p>
                <div className="flex items-center text-xs font-black text-emerald-500 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
                  Explorar Fase <ChevronRight size={14} />
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-sky-500" />
                  M9-M10: Cloud & Fabric
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Power BI Service avanzado, Dataflows y arquitectura Microsoft Fabric con AI.</p>
                <div className="flex items-center text-xs font-black text-sky-500 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
                  Explorar Fase <ChevronRight size={14} />
                </div>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-rose-500" />
                  Laboratorios Prácticos
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">ETL, DAX, Storytelling + Labs especializados: RRHH, Supply Chain y Marketing ROI.</p>
                <div className="flex items-center text-xs font-black text-rose-500 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
                  Explorar Fase <ChevronRight size={14} />
                </div>
              </div>
            </div>
          </section>

          {/* Specialized Labs Section */}
          <section>
            <div className="flex items-center justify-between mb-6 px-2">
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Laboratorios Especializados</h2>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Nuevos</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/laboratorio/rrhh" className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-2xl border border-blue-200 hover:shadow-md transition-all group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500 text-white flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">RRHH Analytics</h4>
                    <p className="text-xs text-blue-600 font-medium">Lab 4</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">Análisis de nómina, rotación de personal, pirámide organizacional y KPIs de RH.</p>
                <div className="flex items-center text-xs font-black text-blue-500 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Iniciar Lab <ChevronRight size={14} />
                </div>
              </Link>

              <Link to="/laboratorio/logistica" className="bg-gradient-to-br from-green-50 to-green-100 p-5 rounded-2xl border border-green-200 hover:shadow-md transition-all group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500 text-white flex items-center justify-center">
                    <Package size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Supply Chain</h4>
                    <p className="text-xs text-green-600 font-medium">Lab 5</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">Análisis ABC de inventario, rotación de stock, productos lentos y KPIs logísticos.</p>
                <div className="flex items-center text-xs font-black text-green-500 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Iniciar Lab <ChevronRight size={14} />
                </div>
              </Link>

              <Link to="/laboratorio/marketing" className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-2xl border border-purple-200 hover:shadow-md transition-all group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500 text-white flex items-center justify-center">
                    <Megaphone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Marketing ROI</h4>
                    <p className="text-xs text-purple-600 font-medium">Lab 6</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">Cálculo de ROI, análisis de funnel, comparación de canales y métricas de campañas.</p>
                <div className="flex items-center text-xs font-black text-purple-500 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Iniciar Lab <ChevronRight size={14} />
                </div>
              </Link>
            </div>
          </section>

          {/* Special Resources */}
          <section>
            <h2 className="text-xl font-black text-gray-900 tracking-tight mb-6 px-2">Caja de Herramientas</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <Link to="/asistente-dax" className="bg-purple-50 p-4 rounded-2xl border border-purple-100 hover:bg-purple-100 transition-colors text-center group">
                <Calculator className="mx-auto mb-2 text-purple-600 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-purple-900 uppercase">Asistente DAX</span>
              </Link>
              <Link to="/cheatsheets" className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 hover:bg-emerald-100 transition-colors text-center group">
                <FileText className="mx-auto mb-2 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-emerald-900 uppercase">Guías Rápidas</span>
              </Link>
              <Link to="/datasets" className="bg-blue-50 p-4 rounded-2xl border border-blue-100 hover:bg-blue-100 transition-colors text-center group">
                <Database className="mx-auto mb-2 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-blue-900 uppercase">Datasets</span>
              </Link>
              <Link to="/quiz-sena" className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 hover:bg-indigo-100 transition-colors text-center group">
                <BookOpen className="mx-auto mb-2 text-indigo-600 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-indigo-900 uppercase">Quiz Final</span>
              </Link>
              <Link to="/logros" className="bg-amber-50 p-4 rounded-2xl border border-amber-100 hover:bg-amber-100 transition-colors text-center group">
                <Trophy className="mx-auto mb-2 text-amber-600 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-amber-900 uppercase">Logros</span>
              </Link>
              <Link to="/laboratorio/dax" className="bg-rose-50 p-4 rounded-2xl border border-rose-100 hover:bg-rose-100 transition-colors text-center group">
                <Zap className="mx-auto mb-2 text-rose-600 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-rose-900 uppercase">DAX Challenge</span>
              </Link>
            </div>
          </section>
        </div>

        {/* Sidebar Style Right Column */}
        <div className="space-y-6">
          <DailyMissions />
          <QuickPractice />
          
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
              <Database size={18} className="text-novatech-primary" />
              Dataset NovaTech
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase">Datasets</span>
                <span className="text-sm font-black text-gray-900">9</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase">Transacciones</span>
                <span className="text-sm font-black text-gray-900">200K+</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase">Industrias</span>
                <span className="text-sm font-black text-gray-900">7</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase">Cheat Sheets</span>
                <span className="text-sm font-black text-gray-900">9</span>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-gray-50">
              <p className="text-[10px] text-gray-400 font-medium italic">
                * Datos optimizados para prácticas de DAX e Inteligencia de Tiempo.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-novatech-primary to-novatech-secondary rounded-3xl p-6 text-white shadow-lg shadow-novatech-primary/20">
            <h3 className="font-black mb-2 flex items-center gap-2">
              <Clock size={18} />
              Dedicación
            </h3>
            <p className="text-sm opacity-80 mb-4 leading-relaxed">
              Completa este curso en aproximadamente 40 horas de estudio intensivo.
            </p>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                <span>Tu Ritmo</span>
                <span>Normal</span>
              </div>
              <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                <div className="bg-white h-full w-1/3"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
