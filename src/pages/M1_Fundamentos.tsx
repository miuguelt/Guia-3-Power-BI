import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Lightbulb, Database, Star, GitMerge, 
  BarChart, PieChart, PlayCircle, Info,
  ArrowRight, CheckSquare, Layers
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M1_Fundamentos = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 1 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 1: Fundamentos"
        moduleNumber={1}
        title="Módulo 1"
        accentTitle="Cultura de Datos"
        description="Entiende el flujo del Business Intelligence y cómo estructurar modelos de datos eficientes para el análisis profesional."
        icon={BarChart}
        iconAnimation="none"
      />

      <StudyTimer moduleId={1} moduleName="Módulo 1: Fundamentos" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="El Ecosistema Business Intelligence" 
              icon={<Lightbulb size={22} />}
              subtitle="Conceptos Fundamentales"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  <strong>Business Intelligence (BI)</strong> no es solo hacer gráficos; es el arte de transformar 
                  datos crudos en decisiones estratégicas que mueven el negocio.
                </p>

                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 text-center">Pipeline de Datos NovaTech</p>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
                    <div className="flex-1 space-y-2">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto text-blue-500 border border-blue-50">
                        <Database size={20} />
                      </div>
                      <p className="text-[10px] font-black text-gray-900 uppercase">Extract</p>
                    </div>
                    <div className="hidden md:block text-gray-300"><ArrowRight size={16} /></div>
                    <div className="flex-1 space-y-2">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto text-purple-500 border border-purple-50">
                        <Layers size={20} />
                      </div>
                      <p className="text-[10px] font-black text-gray-900 uppercase">Transform</p>
                    </div>
                    <div className="hidden md:block text-gray-300"><ArrowRight size={16} /></div>
                    <div className="flex-1 space-y-2">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto text-emerald-500 border border-emerald-50">
                        <GitMerge size={20} />
                      </div>
                      <p className="text-[10px] font-black text-gray-900 uppercase">Model</p>
                    </div>
                    <div className="hidden md:block text-gray-300"><ArrowRight size={16} /></div>
                    <div className="flex-1 space-y-2">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto text-novatech-primary border border-orange-50">
                        <PieChart size={20} />
                      </div>
                      <p className="text-[10px] font-black text-gray-900 uppercase">Visualize</p>
                    </div>
                  </div>
                </div>

                <ProTip>
                  Recuerda la regla de oro: <strong>"Garbage In, Garbage Out"</strong>. Si tus datos iniciales están sucios, tu análisis será erróneo sin importar qué tan bien se vea el gráfico.
                </ProTip>
              </div>
            </Card>

            <Card 
              title="Esquema Estrella (Star Schema)" 
              icon={<Star size={22} />}
              subtitle="Arquitectura de Modelado"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Es el patrón estándar de la industria. Una tabla de <strong>Hechos</strong> central rodeada de tablas de <strong>Dimensiones</strong>.
                </p>

                <div className="bg-gray-900 rounded-[2rem] p-8 text-center">
                  <div className="inline-grid grid-cols-3 gap-8 items-center font-mono text-[10px] text-gray-400 tracking-tighter uppercase">
                    <div className="col-start-2 border-2 border-blue-500/30 p-4 rounded-xl text-blue-400">PRODUCTOS (Dim)</div>
                    <div className="border-2 border-purple-500/30 p-4 rounded-xl text-purple-400">VENDEDORES (Dim)</div>
                    <div className="bg-novatech-primary text-white p-6 rounded-2xl font-black text-sm">VENTAS (Hechos)</div>
                    <div className="border-2 border-emerald-500/30 p-4 rounded-xl text-emerald-400">CLIENTES (Dim)</div>
                    <div className="col-start-2 border-2 border-amber-500/30 p-4 rounded-xl text-amber-400">REGIONES (Dim)</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100">
                    <h4 className="font-black text-gray-900 text-sm uppercase tracking-tight mb-2">Tabla de Hechos</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Contiene las transacciones cuantitativas (Ventas, Unidades, Precios). Es lo que se mide.</p>
                  </div>
                  <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100">
                    <h4 className="font-black text-gray-900 text-sm uppercase tracking-tight mb-2">Tabla de Dimensiones</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Contiene los atributos descriptivos (Nombres, Categorías, Fechas). Es el contexto.</p>
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Demostrar Dominio</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Conceptos Críticos" 
              icon={<Info size={20} />}
              subtitle="Glosario del Analista"
            >
              <div className="space-y-4">
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-sm font-black text-gray-900 mb-1">Dimensión</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Filtra y agrupa los datos. Responde al "¿Quién?", "¿Cuándo?" y "¿Dónde?".</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-sm font-black text-gray-900 mb-1">Medida</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">Valores agregados (SUM, AVG) que responden al "¿Cuánto?".</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-sm font-black text-gray-900 mb-1">Granularidad</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">El nivel de detalle de tus datos (Ventas por día vs por mes).</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Dataset NovaTech" 
              icon={<Database size={20} />}
              subtitle="Tus Datos de Práctica"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Hechos</span>
                  <span className="text-xs font-bold text-gray-800">Ventas (60 Reg)</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Dimensión</span>
                  <span className="text-xs font-bold text-gray-800">Productos (10)</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Dimensión</span>
                  <span className="text-xs font-bold text-gray-800">Clientes (55)</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Dimensión</span>
                  <span className="text-xs font-bold text-gray-800">Regiones (4)</span>
                </div>
              </div>
            </Card>

            <Card 
              title="Entregables" 
              icon={<CheckSquare size={20} />}
              subtitle="Requisitos del Módulo"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M1E1', title: 'Modelo Diagramado', description: 'Esquema estrella graficado' },
                  { id: 'M1E2', title: 'Identificación Hechos', description: 'Lista de medidas a calcular' },
                  { id: 'M1E3', title: 'Dimensiones Clave', description: 'Definición de jerarquías' }
                ]}
              />
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Conceptos fundamentales"
            >
              <VideoTutorial 
                title="Entendiendo el Modelo de Datos"
                duration="6:15"
                description="Tablas de hechos vs dimensiones"
              />
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz
            questions={getModuleQuiz(1)}
            moduleId={1}
            onComplete={handleQuizComplete}
          />
        </div>
      )}
    </div>
  )
}

export default M1_Fundamentos
