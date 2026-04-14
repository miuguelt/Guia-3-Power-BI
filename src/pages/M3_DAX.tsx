import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { StepGuide } from '../components/ui/StepGuide'
import { DAXEditor } from '../components/simulators/DAXEditor'
import { DataTableViewer } from '../components/simulators/DataTableViewer'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Calculator, Zap, Layers, BarChart, 
  Target, TrendingUp, Clock, AlertCircle,
  PlayCircle, Search, ChevronDown, ChevronUp,
  BookOpen, FileText, CheckSquare,
  ArrowRight, Download
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M3_DAX = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 3 })
  const [expandedGroup, setExpandedGroup] = useState<string | null>('Ventas')

  const MeasureGroup = ({ title, icon: Icon, measures }: any) => {
    const isExpanded = expandedGroup === title
    return (
      <div className="mb-4 bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all shadow-sm">
        <button
          onClick={() => setExpandedGroup(isExpanded ? null : title)}
          className={`w-full px-6 py-4 text-left font-black flex items-center justify-between transition-colors ${
            isExpanded ? 'bg-novatech-primary text-white' : 'hover:bg-gray-50 text-gray-900'
          }`}
        >
          <span className="flex items-center gap-3 uppercase tracking-tighter text-sm">
            <Icon size={18} />
            {title}
          </span>
          <div className="flex items-center gap-3">
            <span className={`text-[10px] font-bold uppercase ${isExpanded ? 'text-white/70' : 'text-gray-400'}`}>
              {measures.length} Medidas
            </span>
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </button>
        {isExpanded && (
          <div className="p-6 space-y-6 animate-in slide-in-from-top-2 duration-300">
            {measures.map((m: any, idx: number) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2 px-2">
                  <div className="w-5 h-5 bg-novatech-primary/10 text-novatech-primary rounded flex items-center justify-center text-[10px] font-black">
                    {idx + 1}
                  </div>
                  <h4 className="text-xs font-black text-gray-900 uppercase tracking-tighter">{m.name}</h4>
                </div>
                <CodeBlock
                  code={m.formula}
                  language="dax"
                  copyable={true}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  const ventasMeasures = [
    { name: 'Total Ventas Brutas', formula: `Total Ventas Brutas = SUMX(Ventas, Ventas[Cantidad] * Ventas[Precio_Unitario])` },
    { name: 'Total Descuentos', formula: `Total Descuentos = SUMX(Ventas, Ventas[Cantidad] * Ventas[Precio_Unitario] * Ventas[Descuento_Porcentaje] / 100)` },
    { name: 'Total Ventas Netas', formula: `Total Ventas Netas = [Total Ventas Brutas] - [Total Descuentos]` },
    { name: 'Ticket Promedio', formula: `Ticket Promedio = DIVIDE([Total Ventas Netas], COUNTROWS(Ventas), 0)` }
  ]

  const rentabilidadMeasures = [
    { name: 'Costo Producción', formula: `Costo Produccion = SUMX(Ventas, RELATED(Productos[Costo_Produccion]) * Ventas[Cantidad])` },
    { name: 'Utilidad Bruta', formula: `Utilidad Bruta = [Total Ventas Netas] - [Costo Produccion]` },
    { name: 'Margen Bruto %', formula: `Margen Bruto % = DIVIDE([Utilidad Bruta], [Total Ventas Netas], 0)` }
  ]

  const tiempoMeasures = [
    { name: 'Ventas YTD', formula: `Ventas YTD = TOTALYTD([Total Ventas Netas], Calendario[Fecha])` },
    { name: 'Ventas Año Anterior', formula: `Ventas LY = CALCULATE([Total Ventas Netas], SAMEPERIODLASTYEAR(Calendario[Fecha]))` },
    { name: 'Crecimiento YoY %', formula: `YoY % = DIVIDE([Total Ventas Netas] - [Ventas LY], [Ventas LY], 0)` }
  ]

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 2: Cálculos Avanzados"
        moduleNumber={3}
        title="Módulo 3"
        accentTitle="DAX Profesional"
        description="Domina el lenguaje de expresiones de Power BI. Crea indicadores dinámicos, análisis de tiempo y métricas de rentabilidad de alto impacto."
        icon={Calculator}
        iconAnimation="none"
      />

      <StudyTimer moduleId={3} moduleName="Módulo 3: DAX" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="Measure Factory: La Librería NovaTech" 
              icon={<Zap size={22} />}
              subtitle="Copia y Aprende las Fórmulas"
            >
              <div className="space-y-2">
                <MeasureGroup title="Ventas" icon={TrendingUp} measures={ventasMeasures} />
                <MeasureGroup title="Rentabilidad" icon={BarChart} measures={rentabilidadMeasures} />
                <MeasureGroup title="Inteligencia de Tiempo" icon={Clock} measures={tiempoMeasures} />
              </div>
            </Card>

            <Card 
              title="Laboratorio Interactivo DAX" 
              icon={<PlayCircle size={22} />}
              subtitle="Simulador de Expresiones"
            >
              <p className="text-sm text-gray-500 mb-6 font-medium">
                Prueba tus fórmulas aquí antes de llevarlas a Power BI Desktop. Evalúa el contexto 
                de filtro y los resultados en tiempo real.
              </p>
              <DAXEditor defaultFormula="Total Ventas Netas" />
            </Card>

            <Card 
              title="Estructura de Datos NovaTech" 
              icon={<Search size={22} />}
              subtitle="Explorador de Tablas"
            >
              <DataTableViewer />
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Validar Lógica DAX</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Conceptos de Poder" 
              icon={<Layers size={20} />}
              subtitle="Arquitectura DAX"
            >
              <div className="space-y-4">
                <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <h4 className="text-xs font-black text-blue-700 uppercase mb-1">Medida vs Columna</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">Las medidas se calculan al vuelo (CPU), las columnas en la carga (RAM). ¡Prefiere siempre Medidas!</p>
                </div>
                <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
                  <h4 className="text-xs font-black text-purple-700 uppercase mb-1">Contexto de Filtro</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">Lo que ves en el gráfico afecta el resultado. CALCULATE es el rey para modificar esto.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Recursos Premium" 
              icon={<BookOpen size={20} />}
              subtitle="Sigue Aprendiendo"
            >
              <div className="grid grid-cols-1 gap-3">
                <Link to="/asistente-dax" className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-novatech-primary/10 transition-colors group">
                  <Calculator size={16} className="text-purple-600" />
                  <span className="text-xs font-bold text-gray-700">Diccionario DAX</span>
                </Link>
                <Link to="/cheatsheets" className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-novatech-primary/10 transition-colors group">
                  <FileText size={16} className="text-emerald-600" />
                  <span className="text-xs font-bold text-gray-700">Cheat Sheets</span>
                </Link>
              </div>
            </Card>

            <Card 
              title="Entregables" 
              icon={<CheckSquare size={20} />}
              subtitle="Fase DAX"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M3E1', title: '35 Medidas Creadas', description: 'Copia y validación en Desktop' },
                  { id: 'M3E2', title: 'Matriz de KPIs', description: 'Vista por categoría y tiempo' },
                  { id: 'M3E3', title: 'Cálculos de Tiempo', description: 'YTD y YoY funcionando' }
                ]}
              />
            </Card>

            <Card 
              title="Datasets para Práctica" 
              icon={<Download size={20} />}
              subtitle="Datos reales de NovaTech"
            >
              <div className="space-y-3">
                <DownloadDataset 
                  filename="novatech_ventas.csv"
                  displayName="Ventas 2024"
                  description="50+ transacciones con todos los campos"
                  recordCount={50}
                />
                <DownloadDataset 
                  filename="novatech_vendedores.csv"
                  displayName="Equipo de Ventas"
                  description="5 vendedores con metas"
                  recordCount={5}
                />
                <DownloadDataset 
                  filename="novatech_metas.csv"
                  displayName="Metas Mensuales"
                  description="12 meses de presupuesto"
                  recordCount={12}
                />
              </div>
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Contexto de filtro explicado"
            >
              <VideoTutorial 
                title="Curso Completo de Power BI"
                duration="2:30:00"
                youtubeId="sjrlIAQnD8M"
                description="DAX desde cero: medidas calculadas, columnas, funciones básicas y agregaciones."
              />
            </Card>

            <Card 
              title="Troubleshooting" 
              icon={<AlertCircle size={20} />}
              subtitle="Errores DAX"
            >
              <div className="space-y-3">
                <details className="group border-b border-gray-50 pb-3">
                  <summary className="text-[10px] font-black text-gray-800 cursor-pointer list-none flex justify-between items-center uppercase tracking-tighter">
                    ¿Error de Sintaxis?
                    <ArrowRight size={12} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">Verifica los nombres de tablas en corchetes []. Recuerda: Ventas != Venta.</p>
                </details>
                <details className="group">
                  <summary className="text-[10px] font-black text-gray-800 cursor-pointer list-none flex justify-between items-center uppercase tracking-tighter">
                    ¿Resultado en Blanco?
                    <ArrowRight size={12} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">Asegura que tu tabla Calendario esté marcada como "Tabla de Fechas".</p>
                </details>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz questions={getModuleQuiz(3)} moduleId={3} onComplete={handleQuizComplete} />
        </div>
      )}
    </div>
  )
}

export default M3_DAX
