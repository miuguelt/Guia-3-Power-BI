import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { EvidenceChecklist } from '../components/ui/EvidenceChecklist'
import { StepGuide } from '../components/ui/StepGuide'
import { ModuleQuiz } from '../components/quiz/ModuleQuiz'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { ModuleHero } from '../components/module/ModuleHero'
import { useModuleQuiz } from '../hooks/useModuleQuiz'
import { getModuleQuiz } from '../data/quizData'
import { 
  Settings, Layers, Zap, GitMerge, 
  Calendar, CheckSquare, AlertCircle, 
  PlayCircle, Table as TableIcon, Filter,
  ArrowRight, Search, Download
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M2_PowerQuery = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 2 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 1: Preparación de Datos"
        moduleNumber={2}
        title="Módulo 2"
        accentTitle="Power Query ETL"
        description="Domina el arte de la limpieza y transformación. Aprende a convertir datos caóticos en modelos estructurados y listos para el análisis."
        icon={Settings}
        iconAnimation="spin"
      />

      <StudyTimer moduleId={2} moduleName="Módulo 2: Power Query" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="El Corazón del BI: ETL" 
              icon={<Zap size={22} />}
              subtitle="Extract, Transform, Load"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  <strong>Power Query</strong> es donde sucede la "magia". Representa el 80% del trabajo real 
                  de un analista. Si los datos están limpios, el resto del proyecto será fluido.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 text-center">
                    <div className="text-blue-600 font-black mb-1 italic">E</div>
                    <p className="text-[10px] font-black text-gray-900 uppercase">Extract</p>
                    <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Conexión a fuentes</p>
                  </div>
                  <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 text-center">
                    <div className="text-purple-600 font-black mb-1 italic">T</div>
                    <p className="text-[10px] font-black text-gray-900 uppercase">Transform</p>
                    <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Limpieza y lógica</p>
                  </div>
                  <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-center">
                    <div className="text-emerald-600 font-black mb-1 italic">L</div>
                    <p className="text-[10px] font-black text-gray-900 uppercase">Load</p>
                    <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Carga al modelo</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                  <h4 className="text-sm font-black text-gray-900 mb-4 flex items-center gap-2">
                    <Search size={16} className="text-novatech-primary" />
                    Zonas Críticas del Editor
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-white rounded-lg flex items-center justify-center text-[10px] font-black text-novatech-primary border border-gray-100 shadow-sm">1</div>
                      <p className="text-xs text-gray-500 font-medium"><strong className="text-gray-900">Vista Previa:</strong> Donde ves tus datos en tiempo real.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-white rounded-lg flex items-center justify-center text-[10px] font-black text-novatech-primary border border-gray-100 shadow-sm">2</div>
                      <p className="text-xs text-gray-500 font-medium"><strong className="text-gray-900">Pasos Aplicados:</strong> Tu historial reversible de cambios (Machine Learning Visual).</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-white rounded-lg flex items-center justify-center text-[10px] font-black text-novatech-primary border border-gray-100 shadow-sm">3</div>
                      <p className="text-xs text-gray-500 font-medium"><strong className="text-gray-900">Barra de Fórmulas:</strong> Donde el lenguaje M cobra vida.</p>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card 
              title="Transformaciones en NovaTech" 
              icon={<Layers size={22} />}
              subtitle="Workflow de Limpieza"
            >
              <StepGuide
                steps={[
                  {
                    number: "01",
                    title: 'Normalización de Columnas',
                    description: 'Crea Venta_Bruta, Valor_Descuento y Venta_Neta. Asegura que cada columna tenga el tipo de dato correcto (Moneda/Número).'
                  },
                  {
                    number: "02",
                    title: 'Inteligencia de Fechas',
                    description: 'De la columna Fecha, extrae Año, Mes_Nombre, Trimestre y Día_Semana. Estas serán tus jerarquías de tiempo.'
                  },
                  {
                    number: "03",
                    title: 'Enriquecimiento (Merge)',
                    description: 'Combina Ventas con Productos y Vendedores. Trae el contexto descriptivo para evitar IDs vacíos en tus visuales.'
                  }
                ]}
              />
            </Card>

            <Card 
              title="Tabla Maestro: Calendario" 
              icon={<Calendar size={22} />}
              subtitle="Código M Profesional"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Una tabla de calendario es obligatoria para funciones DAX de inteligencia de tiempo. 
                  Usa este script para crear una tabla perfecta de 365 días para 2024.
                </p>
                <CodeBlock
                  code={`let
    FechaInicio = #date(2024, 1, 1),
    FechaFin = #date(2024, 12, 31),
    Duracion = Duration.Days(FechaFin - FechaInicio) + 1,
    ListaFechas = List.Dates(FechaInicio, Duracion, #duration(1, 0, 0, 0)),
    Tabla = Table.FromList(ListaFechas, Splitter.SplitByNothing(), {"Fecha"}),
    TipoCambiado = Table.TransformColumnTypes(Tabla, {{"Fecha", type date}}),
    Año = Table.AddColumn(TipoCambiado, "Año", each Date.Year([Fecha]), Int64.Type),
    Mes = Table.AddColumn(Año, "Mes_Numero", each Date.Month([Fecha]), Int64.Type),
    NombreMes = Table.AddColumn(Mes, "Mes_Nombre", each Date.ToText([Fecha], "MMMM", "es-CO"), type text)
in
    NombreMes`}
                  language="m"
                />
                <ProTip>
                  No necesitas memorizar el código M. Copiar y pegar scripts optimizados es una práctica común de analistas senior.
                </ProTip>
              </div>
            </Card>

            <div className="flex justify-center pt-8">
              <button
                onClick={() => setShowQuiz(true)}
                className="group relative inline-flex items-center gap-4 bg-gray-900 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-novatech-primary transition-all shadow-xl hover:shadow-novatech-primary/20 hover:-translate-y-1"
              >
                <span>Validar ETL</span>
                <PlayCircle className="group-hover:rotate-12 transition-transform" size={28} />
              </button>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card 
              title="Merge vs Append" 
              icon={<GitMerge size={20} />}
              subtitle="Lógica de Combinación"
            >
              <div className="space-y-4">
                <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <h4 className="text-xs font-black text-blue-700 uppercase mb-1">Merge (JOIN)</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Combina tablas horizontalmente por una clave común. Agrega columnas.</p>
                </div>
                <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                  <h4 className="text-xs font-black text-emerald-700 uppercase mb-1">Append (UNION)</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Combina tablas verticalmente. Agrega más filas de la misma estructura.</p>
                </div>
              </div>
            </Card>

            <Card 
              title="Buenas Prácticas SENA" 
              icon={<Filter size={20} />}
              subtitle="Calidad Profesional"
            >
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-xs font-medium text-gray-600">
                  <div className="mt-1 text-novatech-primary"><CheckSquare size={14} /></div>
                  Renombra cada paso con verbos claros.
                </li>
                <li className="flex items-start gap-2 text-xs font-medium text-gray-600">
                  <div className="mt-1 text-novatech-primary"><CheckSquare size={14} /></div>
                  Elimina columnas antes de cargar al modelo.
                </li>
                <li className="flex items-start gap-2 text-xs font-medium text-gray-600">
                  <div className="mt-1 text-novatech-primary"><CheckSquare size={14} /></div>
                  Valida nulos y errores en columnas clave.
                </li>
              </ul>
            </Card>

            <Card 
              title="Entregables" 
              icon={<TableIcon size={20} />}
              subtitle="Resultados Esperados"
            >
              <EvidenceChecklist
                items={[
                  { id: 'M2E1', title: 'Consultas Limpias', description: 'Ventas, Productos, Clientes, etc.' },
                  { id: 'M2E2', title: 'Script Calendario', description: 'Tabla de tiempo funcionando' },
                  { id: 'M2E3', title: 'Merge Aplicado', description: 'Ventas enriquecida con contexto' }
                ]}
              />
            </Card>

            <Card 
              title="Datasets de Práctica" 
              icon={<Download size={20} />}
              subtitle="Descarga y practica"
            >
              <div className="space-y-3">
                <DownloadDataset 
                  filename="novatech_ventas.csv"
                  displayName="Ventas NovaTech 2024"
                  description="50+ transacciones reales para practicar"
                  recordCount={50}
                />
                <DownloadDataset 
                  filename="novatech_productos.csv"
                  displayName="Catálogo de Productos"
                  description="15 productos con categorías"
                  recordCount={15}
                />
                <DownloadDataset 
                  filename="novatech_clientes.csv"
                  displayName="Base de Clientes"
                  description="Clientes por sector y tipo"
                  recordCount={15}
                />
              </div>
            </Card>

            <Card 
              title="Video Tutorial" 
              icon={<PlayCircle size={20} />}
              subtitle="Transformaciones en vivo"
            >
              <VideoTutorial 
                title="CURSO COMPLETO 2024 de Power BI (Proyecto Completo)"
                duration="3:45:00"
                youtubeId="hB1TG5imZgs"
                description="ETL completo con Power Query: importar, limpiar, transformar y combinar datos de múltiples fuentes."
              />
            </Card>

            <Card 
              title="Troubleshooting" 
              icon={<AlertCircle size={20} />}
              subtitle="Errores de Carga"
            >
              <div className="space-y-3">
                <details className="group border-b border-gray-50 pb-3">
                  <summary className="text-[10px] font-black text-gray-800 cursor-pointer list-none flex justify-between items-center uppercase tracking-tighter">
                    ¿Error de tipo de dato?
                    <ArrowRight size={12} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">Asegúrate que las columnas clave para Merge tengan el mismo tipo (Número con Número).</p>
                </details>
                <details className="group">
                  <summary className="text-[10px] font-black text-gray-800 cursor-pointer list-none flex justify-between items-center uppercase tracking-tighter">
                    ¿Meses en inglés?
                    <ArrowRight size={12} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">Verifica el locale en el código M: debe decir "es-CO" para español Colombia.</p>
                </details>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto py-12">
          <ModuleQuiz
            questions={getModuleQuiz(2)}
            moduleId={2}
            onComplete={handleQuizComplete}
          />
        </div>
      )}
    </div>
  )
}

export default M2_PowerQuery
