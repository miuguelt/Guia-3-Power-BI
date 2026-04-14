import { useState, useMemo, useEffect } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { useProgressStore } from '../store/progress'
import { 
  CheckCircle2, Circle, Lock, ChevronRight, 
  Trophy, Rocket, ClipboardCheck, Layout, 
  Database, Calculator, Presentation, FileText,
  CheckSquare, Info, Award, Zap, Download, PlayCircle
} from 'lucide-react'

// Fases del proyecto con sus checks
const PROJECT_PHASES = [
  {
    number: 1,
    title: 'Preparación del Dataset',
    checks: [
      'Importar las 5 tablas de NovaTech en Power BI',
      'Crear relaciones estrella (Ventas ← dimensiones)',
      'Verificar que no haya errores en Power Query'
    ]
  },
  {
    number: 2,
    title: 'Crear Medidas DAX',
    checks: [
      'Crear carpeta "Medidas" en el modelo',
      'Implementar las 8 medidas de Ventas',
      'Implementar las 5 medidas de Rentabilidad',
      'Implementar las 5 medidas de Tiempo'
    ]
  },
  {
    number: 3,
    title: 'Página Resumen Ejecutivo',
    checks: [
      '4 tarjetas KPI principales',
      'Gráfico de líneas: tendencia vs meta',
      'Gráfico de barras: ventas por categoría',
      'Slicers: Período y Región'
    ]
  },
  {
    number: 4,
    title: 'Página Análisis de Ventas',
    checks: [
      'Tabla detallada con formato condicional',
      'Configurar drillthrough hacia producto',
      'Botones de navegación entre páginas'
    ]
  },
  {
    number: 5,
    title: 'Página Rentabilidad',
    checks: [
      'Gráfico Pareto con línea de 80%',
      'Semáforo de margen por categoría',
      'Matriz rentabilidad × región'
    ]
  },
  {
    number: 6,
    title: 'Página Clientes',
    checks: [
      'Segmentación tipo_cliente (dona)',
      'Análisis por región (mapa/barras)',
      'Tabla Top 10 clientes con % del total'
    ]
  },
  {
    number: 7,
    title: 'Página Equipo de Ventas',
    checks: [
      'Ranking vendedores vs meta',
      'Gráfico dispersión eficiencia × volumen',
      'Formato condicional en % cumplimiento'
    ]
  },
  {
    number: 8,
    title: 'Revisión Final y Publicación',
    checks: [
      'Aplicar tema NovaTech (colores corporativos)',
      'Agregar tooltips a todos los visuales clave',
      'Probar navegación completa',
      'Publicar en Power BI Service',
      'Grabar video de presentación (3-5 min)'
    ]
  }
]

interface ProjectPhaseProps {
  phase: typeof PROJECT_PHASES[0]
  isUnlocked: boolean
  isActive: boolean
  checks: Record<string, boolean>
  onCheckChange: (checkId: string, value: boolean) => void
  onActivate: () => void
}

