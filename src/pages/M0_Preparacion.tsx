import { Card } from '../components/ui/Card'
import { StepGuide } from '../components/ui/StepGuide'
import { ProTip } from '../components/ui/ProTip'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { ModuleHero } from '../components/module/ModuleHero'
import { MicrosoftLearnCard } from '../components/ui/MicrosoftLearnCard'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Download, Settings, Monitor, CheckSquare, 
  HelpCircle, PlayCircle, Languages,
  ChevronRight
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M0_Preparacion = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 0 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 1: Configuración"
        moduleNumber={0}
        title="Módulo 0"
        accentTitle="Entorno de Trabajo"
        description="Instala y configura Power BI Desktop para comenzar tu carrera como analista. Este es el primer paso crítico para el éxito del curso."
        icon={Settings}
        iconAnimation="spin"
      />

      <StudyTimer moduleId={0} moduleName="Módulo 0: Preparación" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="Instalación de Power BI Desktop" 
              icon={<Download size={22} />}
              subtitle="Paso a paso guiado"
            >
              <StepGuide
                steps={[
                  {
                    number: "01",
                    title: 'Descargar Power BI Desktop',
                    description: (
                      <div className="space-y-4">
                        <p>Visita el sitio oficial de Microsoft para obtener la versión más reciente:</p>
                        <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-100 rounded-2xl font-mono text-xs text-novatech-primary">
                          <code className="flex-1">https://powerbi.microsoft.com/es-es/downloads/</code>
                        </div>
                        <p>Haz clic en <strong>"Descargar gratis"</strong> o usa la Microsoft Store para actualizaciones automáticas.</p>
                      </div>
                    )
                  },
                  {
                    number: "02",
                    title: 'Ejecutar el instalador',
                    description: 'Abre el archivo .exe. Selecciona tu idioma preferido y sigue el asistente. Recomendamos mantener la ruta de instalación por defecto.'  
                  },
                  {
                    number: "03",
                    title: 'Verificar Versión',
                    description: 'Al abrir Power BI por primera vez, ve a Ayuda → Acerca de. Asegúrate de tener una versión de 64 bits para mejor rendimiento.'
                  }
                ]}
              />
            </Card>

            <Card 
              title="Conociendo la Interfaz Profesional" 
              icon={<Monitor size={22} />}
              subtitle="Tu nuevo espacio de trabajo"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <div className="font-black text-blue-600 text-xl mb-1">01</div>
                  <p className="text-sm font-bold text-gray-900 mb-1">Vista de Informe</p>
                  <p className="text-[10px] text-gray-500 font-medium">Lienzo principal para crear visualizaciones y dashboards.</p>
                </div>
                <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
                  <div className="font-black text-purple-600 text-xl mb-1">02</div>
                  <p className="text-sm font-bold text-gray-900 mb-1">Vista de Datos</p>
                  <p className="text-[10px] text-gray-500 font-medium">Explora tus tablas, columnas y medidas DAX.</p>
                </div>
                <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                  <div className="font-black text-emerald-600 text-xl mb-1">03</div>
                  <p className="text-sm font-bold text-gray-900 mb-1">Vista de Modelo</p>
                  <p className="text-[10px] text-gray-500 font-medium">Donde la magia sucede: crea relaciones entre tablas.</p>
                </div>
              </div>
              <ProTip>
                Utiliza el atajo <strong>Ctrl + F1</strong> para ocultar/mostrar la cinta de opciones y ganar más espacio de diseño.
              </ProTip>
            </Card>

            {/* Microsoft Learn Integration */}
            <MicrosoftLearnCard
              title="🎓 Introducción oficial a Power BI"
              description="Antes de continuar, completa el módulo oficial de Microsoft Learn. Aprenderás cómo funcionan conjuntamente las aplicaciones y servicios de Power BI, y crearás tus primeros objetos visuales."
              url="https://learn.microsoft.com/es-es/training/modules/get-started-with-power-bi/"
              duration="45 min"
              level="Principiante"
            />

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Validar Conocimientos</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Configuración Inicial" 
              icon={<Languages size={20} />}
              subtitle="Ajustes recomendados"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1"><CheckSquare size={16} className="text-novatech-primary" /></div>
                  <p className="text-sm text-gray-600"><strong className="text-gray-900">Idioma:</strong> Archivo → Opciones → Configuración Global → Idioma.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1"><CheckSquare size={16} className="text-novatech-primary" /></div>
                  <p className="text-sm text-gray-600"><strong className="text-gray-900">Regional:</strong> Asegura que el formato de fecha sea DD/MM/AAAA.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1"><CheckSquare size={16} className="text-novatech-primary" /></div>
                  <p className="text-sm text-gray-600"><strong className="text-gray-900">Auto-recuperación:</strong> Configura a 5 minutos para no perder trabajo.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Entregables" 
              icon={<CheckSquare size={20} />}
              subtitle="Checklist del módulo"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M0E1', title: 'Desktop Instalado', description: 'Confirmar versión de 64 bits' },
                  { id: 'M0E2', title: 'Archivo Base', description: 'Guardar como .pbix inicial' },
                  { id: 'M0E3', title: 'Cuenta Lista', description: 'Acceso a Power BI Service' }
                ]}
              />
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Primeros pasos"
            >
              <VideoTutorial 
                title="Cómo usar Power BI (Tutorial desde cero)"
                duration="1:02:45"
                youtubeId="pwJuFbyhZFE"
                description="Curso completo de Power BI desde cero por DATDATA. Importación, modelo de datos, visualizaciones y publicación."
              />
            </Card>

            <Card 
              title="Solución de Problemas" 
              icon={<HelpCircle size={20} />}
              subtitle="Dudas frecuentes"
            >
              <div className="space-y-3">
                <details className="group border-b border-gray-50 pb-3">
                  <summary className="text-xs font-bold text-gray-800 cursor-pointer list-none flex justify-between items-center">
                    ¿Error al instalar?
                    <ChevronRight size={14} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">Verifica que tienes privilegios de administrador y al menos 2GB de espacio en disco.</p>
                </details>
                <details className="group">
                  <summary className="text-xs font-bold text-gray-800 cursor-pointer list-none flex justify-between items-center">
                    ¿Requisitos de RAM?
                    <ChevronRight size={14} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">Mínimo 4GB, recomendado 8GB+ para datasets de NovaTech.</p>
                </details>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz
            questions={getModuleQuiz(0)}
            moduleId={0}
            onComplete={handleQuizComplete}
          />
        </div>
      )}
    </div>
  )
}

export default M0_Preparacion
