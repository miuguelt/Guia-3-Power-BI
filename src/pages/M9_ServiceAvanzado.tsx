import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { StepGuide } from '../components/ui/StepGuide'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Cloud, Users, Bell, RefreshCw, Settings,
  Shield, Database, Share2, Zap, Lock,
  AlertTriangle, CheckCircle, Globe
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M9_ServiceAvanzado = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 9 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 4: Despliegue & Gobierno"
        moduleNumber={9}
        title="Módulo 9"
        accentTitle="Service Avanzado"
        description="Domina funciones empresariales de Power BI: Workspaces colaborativos, Dataflows, Datamarts, alertas de datos, y gobierno avanzado en la nube."
        icon={Cloud}
        iconAnimation="pulse"
      />

      <StudyTimer moduleId={9} moduleName="Módulo 9: Service Avanzado" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="Workspaces Colaborativos" 
              icon={<Users size={22} />}
              subtitle="Áreas de Trabajo Empresariales"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Los Workspaces son espacios de trabajo compartidos donde equipos enteros colaboran 
                  en datasets, reportes y dashboards. A diferencia de "Mi workspace" personal, los 
                  workspaces de grupo permiten asignar roles granulares.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100">
                    <div className="flex items-center gap-3 mb-2">
                      <Shield className="text-purple-600" size={20} />
                      <h4 className="text-xs font-black text-gray-900 uppercase">Admin</h4>
                    </div>
                    <p className="text-[11px] text-gray-500 font-medium">Control total: gestiona permisos, publica, modifica datasets, configura refresh.</p>
                  </div>
                  <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100">
                    <div className="flex items-center gap-3 mb-2">
                      <Share2 className="text-blue-600" size={20} />
                      <h4 className="text-xs font-black text-gray-900 uppercase">Member</h4>
                    </div>
                    <p className="text-[11px] text-gray-500 font-medium">Puede publicar, editar contenido existente, y compartir con otros.</p>
                  </div>
                  <div className="p-5 bg-green-50/50 rounded-2xl border border-green-100">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="text-green-600" size={20} />
                      <h4 className="text-xs font-black text-gray-900 uppercase">Viewer</h4>
                    </div>
                    <p className="text-[11px] text-gray-500 font-medium">Solo consumo. No puede editar ni republicar. Ideal para usuarios finales.</p>
                  </div>
                </div>

                <ProTip>
                  <strong>Best Practice:</strong> Crea workspaces separados por departamento (Finanzas, Marketing, Operaciones) y uno corporativo para reportes transversales.
                </ProTip>
              </div>
            </Card>

            <Card 
              title="Dataflows: ETL en la Nube" 
              icon={<Database size={22} />}
              subtitle="Reutilización de Transformaciones"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Los <strong>Dataflows</strong> son transformaciones ETL que viven en Power BI Service, 
                  independientes de cualquier reporte. Permiten que múltiples datasets reutilicen 
                  la misma lógica de limpieza, eliminando duplicación de esfuerzos.
                </p>

                <div className="bg-gray-900 rounded-2xl p-6 text-white">
                  <p className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-4">Arquitectura Dataflow</p>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div className="text-center">
                      <div className="bg-blue-500/20 p-3 rounded-xl mb-2">ERP</div>
                      <span className="text-white/60">SQL</span>
                    </div>
                    <div className="text-yellow-400">→</div>
                    <div className="text-center">
                      <div className="bg-purple-500/30 p-3 rounded-xl mb-2 border-2 border-purple-400">Dataflow</div>
                      <span className="text-purple-300">Limpieza Central</span>
                    </div>
                    <div className="text-yellow-400">→</div>
                    <div className="text-center">
                      <div className="bg-green-500/20 p-3 rounded-xl mb-2">Dataset A</div>
                      <span className="text-white/60">Ventas</span>
                    </div>
                    <div className="text-yellow-400">→</div>
                    <div className="text-center">
                      <div className="bg-green-500/20 p-3 rounded-xl mb-2">Dataset B</div>
                      <span className="text-white/60">Finanzas</span>
                    </div>
                  </div>
                </div>

                <StepGuide
                  steps={[
                    {
                      number: "01",
                      title: 'Crear Dataflow',
                      description: 'En Workspace → Nuevo → Dataflow. Usa Power Query Online para definir transformaciones.'
                    },
                    {
                      number: "02",
                      title: 'Entidades y CDM',
                      description: 'Cada tabla limpia es una "Entidad". Se almacena en Common Data Model format.'
                    },
                    {
                      number: "03",
                      title: 'Consumir desde Datasets',
                      description: 'En Desktop: Get Data → Power BI Dataflows. Selecciona las entidades necesarias.'
                    },
                    {
                      number: "04",
                      title: 'Refresh Incremental',
                      description: 'Configura refresh solo para datos nuevos, mejorando performance.'
                    }
                  ]}
                />
              </div>
            </Card>

            <Card 
              title="Datamarts: Base de Datos Auto-gestionada" 
              icon={<Database size={22} />}
              subtitle="SQL Endpoint + Visualización"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Los <strong>Datamarts</strong> combinan las capacidades de un data warehouse auto-gestionado 
                  con la simplicidad de Power BI. Incluyen un endpoint SQL que permite conectar 
                  herramientas externas (Excel, SSMS, Python) a tus datos transformados.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100">
                    <h4 className="text-xs font-black text-gray-900 uppercase mb-2 flex items-center gap-2">
                      <Zap size={14} className="text-amber-600" /> Cuándo usar
                    </h4>
                    <ul className="text-[11px] text-gray-600 space-y-1">
                      <li>• Departamentos que necesitan "su propio DW"</li>
                      <li>• Conectar Excel a datos transformados</li>
                      <li>• Self-service sin dependencia de IT</li>
                      <li>• Prototipado rápido de data warehouses</li>
                    </ul>
                  </div>
                  <div className="p-5 bg-red-50/50 rounded-2xl border border-red-100">
                    <h4 className="text-xs font-black text-gray-900 uppercase mb-2 flex items-center gap-2">
                      <AlertTriangle size={14} className="text-red-600" /> Limitaciones
                    </h4>
                    <ul className="text-[11px] text-gray-600 space-y-1">
                      <li>• Límite de almacenamiento (100GB premium)</li>
                      <li>• No reemplaza a Azure Synapse</li>
                      <li>• Performance limitada vs DW enterprise</li>
                      <li>• Costo adicional por capacidad</li>
                    </ul>
                  </div>
                </div>

                <CodeBlock
                  code={`-- Conectar desde Excel/SQL Server Management Studio
-- Server: <workspace>.datamart.pbidedicated.windows.net
-- Database: <datamart-name>
-- Autenticación: Azure Active Directory

SELECT 
    Categoria,
    SUM(Ventas) as Total_Ventas,
    COUNT(DISTINCT ClienteID) as Clientes_Unicos
FROM dbo.Ventas_Procesadas
WHERE Fecha >= '2024-01-01'
GROUP BY Categoria`}
                  language="sql"
                />
              </div>
            </Card>

            <Card 
              title="Alertas de Datos" 
              icon={<Bell size={22} />}
              subtitle="Notificaciones Proactivas"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Las <strong>Data Alerts</strong> notifican a usuarios cuando una métrica cruza 
                  un umbral definido. Por ejemplo: "Envíame un email cuando las ventas del día 
                  sean menores a $50,000" o "Alerta si el inventario de un producto cae bajo 100 unidades".
                </p>

                <StepGuide
                  steps={[
                    {
                      number: "01",
                      title: 'Seleccionar KPI',
                      description: 'Haz clic en una tarjeta (Card visual) con una métrica importante.'
                    },
                    {
                      number: "02",
                      title: 'Definir Umbral',
                      description: 'Establece condición: Mayor que, Menor que, o Igual a. Incluye valor target.'
                    },
                    {
                      number: "03",
                      title: 'Frecuencia',
                      description: 'Configura cada cuánto se evalúa: inmediato, cada hora, diario.'
                    },
                    {
                      number: "04",
                      title: 'Notificación',
                      description: 'Elige: email, notificación en app, o integración con Power Automate.'
                    }
                  ]}
                />

                <ProTip>
                  Combina Data Alerts con Power Automate para crear flujos de trabajo completos: cuando ventas caen → alerta al gerente → crea tarea en Planner → envía resumen por Teams.
                </ProTip>
              </div>
            </Card>

            <Card 
              title="Gobierno y Lineage" 
              icon={<Globe size={22} />}
              subtitle="Linaje de Datos y Impact Analysis"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  El <strong>Lineage view</strong> muestra el flujo completo de datos: desde fuentes 
                  originales, pasando por dataflows, datasets, hasta reportes finales. Esencial 
                  para impact analysis y gobierno de datos.
                </p>

                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200">
                  <h4 className="text-xs font-black text-gray-900 uppercase mb-4">Vista de Linaje</h4>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="bg-blue-100 px-3 py-2 rounded-lg border border-blue-200">SQL Server</div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-purple-100 px-3 py-2 rounded-lg border border-purple-200">Dataflow</div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-green-100 px-3 py-2 rounded-lg border border-green-200">Dataset</div>
                    <span className="text-gray-400">→</span>
                    <div className="bg-orange-100 px-3 py-2 rounded-lg border border-orange-200">Reporte</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-xl border border-gray-200">
                    <h4 className="text-xs font-bold text-gray-900 mb-2">Impact Analysis</h4>
                    <p className="text-[11px] text-gray-500">Antes de modificar un dataflow, ver qué datasets y reportes se verían afectados.</p>
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-gray-200">
                    <h4 className="text-xs font-bold text-gray-900 mb-2">Endorsement</h4>
                    <p className="text-[11px] text-gray-500">Marcar datasets como "Promoted" o "Certified" para indicar calidad y confianza.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card title="Evidencia Digital" icon={<CheckCircle size={20} />}>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users size={14} className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Workspace Colaborativo</p>
                    <p className="text-[10px] text-gray-500">Configurar workspace con roles</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Database size={14} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Dataflow</p>
                    <p className="text-[10px] text-gray-500">Crear entidad reutilizable</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Bell size={14} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Data Alert</p>
                    <p className="text-[10px] text-gray-500">Configurar alerta de umbral</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Video Tutorial" icon={<Globe size={20} />}>
              <VideoTutorial 
                title="Power BI DAX Functions Tutorial for Beginners"
                duration="2:15:00"
                youtubeId="QJw4HkagVWc"
                description="Gateway de datos, refresh programado y configuración de actualización automática."
              />
            </Card>

            <Card title="Costos Consideraciones" icon={<Zap size={20} />}>
              <div className="space-y-3 text-[11px] text-gray-600">
                <p className="p-3 bg-green-50 rounded-xl border border-green-100">
                  <strong className="text-green-700">Pro:</strong> Workspaces ilimitados, dataflows premium, 100GB storage
                </p>
                <p className="p-3 bg-amber-50 rounded-xl border border-amber-100">
                  <strong className="text-amber-700">Premium Per User:</strong> Ideal para equipos pequeños con necesidades avanzadas
                </p>
                <p className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <strong className="text-blue-700">Fabric:</strong> Incluye Datamarts, notebooks, pipelines
                </p>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <ModuleQuiz 
          questions={getModuleQuiz(9)}
          moduleId={9}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  )
}

export default M9_ServiceAvanzado