const ProjectPhase: React.FC<ProjectPhaseProps> = ({
  phase,
  isUnlocked,
  isActive,
  checks,
  onCheckChange,
  onActivate
}) => {
  const phaseChecks = phase.checks.map((_, i) => `${phase.number}-${i}`)
  const completedCount = phaseChecks.filter(id => checks[id]).length
  const allDone = completedCount === phase.checks.length

  return (
    <div className={`rounded-3xl transition-all duration-300 border-2 overflow-hidden ${
      isActive
        ? 'border-novatech-primary bg-white shadow-xl shadow-novatech-primary/5 scale-[1.02]'
        : isUnlocked
          ? 'border-gray-100 bg-white hover:border-novatech-primary/30'
          : 'border-gray-50 bg-gray-50/50 opacity-60'
    }`}>
      <div
        onClick={isUnlocked && !isActive ? onActivate : undefined}
        className={`p-6 ${isUnlocked && !isActive ? 'cursor-pointer' : ''}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm transition-colors ${
              isActive ? 'bg-novatech-primary text-white' : 
              allDone ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-400'
            }`}>
              {allDone ? <CheckCircle2 size={20} /> : phase.number}
            </div>
            <div>
              <h3 className="font-black text-gray-900 uppercase tracking-tighter">{phase.title}</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                {completedCount} de {phase.checks.length} tareas completadas
              </p>
            </div>
          </div>
          {isUnlocked && !isActive && <ChevronRight className="text-gray-300" />}
          {!isUnlocked && <Lock className="text-gray-300" size={18} />}
        </div>
      </div>

      {isActive && (
        <div className="px-6 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-300">
          <div className="h-px bg-gray-100 mb-4" />
          {phase.checks.map((check, idx) => {
            const checkId = `${phase.number}-${idx}`
            return (
              <label key={checkId} className="flex items-start gap-3 p-3 rounded-2xl hover:bg-gray-50 cursor-pointer group transition-colors">
                <div className="relative flex items-center mt-0.5">
                  <input
                    type="checkbox"
                    checked={checks[checkId] || false}
                    onChange={(e) => onCheckChange(checkId, e.target.checked)}
                    className="w-5 h-5 rounded-lg border-2 border-gray-200 text-novatech-primary focus:ring-novatech-primary transition-all cursor-pointer"
                  />
                </div>
                <span className={`text-sm font-medium transition-colors ${checks[checkId] ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                  {check}
                </span>
              </label>
            )
          })}
        </div>
      )}
    </div>
  )
}

const ProyectoFinal = () => {
  const [currentPhase, setCurrentPhase] = useState(0)
  const [checks, setChecks] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('novatech-project-checks')
    return saved ? JSON.parse(saved) : {}
  })
  const updateModuleProgress = useProgressStore((s) => s.updateModuleProgress)

  // Guardar checks en localstorage
  useEffect(() => {
    localStorage.setItem('novatech-project-checks', JSON.stringify(checks))
  }, [checks])

  // Calcular estado de cada fase
  const phaseStates = PROJECT_PHASES.map((phase, idx) => {
    const phaseChecks = phase.checks.map((_, i) => `${phase.number}-${i}`)
    const completedCount = phaseChecks.filter(id => checks[id]).length
    const isCompleted = completedCount === phase.checks.length
    return { isCompleted, completedCount }
  })

  const unlockedPhases = useMemo(() => {
    return PROJECT_PHASES.map((_, idx) => {
      return idx === 0 || phaseStates[idx - 1]?.isCompleted
    })
  }, [phaseStates])

  const totalChecks = PROJECT_PHASES.reduce((sum, p) => sum + p.checks.length, 0)
  const completedTotal = Object.values(checks).filter(Boolean).length
  const progress = Math.round((completedTotal / totalChecks) * 100)

  const allPhasesDone = phaseStates.every(p => p.isCompleted)
  
  useEffect(() => {
    if (allPhasesDone && completedTotal > 0) {
      updateModuleProgress(9, { completed: true })
    }
  }, [allPhasesDone, completedTotal, updateModuleProgress])

  const handleCheckChange = (checkId: string, value: boolean) => {
    setChecks(prev => ({ ...prev, [checkId]: value }))
  }

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-novatech-primary/20 text-novatech-primary text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-novatech-primary/30">
            Cierre de Carrera
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Proyecto <span className="text-novatech-primary">Final Integrador</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-0">
            Es momento de demostrar tu maestría. Construye un ecosistema de inteligencia de negocios 
            completo, desde la extracción hasta el storytelling ejecutivo.
          </p>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block text-novatech-primary">
          <Rocket size={180} />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Main Content Column */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Progress Tracker */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Tu Progreso</h2>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{completedTotal} de {totalChecks} objetivos logrados</p>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-black text-novatech-primary">{progress}%</span>
                </div>
              </div>
              <div className="w-full bg-gray-50 h-4 rounded-full overflow-hidden border border-gray-100">
                <div 
                  className="h-full bg-novatech-primary transition-all duration-1000 shadow-lg shadow-novatech-primary/20"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            {allPhasesDone && (
              <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 animate-bounce">
                <Trophy className="text-green-600" size={24} />
                <p className="text-sm font-black text-green-700 uppercase tracking-tighter">¡Proyecto completado con éxito! Estás listo para el certificado.</p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between px-4">
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Asistente de Implementación</h2>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">* Completa una fase para desbloquear la siguiente</span>
            </div>
            {PROJECT_PHASES.map((phase, idx) => (
              <ProjectPhase
                key={phase.number}
                phase={phase}
                isUnlocked={unlockedPhases[idx]}
                isActive={currentPhase === idx}
                checks={checks}
                onCheckChange={handleCheckChange}
                onActivate={() => setCurrentPhase(idx)}
              />
            ))}
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          <Card 
            title="Requisitos del Proyecto" 
            icon={<ClipboardCheck size={20} />}
            subtitle="Mínimos Técnicos"
          >
            <div className="space-y-4">
              <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                <h4 className="text-[10px] font-black text-blue-700 uppercase mb-2">Estructura Informe</h4>
                <ul className="text-[10px] text-gray-600 font-bold space-y-1">
                  <li>• 5 Páginas temáticas</li>
                  <li>• 1 Drill-through detallado</li>
                  <li>• Menú de navegación pro</li>
                </ul>
              </div>
              <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
                <h4 className="text-[10px] font-black text-purple-700 uppercase mb-2">Motor DAX</h4>
                <ul className="text-[10px] text-gray-600 font-bold space-y-1">
                  <li>• 25+ Medidas personalizadas</li>
                  <li>• Inteligencia de tiempo (YTD/YoY)</li>
                  <li>• Tabla Calendario M-Script</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card 
            title="Entregables Finales" 
            icon={<Award size={20} />}
            subtitle="Tu Portfolio"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <FileText size={16} className="text-novatech-primary" />
                <span className="text-xs font-bold text-gray-700">Archivo .PBIX</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <Presentation size={16} className="text-novatech-primary" />
                <span className="text-xs font-bold text-gray-700">Video Demo (5 min)</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <CheckSquare size={16} className="text-novatech-primary" />
                <span className="text-xs font-bold text-gray-700">Doc. de Hallazgos</span>
              </div>
            </div>
          </Card>

          <Card 
            title="Dataset Master" 
            icon={<Download size={20} />}
            subtitle="Datos para el proyecto"
          >
            <div className="space-y-3">
              <DownloadDataset 
                filename="novatech_ventas.csv"
                displayName="Ventas NovaTech"
                description="Dataset principal de transacciones"
                recordCount={50}
              />
              <DownloadDataset 
                filename="novatech_productos.csv"
                displayName="Catálogo Productos"
                description="Dimensiones de productos"
                recordCount={15}
              />
              <DownloadDataset 
                filename="novatech_clientes.csv"
                displayName="Base Clientes"
                description="Segmentación de clientes"
                recordCount={15}
              />
              <DownloadDataset 
                filename="novatech_vendedores.csv"
                displayName="Equipo Ventas"
                description="Vendedores y metas"
                recordCount={5}
              />
              <DownloadDataset 
                filename="novatech_metas.csv"
                displayName="Metas Mensuales"
                description="Presupuesto 2024"
                recordCount={12}
              />
            </div>
          </Card>

          <Card 
            title="Video Guía" 
            icon={<PlayCircle size={20} />}
            subtitle="Walkthrough completo"
          >
            <VideoTutorial 
              title="Proyecto Power BI End-to-End Completo"
              duration="2:30:00"
              youtubeId="sjrlIAQnD8M"
              description="Caso completo desde importación de datos hasta publicación en Power BI Service."
            />
          </Card>

          <Card 
            title="Rúbrica de Éxito" 
            icon={<Info size={20} />}
            subtitle="Criterios de Evaluación"
          >
            <div className="bg-novatech-primary/5 p-4 rounded-2xl border border-novatech-primary/10">
              <p className="text-[10px] font-bold text-novatech-primary uppercase mb-3">Nivel: Senior Analyst</p>
              <ul className="text-[10px] text-gray-500 font-medium space-y-2">
                <li>• <strong className="text-gray-700">Diseño:</strong> Uso del tema NovaTech y alineación perfecta.</li>
                <li>• <strong className="text-gray-700">UX:</strong> Navegación intuitiva y tooltips informativos.</li>
                <li>• <strong className="text-gray-700">DAX:</strong> Fórmulas optimizadas y sin errores.</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProyectoFinal
