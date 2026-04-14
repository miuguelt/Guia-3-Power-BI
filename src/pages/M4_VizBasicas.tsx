import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { StepGuide } from '../components/ui/StepGuide'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { ChartCanvas } from '../components/simulators/ChartCanvas'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  BarChart3, LineChart, PieChart, Table as TableIcon, 
  Target, Palette, PlayCircle, Layers, 
  CheckSquare, Info, Presentation,
  Download
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M4 = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 4 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 2: Visualización"
        moduleNumber={4}
        title="Módulo 4"
        accentTitle="Storytelling Visual"
        description="Transforma números en historias impactantes. Aprende a elegir el gráfico correcto para cada pregunta de negocio y domina el formato profesional."
        icon={BarChart3}
        iconAnimation="none"
      />

      <StudyTimer moduleId={4} moduleName="Módulo 4: Visualizaciones" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="Guía de Selección de Gráficos" 
              icon={<Presentation size={22} />}
              subtitle="El Arte de Elegir"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 group hover:bg-blue-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <BarChart3 className="text-blue-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Barras & Columnas</h4>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed italic mb-2">"¿Quién vendió más?"</p>
                  <p className="text-xs text-gray-600 leading-relaxed">Ideal para comparar categorías discretas. Ejemplo: Ventas por Región o Vendedor.</p>
                </div>
                <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100 group hover:bg-purple-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <LineChart className="text-purple-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Líneas & Áreas</h4>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed italic mb-2">"¿Subimos o bajamos?"</p>
                  <p className="text-xs text-gray-600 leading-relaxed">Perfecto para tendencias temporales. Ejemplo: Evolución mensual de Ingresos.</p>
                </div>
                <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 group hover:bg-emerald-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <PieChart className="text-emerald-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Dona & Treemap</h4>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed italic mb-2">"¿De qué se compone el total?"</p>
                  <p className="text-xs text-gray-600 leading-relaxed">Muestra la composición de un todo. Úsalo con máximo 3-4 categorías.</p>
                </div>
                <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100 group hover:bg-amber-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <TableIcon className="text-amber-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Matriz Jerárquica</h4>
                  </div>
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed italic mb-2">"Quiero ver todo el detalle"</p>
                  <p className="text-xs text-gray-600 leading-relaxed">Para análisis profundos con múltiples dimensiones y formatos condicionales.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Dashboard NovaTech: Objetivos" 
              icon={<Layers size={22} />}
              subtitle="Los 6 Visuales Maestros"
            >
              <StepGuide
                steps={[
                  {
                    number: "01",
                    title: 'KPI Cards Críticos',
                    description: 'Crea 4 tarjetas: Total Ventas Netas, Transacciones, Ticket Promedio y Margen Bruto %. Son el resumen ejecutivo de tu tablero.'
                  },
                  {
                    number: "02",
                    title: 'Análisis de Tendencia',
                    description: 'Gráfico de líneas combinando Ventas Netas y Meta de Ventas mensual para visualizar brechas de cumplimiento.'
                  },
                  {
                    number: "03",
                    title: 'Top Ranking Vendedores',
                    description: 'Gráfico de barras horizontales ordenado por Ventas. Usa colores para destacar al mejor vendedor.'
                  }
                ]}
              />
            </Card>

            <Card 
              title="Simulador de Visualización" 
              icon={<PlayCircle size={22} />}
              subtitle="Prueba antes de Construir"
            >
              <p className="text-sm text-gray-500 mb-6 font-medium leading-relaxed">
                Usa este espacio para entender cómo se comportan los diferentes gráficos con el dataset de NovaTech. 
                Cambia el tipo de visual y observa qué historia cuenta mejor los datos.
              </p>
              <div className="bg-gray-50 rounded-[2rem] p-4 border border-gray-100">
                <ChartCanvas />
              </div>
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Validar Diseño Visual</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Formato Condicional" 
              icon={<Palette size={20} />}
              subtitle="Pinta tus Datos"
            >
              <div className="space-y-4">
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase mb-2">Escala de Colores</h4>
                  <p className="text-xs text-gray-600">Rojo (bajo) a Verde (alto). Ideal para Margen %.</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase mb-2">Barras de Datos</h4>
                  <p className="text-xs text-gray-600">Representación visual del valor dentro de la celda de una tabla.</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase mb-2">Iconos de Estado</h4>
                  <p className="text-xs text-gray-600">Checkmarks o alertas según cumplimiento de metas.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Pro Tip: UX/UI" 
              icon={<Info size={20} />}
              subtitle="Diseño Profesional"
            >
              <div className="bg-novatech-primary/5 p-4 rounded-2xl border border-novatech-primary/10">
                <p className="text-xs font-bold text-novatech-primary mb-2 leading-relaxed">
                  "Menos es siempre más. Evita el 'Chartjunk' (elementos decorativos que no aportan información)."
                </p>
                <ul className="text-[10px] text-gray-500 font-medium space-y-1">
                  <li>• Elimina líneas de cuadrícula innecesarias.</li>
                  <li>• Usa títulos descriptivos y cortos.</li>
                  <li>• Mantén una paleta de máximo 3 colores.</li>
                </ul>
              </div>
            </Card>

            <Card 
              title="Entregables" 
              icon={<CheckSquare size={20} />}
              subtitle="Checklist Visual"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M4E1', title: '6 Visuales Base', description: 'Cards, Líneas, Barras y Matriz' },
                  { id: 'M4E2', title: 'Formato Aplicado', description: 'Moneda, decimales y etiquetas' },
                  { id: 'M4E3', title: 'Justificación', description: 'PDF con elección de gráficos' }
                ]}
              />
            </Card>

            <Card 
              title="Dataset de Práctica" 
              icon={<Download size={20} />}
              subtitle="Datos para visualizar"
            >
              <div className="space-y-3">
                <DownloadDataset 
                  filename="novatech_ventas.csv"
                  displayName="Ventas NovaTech"
                  description="Dataset completo para crear visuales"
                  recordCount={50}
                />
                <DownloadDataset 
                  filename="novatech_metas.csv"
                  displayName="Metas vs Real"
                  description="Comparativo mensual para gráficos"
                  recordCount={12}
                />
              </div>
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Diseño de dashboards"
            >
              <VideoTutorial 
                title="Gráfico Circular, Columnas, Barras y Tablas en Power BI"
                duration="15:30"
                youtubeId="evtfeCJ-Fh4"
                description="Tipos de visualizaciones básicas: gráficos circulares, columnas, barras y tablas. Cuándo usar cada uno."
              />
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz questions={getModuleQuiz(4)} moduleId={4} onComplete={handleQuizComplete} />
        </div>
      )}
    </div>
  )
}

export default M4
