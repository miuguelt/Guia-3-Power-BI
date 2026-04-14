import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { ModuleHero } from '../components/module/ModuleHero'
import { MicrosoftLearnCard } from '../components/ui/MicrosoftLearnCard'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { useModulePrefetch } from '../hooks/useModulePrefetch'
import { getModuleQuiz } from '../data/quizData'
import {
  Lightbulb, Database, Star, GitMerge,
  BarChart, PieChart, PlayCircle, Info,
  ArrowRight, CheckSquare, Layers, TrendingUp, Users, Calendar, MapPin, Package
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'
import { useState } from 'react'

interface TableNode {
  id: string
  name: string
  type: 'fact' | 'dimension'
  icon: React.ReactNode
  position: 'top' | 'right' | 'bottom' | 'left' | 'center'
  color: string
  description: string
  fields: string[]
}

const StarSchemaDiagram = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  const nodes: TableNode[] = [
    {
      id: 'sales',
      name: 'VENTAS',
      type: 'fact',
      icon: <TrendingUp size={16} />,
      position: 'center',
      color: '#2E86AB',
      description: 'Tabla de Hechos Central - Contiene las métricas del negocio',
      fields: ['ID_Venta', 'Cantidad', 'Precio_Unitario', 'Total_Venta', 'Fecha']
    },
    {
      id: 'products',
      name: 'PRODUCTOS',
      type: 'dimension',
      icon: <Package size={14} />,
      position: 'top',
      color: '#3B82F6',
      description: 'Dimensión de Productos - Atributos de los productos vendidos',
      fields: ['ID_Producto', 'Nombre', 'Categoría', 'Marca', 'Precio_Lista']
    },
    {
      id: 'customers',
      name: 'CLIENTES',
      type: 'dimension',
      icon: <Users size={14} />,
      position: 'right',
      color: '#10B981',
      description: 'Dimensión de Clientes - Información de quien compra',
      fields: ['ID_Cliente', 'Nombre', 'Email', 'Ciudad', 'Segmento']
    },
    {
      id: 'date',
      name: 'FECHAS',
      type: 'dimension',
      icon: <Calendar size={14} />,
      position: 'bottom',
      color: '#F59E0B',
      description: 'Dimensión de Tiempo - Jerarquías de fechas para análisis',
      fields: ['ID_Fecha', 'Fecha', 'Mes', 'Trimestre', 'Año', 'Día_Semana']
    },
    {
      id: 'regions',
      name: 'REGIONES',
      type: 'dimension',
      icon: <MapPin size={14} />,
      position: 'left',
      color: '#8B5CF6',
      description: 'Dimensión Geográfica - Ubicaciones de venta',
      fields: ['ID_Region', 'País', 'Estado', 'Ciudad', 'Codigo_Postal']
    }
  ]

  const getNodePosition = (position: string) => {
    switch (position) {
      case 'center': return 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20'
      case 'top': return 'left-1/2 top-4 -translate-x-1/2'
      case 'right': return 'right-4 top-1/2 -translate-y-1/2'
      case 'bottom': return 'left-1/2 bottom-4 -translate-x-1/2'
      case 'left': return 'left-4 top-1/2 -translate-y-1/2'
      default: return ''
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-gray-600 leading-relaxed font-medium">
        Es el patrón estándar de la industria. Una tabla de <strong>Hechos</strong> central rodeada de tablas de <strong>Dimensiones</strong>. 
        <span className="text-novatech-primary"> Haz clic en cualquier tabla para explorar sus campos.</span>
      </p>

      {/* Diagram Container */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[2rem] p-6 min-h-[320px] overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }} />

        {/* SVG Connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2E86AB" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#2E86AB" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2E86AB" stopOpacity="0.3" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          {/* Connection lines from center to each dimension */}
          <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" />
          <line x1="50%" y1="50%" x2="85%" y2="50%" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '1s' }} />
          <line x1="50%" y1="50%" x2="15%" y2="50%" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
        </svg>

        {/* Table Nodes */}
        {nodes.map((node, index) => (
          <div
            key={node.id}
            className={`absolute ${getNodePosition(node.position)} transition-all duration-500 cursor-pointer`}
            style={{
              zIndex: hoveredNode === node.id || activeNode === node.id ? 30 : 10,
              animationDelay: `${index * 200}ms`
            }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
            onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
          >
            <div
              className={`
                relative px-4 py-3 rounded-xl font-black text-xs uppercase tracking-tight
                transition-all duration-300 transform
                ${node.type === 'fact' 
                  ? 'text-white shadow-2xl scale-110' 
                  : 'text-white/90 shadow-lg hover:shadow-xl'
                }
                ${hoveredNode === node.id || activeNode === node.id ? 'scale-125 shadow-2xl' : ''}
              `}
              style={{
                background: node.type === 'fact' 
                  ? `linear-gradient(135deg, ${node.color} 0%, ${node.color}dd 100%)`
                  : `linear-gradient(135deg, ${node.color}30 0%, ${node.color}20 100%)`,
                border: `2px solid ${node.color}`,
                boxShadow: hoveredNode === node.id || activeNode === node.id 
                  ? `0 0 30px ${node.color}50, 0 10px 40px rgba(0,0,0,0.3)` 
                  : `0 4px 20px ${node.color}20`
              }}
            >
              <div className="flex items-center gap-2">
                <span className={node.type === 'fact' ? 'text-white' : ''} style={{ color: node.type === 'fact' ? 'white' : node.color }}>
                  {node.icon}
                </span>
                <span>{node.name}</span>
                {node.type === 'fact' && (
                  <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded text-[8px]">HECHOS</span>
                )}
              </div>

              {/* Tooltip */}
              {(hoveredNode === node.id || activeNode === node.id) && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-56 z-50">
                  <div className="bg-white rounded-xl shadow-2xl p-3 border border-gray-100 animate-in fade-in zoom-in duration-200">
                    <p className="text-[10px] font-bold text-gray-800 mb-2">{node.description}</p>
                    <div className="space-y-1">
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Campos principales:</p>
                      <div className="flex flex-wrap gap-1">
                        {node.fields.slice(0, 4).map((field) => (
                          <span key={field} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[8px] rounded">
                            {field}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-l border-t border-gray-100" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Center decoration */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-novatech-primary rounded-full animate-ping opacity-30" style={{ zIndex: 5 }} />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-novatech-primary rounded-full" style={{ zIndex: 6 }} />
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-novatech-primary" />
          <span className="text-gray-600">Tabla de Hechos</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded border-2 border-blue-500 bg-blue-500/20" />
          <span className="text-gray-600">Dimensiones</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 border-t-2 border-dashed border-novatech-primary/50" />
          <span className="text-gray-600">Relaciones</span>
        </div>
      </div>
    </div>
  )
}

const M1_Fundamentos = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 1 })
  useModulePrefetch(1)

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

            {/* Microsoft Learn - Refuerzo de Fundamentos */}
            <MicrosoftLearnCard
              title="🎓 Refuerza: Bloques de creación de Power BI"
              description="Profundiza en los componentes esenciales de Power BI: visualizaciones, conjuntos de datos, informes y dashboards. Contenido oficial con ejercicios prácticos."
              url="https://learn.microsoft.com/es-es/training/modules/get-started-with-power-bi/3-building-blocks-of-power-bi"
              duration="20 min"
              level="Principiante"
            />

            <Card 
              title="Esquema Estrella (Star Schema)" 
              icon={<Star size={22} />}
              subtitle="Arquitectura de Modelado"
            >
              <StarSchemaDiagram />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="p-5 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl border border-blue-200 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white">
                      <Database size={20} />
                    </div>
                    <h4 className="font-black text-gray-900 text-sm uppercase tracking-tight">Tabla de Hechos</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">Contiene las transacciones cuantitativas (Ventas, Unidades, Precios). Es lo que se mide.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['SUM(Ventas)', 'COUNT(Pedidos)', 'AVG(Precio)'].map((measure) => (
                      <span key={measure} className="px-2 py-1 bg-blue-500/10 text-blue-600 text-[10px] font-bold rounded-lg">
                        {measure}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-5 bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-2xl border border-purple-200 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center text-white">
                      <Layers size={20} />
                    </div>
                    <h4 className="font-black text-gray-900 text-sm uppercase tracking-tight">Tabla de Dimensiones</h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">Contiene los atributos descriptivos (Nombres, Categorías, Fechas). Es el contexto.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Producto', 'Cliente', 'Fecha', 'Región'].map((dim) => (
                      <span key={dim} className="px-2 py-1 bg-purple-500/10 text-purple-600 text-[10px] font-bold rounded-lg">
                        {dim}
                      </span>
                    ))}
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
                title="Curso de POWER BI desde cero (2023)"
                duration="4:15:00"
                youtubeId="NI1udeBvlww"
                description="Curso completo de Power BI por El Tío Tech. Modelo de datos, relaciones, tablas de hechos y dimensiones."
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
