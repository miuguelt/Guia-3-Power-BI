import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  BarChart, TrendingUp, Target, Layers, 
  GitMerge, Zap, PlayCircle, CheckSquare, 
  Info, Sparkles, PieChart, Activity,
  ArrowRight, Search, Download
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M7 = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 7 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 3: Inteligencia de Negocio"
        moduleNumber={7}
        title="Módulo 7"
        accentTitle="Análisis Avanzado"
        description="Descubre patrones ocultos en tus datos. Implementa análisis de Pareto, segmentación ABC y métricas dinámicas para identificar oportunidades reales."
        icon={Activity}
        iconAnimation="none"
      />

      <StudyTimer moduleId={7} moduleName="Módulo 7: Análisis Avanzado" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="El Principio de Pareto (80/20)" 
              icon={<Zap size={22} />}
              subtitle="Optimización Estratégica"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  En el mundo del BI, el 80% de tus ingresos suele provenir del 20% de tus productos o clientes. 
                  Identificar este grupo "Vital" es la clave para la eficiencia operativa.
                </p>

                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 text-center">Fórmulas Maestras de Pareto</h4>
                  <div className="space-y-4">
                    <CodeBlock
                      code={`Ranking = RANKX(ALL(Productos), [Ventas Netas], , DESC)`}
                      title="1. Ranking de importancia"
                      language="dax"
                    />
                    <CodeBlock
                      code={`Ventas Acum. = CALCULATE([Ventas Netas], 
  FILTER(ALL(Productos), [Ranking] <= [RankingActual]))`}
                      title="2. Acumulación Dinámica"
                      language="dax"
                    />
                    <CodeBlock
                      code={`% Pareto = DIVIDE([Ventas Acum.], CALCULATE([Ventas Netas], ALL(Productos)))`}
                      title="3. Porcentaje de Contribución"
                      language="dax"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card 
              title="Segmentación ABC" 
              icon={<Layers size={22} />}
              subtitle="Clasificación de Inventario/Ventas"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 bg-red-50/50 rounded-2xl border border-red-100 border-t-4 border-t-red-500">
                  <h4 className="text-sm font-black text-gray-900 uppercase mb-2 text-red-600">Categoría A</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mb-2">0% - 80%</p>
                  <p className="text-xs text-gray-600 leading-relaxed italic">"Productos estrella: Alta rotación e ingresos."</p>
                </div>
                <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100 border-t-4 border-t-amber-500">
                  <h4 className="text-sm font-black text-gray-900 uppercase mb-2 text-amber-600">Categoría B</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mb-2">80% - 95%</p>
                  <p className="text-xs text-gray-600 leading-relaxed italic">"Contribución media: Importantes para volumen."</p>
                </div>
                <div className="p-5 bg-gray-50/50 rounded-2xl border border-gray-200 border-t-4 border-t-gray-400">
                  <h4 className="text-sm font-black text-gray-900 uppercase mb-2 text-gray-400">Categoría C</h4>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mb-2">95% - 100%</p>
                  <p className="text-xs text-gray-600 leading-relaxed italic">"Marginales: Evaluar stock o continuidad."</p>
                </div>
              </div>
              <div className="mt-6">
                <CodeBlock
                  code={`ABC = SWITCH(TRUE(), [% Pareto] <= 0.8, "A", [% Pareto] <= 0.95, "B", "C")`}
                  title="Lógica de Clasificación Automática"
                  language="dax"
                />
              </div>
            </Card>

            <Card 
              title="Análisis de Top N Dinámico" 
              icon={<TrendingUp size={22} />}
              subtitle="Control de Usuario"
            >
              <div className="space-y-4">
                <p className="text-sm text-gray-500 font-medium">
                  Permite que tus usuarios elijan ver el "Top 5", "Top 10" o "Top 20" productos 
                  usando parámetros de campo y segmentadores.
                </p>
                <div className="bg-gray-900 p-6 rounded-[2rem] text-center">
                  <div className="inline-flex items-center gap-4">
                    <div className="w-12 h-12 bg-novatech-primary text-white rounded-xl flex items-center justify-center font-black">5</div>
                    <ArrowRight className="text-gray-500" />
                    <div className="w-12 h-12 bg-novatech-primary text-white rounded-xl flex items-center justify-center font-black">10</div>
                    <ArrowRight className="text-gray-500" />
                    <div className="w-12 h-12 bg-novatech-primary text-white rounded-xl flex items-center justify-center font-black">20</div>
                  </div>
                  <p className="text-[10px] text-gray-400 font-black uppercase mt-4">Nivel de Detalle Seleccionable</p>
                </div>
              </div>
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Demostrar Maestría Analytics</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Técnicas de Análisis" 
              icon={<PieChart size={20} />}
              subtitle="Métodos Pro"
            >
              <div className="space-y-4">
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-xs font-black text-gray-900 mb-1 uppercase tracking-tighter">Comparación LY</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">Ventas del año actual vs mismo periodo del año anterior (Last Year).</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-xs font-black text-gray-900 mb-1 uppercase tracking-tighter">Análisis Coherencia</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">Verificar si el aumento de volumen justifica el margen actual.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Visualizando Pareto" 
              icon={<BarChart size={20} />}
              subtitle="Gráficos Combinados"
            >
              <div className="bg-novatech-primary/5 p-4 rounded-2xl border border-novatech-primary/10">
                <p className="text-xs font-bold text-novatech-primary mb-2 leading-relaxed">
                  "Usa un gráfico combinado de columnas y líneas: Columnas para ventas netas y Línea para el % Acumulado."
                </p>
                <ul className="text-[10px] text-gray-500 font-medium space-y-1 mt-3">
                  <li>• Eje X: Producto (Ordenado desc.)</li>
                  <li>• Eje Y: Ventas Netas</li>
                  <li>• Eje Y Secundario: % Pareto</li>
                </ul>
              </div>
            </Card>

            <Card 
              title="Entregables" 
              icon={<CheckSquare size={20} />}
              subtitle="Analytics Evidence"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M7E1', title: 'Gráfico de Pareto', description: 'Columnas + Línea 80%' },
                  { id: 'M7E2', title: 'Ranking Dinámico', description: 'Top N por segmentador' },
                  { id: 'M7E3', title: 'Matriz ABC', description: 'Segmentación de productos A, B, C' }
                ]}
              />
            </Card>

            <Card 
              title="Dataset Analítico" 
              icon={<Download size={20} />}
              subtitle="Para análisis avanzado"
            >
              <div className="space-y-3">
                <DownloadDataset 
                  filename="novatech_ventas.csv"
                  displayName="Ventas Detalladas"
                  description="Para gráfico Pareto y ABC"
                  recordCount={50}
                />
                <DownloadDataset 
                  filename="novatech_productos.csv"
                  displayName="Catálogo Productos"
                  description="Para clasificación ABC"
                  recordCount={15}
                />
              </div>
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Análisis Pareto paso a paso"
            >
              <VideoTutorial 
                title="Learn 80% of DAX in an Hour"
                duration="52:30"
                youtubeId="lD7TvkoQ6rY"
                description="Parámetros What-If, análisis de escenarios y segmentación dinámica con DAX avanzado."
              />
            </Card>

            <Card 
              title="Troubleshooting" 
              icon={<Search size={20} />}
              subtitle="Errores Pareto"
            >
              <div className="space-y-3">
                <details className="group border-b border-gray-50 pb-3">
                  <summary className="text-[10px] font-black text-gray-800 cursor-pointer list-none flex justify-between items-center uppercase tracking-tighter">
                    ¿% Pareto sale 100%?
                    <ArrowRight size={12} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">Asegura que estás usando ALL(Productos) en el denominador para ignorar el filtro de fila.</p>
                </details>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz questions={getModuleQuiz(7)} moduleId={7} onComplete={handleQuizComplete} />
        </div>
      )}
    </div>
  )
}

export default M7
