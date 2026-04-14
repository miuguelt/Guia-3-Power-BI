import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { StepGuide } from '../components/ui/StepGuide'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Zap, MousePointer2, Filter, Layers, 
  ExternalLink, Bookmark, MousePointerClick,
  PlayCircle, CheckSquare, Info, SlidersHorizontal,
  Navigation, AlertCircle, Download
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M5 = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 5 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 2: Experiencia de Usuario"
        moduleNumber={5}
        title="Módulo 5"
        accentTitle="Interactividad"
        description="Convierte informes estáticos en herramientas de descubrimiento. Domina filtros cruzados, navegación inteligente y drill-throughs de alto nivel."
        icon={MousePointer2}
        iconAnimation="none"
      />

      <StudyTimer moduleId={5} moduleName="Módulo 5: Interactividad" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="El Ecosistema Interactivo" 
              icon={<Zap size={22} />}
              subtitle="Dashboards Explorables"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 group hover:bg-blue-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <SlidersHorizontal className="text-blue-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Slicers Dinámicos</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">Filtros visuales (Listas, Desplegables, Ranhos) que controlan todo el lienzo en tiempo real.</p>
                </div>
                <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100 group hover:bg-purple-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <ExternalLink className="text-purple-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Drill-Through</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">Navegación contextual: haz clic en un producto y viaja a su página de detalle específica.</p>
                </div>
                <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 group hover:bg-emerald-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <Bookmark className="text-emerald-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Bookmarks</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">Captura estados del reporte para crear botones de "Reset" o vistas preconfiguradas (Q1, Q2, etc.).</p>
                </div>
                <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100 group hover:bg-amber-50 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <Navigation className="text-amber-600" size={20} />
                    <h4 className="text-sm font-black text-gray-900 uppercase">Navegación</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">Botones de acción que facilitan el flujo del usuario a través de múltiples páginas del informe.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Configuración de Slicers Maestros" 
              icon={<Filter size={22} />}
              subtitle="Paso a Paso NovaTech"
            >
              <StepGuide
                steps={[
                  {
                    number: "01",
                    title: 'Segmentadores de Cabecera',
                    description: 'Ubica Slicers de Categoría, Región y Año en la parte superior o lateral izquierda para dar una estructura familiar al usuario.'
                  },
                  {
                    number: "02",
                    title: 'Sincronización de Filtros',
                    description: 'Asegura que al filtrar el Año en la página 1, se mantenga en la página 2. Usa el panel "Sincronizar Segmentadores".'
                  },
                  {
                    number: "03",
                    title: 'Formato Visual Limpio',
                    description: 'Elimina títulos redundantes, usa fondos blancos y bordes redondeados para que el segmentador parezca un control de app.'
                  }
                ]}
              />
            </Card>

            <Card 
              title="Interacciones Cruzadas (Cross-Filtering)" 
              icon={<MousePointerClick size={22} />}
              subtitle="Control de Comportamiento"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  No todos los visuales deben filtrar a otros. En la pestaña <strong>Formato → Editar Interacciones</strong>, puedes definir tres estados para cada par de gráficos:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-center group hover:border-blue-200 transition-colors">
                    <Filter className="mx-auto mb-2 text-blue-500" size={18} />
                    <h5 className="text-[10px] font-black text-gray-900 uppercase mb-1">Filtrar</h5>
                    <p className="text-[9px] text-gray-400 font-bold uppercase leading-tight">Reduce los datos mostrados</p>
                  </div>
                  <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-center group hover:border-purple-200 transition-colors">
                    <Layers className="mx-auto mb-2 text-purple-500" size={18} />
                    <h5 className="text-[10px] font-black text-gray-900 uppercase mb-1">Resaltar</h5>
                    <p className="text-[9px] text-gray-400 font-bold uppercase leading-tight">Destaca sobre el total</p>
                  </div>
                  <div className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-center group hover:border-red-200 transition-colors">
                    <AlertCircle className="mx-auto mb-2 text-red-400" size={18} />
                    <h5 className="text-[10px] font-black text-gray-900 uppercase mb-1">Ninguno</h5>
                    <p className="text-[9px] text-gray-400 font-bold uppercase leading-tight">Ignora la interacción</p>
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Validar Interactividad</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Tooltips Pro" 
              icon={<Info size={20} />}
              subtitle="Información al Vuelo"
            >
              <div className="bg-novatech-primary/5 p-4 rounded-2xl border border-novatech-primary/10">
                <p className="text-xs font-bold text-novatech-primary mb-2 leading-relaxed">
                  "Usa Tooltips de página para mostrar mini-gráficos de tendencia cuando el usuario pase el ratón por una tarjeta o punto de datos."
                </p>
                <div className="mt-4 pt-4 border-t border-novatech-primary/10">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-2 italic">Configuración:</p>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">Formato de Página → Información de página → Permitir uso como información sobre herramientas.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Drill-Through Detalle" 
              icon={<Navigation size={20} />}
              subtitle="Workflow de Detalle"
            >
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <h4 className="text-[10px] font-black text-gray-800 uppercase mb-1">Origen</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed italic">Gráfico de Barras (Productos)</p>
                </div>
                <div className="flex justify-center text-gray-300 py-1"><ExternalLink size={14} /></div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <h4 className="text-[10px] font-black text-gray-800 uppercase mb-1">Destino</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed italic">Página "Detail" con KPIs filtrados automáticamente.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Entregables" 
              icon={<CheckSquare size={20} />}
              subtitle="Interactive Checklist"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M5E1', title: 'Slicers Sincronizados', description: 'Filtros cruzados entre páginas' },
                  { id: 'M5E2', title: 'Drill-Through Funcional', description: 'Navegación al detalle de producto' },
                  { id: 'M5E3', title: 'Botón de Limpieza', description: 'Bookmark para resetear filtros' }
                ]}
              />
            </Card>

            <Card 
              title="Dataset Interactivo" 
              icon={<Download size={20} />}
              subtitle="Para practicar filtros"
            >
              <div className="space-y-3">
                <DownloadDataset 
                  filename="novatech_ventas.csv"
                  displayName="Dataset Completo"
                  description="Datos para practicar drill-through"
                  recordCount={50}
                />
                <DownloadDataset 
                  filename="novatech_productos.csv"
                  displayName="Catálogo de Productos"
                  description="Para filtros y segmentadores"
                  recordCount={15}
                />
              </div>
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Interactividad avanzada"
            >
              <VideoTutorial 
                title="Power BI Bookmarks Tutorial | Drillthrough, Selections"
                duration="18:45"
                youtubeId="X-k9RuEdfBs"
                description="Navegación avanzada: bookmarks, drill-through, botones de acción y selecciones."
              />
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz questions={getModuleQuiz(5)} moduleId={5} onComplete={handleQuizComplete} />
        </div>
      )}
    </div>
  )
}

export default M5
