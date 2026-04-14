import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { StepGuide } from '../components/ui/StepGuide'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Cloud, ShieldCheck, Zap, Share2, 
  Smartphone, Globe, PlayCircle, CheckSquare, 
  Info, FileText, Database, Lock,
  ArrowRight, Search
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M8 = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 8 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 4: Despliegue & Gobierno"
        moduleNumber={8}
        title="Módulo 8"
        accentTitle="Publicación & Cloud"
        description="Lleva tus reportes a la nube. Aprende a gestionar la seguridad a nivel de fila (RLS), programar actualizaciones y colaborar profesionalmente en Power BI Service."
        icon={Cloud}
        iconAnimation="none"
      />

      <StudyTimer moduleId={8} moduleName="Módulo 8: Publicación" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="Power BI Service (SaaS)" 
              icon={<Globe size={22} />}
              subtitle="El Ecosistema Cloud"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Mientras que Desktop es tu taller de carpintería, <strong>Service</strong> es tu sala de 
                  exhibición. Es donde el usuario final consume, interactúa y toma decisiones.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 group hover:bg-blue-50 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <Share2 className="text-blue-600" size={20} />
                      <h4 className="text-xs font-black text-gray-900 uppercase">Colaboración</h4>
                    </div>
                    <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Comparte reportes de forma segura con áreas específicas de la empresa usando Áreas de Trabajo (Workspaces).</p>
                  </div>
                  <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 group hover:bg-emerald-50 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <Zap className="text-emerald-600" size={20} />
                      <h4 className="text-xs font-black text-gray-900 uppercase">Auto-Refresh</h4>
                    </div>
                    <p className="text-[11px] text-gray-500 font-medium leading-relaxed">Configura puertas de enlace (Gateways) para que tus datos se actualicen solos cada mañana.</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card 
              title="Seguridad de Fila (RLS)" 
              icon={<ShieldCheck size={22} />}
              subtitle="Row-Level Security"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Asegura que cada usuario vea solo lo que le corresponde. Un mismo reporte para 
                  toda la empresa con vistas dinámicas según el rol.
                </p>
                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 font-mono text-xs">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Ejemplo Filtro DAX de Rol:</p>
                  <CodeBlock
                    code={`[Email_Vendedor] = USERPRINCIPALNAME()`}
                    language="dax"
                  />
                </div>
                <ProTip>
                  El RLS se define en Desktop pero los usuarios se asignan en Service. Siempre prueba tus roles usando "Ver como" antes de publicar.
                </ProTip>
              </div>
            </Card>

            <Card 
              title="Optimización Pro" 
              icon={<Zap size={22} />}
              subtitle="Rendimiento & Velocidad"
            >
              <StepGuide
                steps={[
                  {
                    number: "01",
                    title: 'Auditoría de Columnas',
                    description: 'Elimina cualquier campo que no se use en visuales o medidas. Power BI es un motor columnar; menos columnas = más velocidad.'
                  },
                  {
                    number: "02",
                    title: 'Validación de Tipos',
                    description: 'Asegura que los números sean formatos numéricos y no texto. La compresión de datos funciona mejor con tipos correctos.'
                  },
                  {
                    number: "03",
                    title: 'Uso de Variables',
                    description: 'En DAX, usa VAR para cálculos repetitivos dentro de una medida. Mejora el rendimiento del motor de fórmulas.'
                  }
                ]}
              />
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Finalizar Formación</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Documentación BI" 
              icon={<FileText size={20} />}
              subtitle="Gobierno de Datos"
            >
              <div className="space-y-4">
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-xs font-black text-gray-900 mb-1 uppercase tracking-tighter">Diccionario de Datos</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">Describe origen, tipo y significado de cada tabla y columna.</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-xs font-black text-gray-900 mb-1 uppercase tracking-tighter">Catálogo de Medidas</h4>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">Librería con todas las fórmulas DAX creadas y su propósito.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Acceso Móvil" 
              icon={<Smartphone size={20} />}
              subtitle="BI On-the-go"
            >
              <div className="bg-novatech-primary/5 p-4 rounded-2xl border border-novatech-primary/10">
                <p className="text-xs font-bold text-novatech-primary mb-2 leading-relaxed">
                  "Recuerda configurar el 'Mobile Layout' en Desktop para que tus ejecutivos vean los KPIs en sus celulares con diseño vertical."
                </p>
              </div>
            </Card>

            <Card 
              title="Entregables Finales" 
              icon={<CheckSquare size={20} />}
              subtitle="Cierre de Módulo"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M8E1', title: 'Diccionario de Datos', description: 'Documentación de estructura' },
                  { id: 'M8E2', title: 'Catálogo de Medidas', description: 'Glosario DAX profesional' },
                  { id: 'M8E3', title: 'PBIX Optimizado', description: 'Archivo final ligero y validado' }
                ]}
              />
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Publicación en la nube"
            >
              <VideoTutorial 
                title="PUBLICAR UN INFORME EN POWER BI SERVICE"
                duration="14:20"
                youtubeId="LrQTAxJlJkc"
                description="Publicación en Power BI Service: workspaces, compartir informes, configurar permisos y apps."
              />
            </Card>

            <Card 
              title="Troubleshooting" 
              icon={<Search size={20} />}
              subtitle="Errores de Service"
            >
              <div className="space-y-3">
                <details className="group border-b border-gray-50 pb-3">
                  <summary className="text-[10px] font-black text-gray-800 cursor-pointer list-none flex justify-between items-center uppercase tracking-tighter">
                    ¿Falla el refresco?
                    <ArrowRight size={12} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">Verifica las credenciales en la nube y el estado del Gateway si usas archivos locales.</p>
                </details>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz questions={getModuleQuiz(8)} moduleId={8} onComplete={handleQuizComplete} />
        </div>
      )}
    </div>
  )
}

export default M8
