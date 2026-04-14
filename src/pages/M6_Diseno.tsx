import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { StepGuide } from '../components/ui/StepGuide'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Palette, Layout, Eye, MessageSquare, 
  Smartphone, Monitor, PlayCircle, CheckSquare, 
  Info, Sparkles, BookOpen, AlertCircle,
  Shapes, MousePointer2
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M6 = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 6 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 3: Estética & Impacto"
        moduleNumber={6}
        title="Módulo 6"
        accentTitle="Diseño UI/UX"
        description="Domina la jerarquía visual y la psicología del color. Transforma datos fríos en tableros elegantes, intuitivos y altamente profesionales."
        icon={Palette}
        iconAnimation="none"
      />

      <StudyTimer moduleId={6} moduleName="Módulo 6: Diseño" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="Principios de Diseño NovaTech" 
              icon={<Sparkles size={22} />}
              subtitle="Estándares de Excelencia"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-3 mb-3">
                    <Eye className="text-blue-600" size={18} />
                    <h4 className="text-xs font-black text-gray-900 uppercase">Regla de los 5 Segundos</h4>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">El usuario debe captar el insight principal en 5 segundos. Ubica los KPIs más críticos en la esquina superior izquierda.</p>
                </div>
                <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageSquare className="text-purple-600" size={18} />
                    <h4 className="text-xs font-black text-gray-900 uppercase">Data Storytelling</h4>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">Presenta los datos como una narrativa: Contexto → Desarrollo → Punto Crítico → Recomendación.</p>
                </div>
                <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                  <div className="flex items-center gap-3 mb-3">
                    <Shapes className="text-emerald-600" size={18} />
                    <h4 className="text-xs font-black text-gray-900 uppercase">Jerarquía Visual</h4>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">Usa el tamaño y el peso de la fuente para guiar el ojo. Títulos grandes para KPIs, texto pequeño para leyendas.</p>
                </div>
                <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100">
                  <div className="flex items-center gap-3 mb-3">
                    <MousePointer2 className="text-amber-600" size={18} />
                    <h4 className="text-xs font-black text-gray-900 uppercase">Simplicidad (KISS)</h4>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">"Keep It Simple, Stupid". Elimina líneas de cuadrícula, fondos pesados y bordes excesivos.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Anatomía de un Dashboard Pro" 
              icon={<Layout size={22} />}
              subtitle="Layouts Efectivos"
            >
              <StepGuide
                steps={[
                  {
                    number: "01",
                    title: 'Header & Filtros',
                    description: 'Crea una franja superior limpia con el título del reporte, logo y segmentadores horizontales (Año, Mes, Región).'
                  },
                  {
                    number: "02",
                    title: 'Sección de KPIs (Cards)',
                    description: 'Ubica 4 a 5 tarjetas de alto impacto justo debajo del header. Deben ser lo primero que el ojo escanea.'
                  },
                  {
                    number: "03",
                    title: 'Cuerpo de Análisis',
                    description: 'Divide el espacio restante en cuadrículas (Grid). Gráficos de tendencia a la izquierda, desgloses por categoría a la derecha.'
                  }
                ]}
              />
            </Card>

            <Card 
              title="Psicología del Color" 
              icon={<Palette size={22} />}
              subtitle="Paleta Corporativa NovaTech"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap gap-4 justify-between">
                  <div className="flex-1 min-w-[100px] text-center">
                    <div className="h-16 rounded-2xl mb-2 shadow-sm border border-gray-100" style={{ backgroundColor: '#2E86AB' }}></div>
                    <p className="text-[10px] font-black text-gray-900 uppercase">Primario</p>
                    <p className="text-[9px] text-gray-400 font-mono italic">#2E86AB</p>
                  </div>
                  <div className="flex-1 min-w-[100px] text-center">
                    <div className="h-16 rounded-2xl mb-2 shadow-sm border border-gray-100" style={{ backgroundColor: '#A23B72' }}></div>
                    <p className="text-[10px] font-black text-gray-900 uppercase">Secundario</p>
                    <p className="text-[9px] text-gray-400 font-mono italic">#A23B72</p>
                  </div>
                  <div className="flex-1 min-w-[100px] text-center">
                    <div className="h-16 rounded-2xl mb-2 shadow-sm border border-gray-100" style={{ backgroundColor: '#F18F01' }}></div>
                    <p className="text-[10px] font-black text-gray-900 uppercase">Acento</p>
                    <p className="text-[9px] text-gray-400 font-mono italic">#F18F01</p>
                  </div>
                  <div className="flex-1 min-w-[100px] text-center">
                    <div className="h-16 rounded-2xl mb-2 shadow-sm border border-gray-100" style={{ backgroundColor: '#C73E1D' }}></div>
                    <p className="text-[10px] font-black text-gray-900 uppercase">Alerta</p>
                    <p className="text-[9px] text-gray-400 font-mono italic">#C73E1D</p>
                  </div>
                </div>
                <ProTip>
                  Usa el color con moderación. El "espacio en blanco" es tu mejor aliado para separar conceptos y evitar la fatiga cognitiva del usuario.
                </ProTip>
              </div>
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Validar Diseño Pro</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Formatos de Dispositivo" 
              icon={<Monitor size={20} />}
              subtitle="Multi-Pantalla"
            >
              <div className="space-y-4">
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Monitor size={14} className="text-blue-500" />
                    <h4 className="text-xs font-black text-gray-900 uppercase">Desktop (16:9)</h4>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium">Formato estándar para tableros de control ejecutivos en oficina.</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Smartphone size={14} className="text-purple-500" />
                    <h4 className="text-xs font-black text-gray-900 uppercase">Mobile Layout</h4>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium">Diseño vertical optimizado para visualización rápida en celulares.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Checklist SENA" 
              icon={<BookOpen size={20} />}
              subtitle="Calidad Estética"
            >
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[10px] font-bold text-gray-600">
                    <div className="mt-1 text-novatech-primary"><CheckSquare size={14} /></div>
                    Sin gráficos 3D innecesarios.
                  </li>
                  <li className="flex items-start gap-2 text-[10px] font-bold text-gray-600">
                    <div className="mt-1 text-novatech-primary"><CheckSquare size={14} /></div>
                    Títulos alineados y fuentes legibles.
                  </li>
                  <li className="flex items-start gap-2 text-[10px] font-bold text-gray-600">
                    <div className="mt-1 text-novatech-primary"><CheckSquare size={14} /></div>
                    Uso consistente de decimales.
                  </li>
                  <li className="flex items-start gap-2 text-[10px] font-bold text-gray-600">
                    <div className="mt-1 text-novatech-primary"><CheckSquare size={14} /></div>
                    Logo e identidad corporativa presentes.
                  </li>
                </ul>
              </div>
            </Card>

            <Card 
              title="Evidencia de Diseño" 
              icon={<AlertCircle size={20} />}
              subtitle="Requisitos M6"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M6E1', title: 'Tema Personalizado', description: 'JSON con colores NovaTech' },
                  { id: 'M6E2', title: 'Rediseño Antes/Después', description: 'Captura de mejora visual' },
                  { id: 'M6E3', title: 'Layout de Celular', description: 'Vista móvil del reporte' }
                ]}
              />
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Principios de diseño BI"
            >
              <VideoTutorial 
                title="DAX CALCULATE Function Made Easy to Understand"
                duration="12:20"
                youtubeId="40xO1MD_CCs"
                description="Diseño profesional de dashboards: temas, colores corporativos, tipografía y layouts efectivos."
              />
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz questions={getModuleQuiz(6)} moduleId={6} onComplete={handleQuizComplete} />
        </div>
      )}
    </div>
  )
}

export default M6
