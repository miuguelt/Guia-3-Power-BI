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
  Layers, Database, GitBranch, Workflow, Brain,
  Zap, Shield, Users, Cloud, ArrowRight,
  CheckCircle, AlertTriangle, Server, Lock
} from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

const M10_FabricDataArchitecture = () => {
  const { showQuiz, setShowQuiz, handleQuizComplete } = useModuleQuiz({ moduleId: 10 })

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <ModuleHero
        phase="Fase 5: Arquitectura & AI"
        moduleNumber={10}
        title="Módulo 10"
        accentTitle="Fabric & Arquitectura de Datos"
        description="Explora Microsoft Fabric: Lakehouses, Notebooks, Pipelines, y la integración de AI en Power BI. Arquitecturas modernas de datos unificados."
        icon={Layers}
        iconAnimation="spin"
      />

      <StudyTimer moduleId={10} moduleName="Módulo 10: Fabric & Data Architecture" />

      {!showQuiz ? (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Content Column */}
          <div className="xl:col-span-2 space-y-8">
            <Card 
              title="Microsoft Fabric: Visión Unificada" 
              icon={<Layers size={22} />}
              subtitle="OneLake + Todos los motores de datos"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  <strong>Microsoft Fabric</strong> es la evolución de Power BI. Unifica Data Engineering, 
                  Data Factory, Data Science, Data Warehouse, Real-Time Analytics y Power BI en una 
                  sola plataforma SaaS con <strong>OneLake</strong> como capa de almacenamiento central.
                </p>

                <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
                  <p className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-4">Arquitectura Fabric</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur">
                      <div className="font-bold mb-1">Power BI</div>
                      <div className="text-white/70">Visualización</div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur">
                      <div className="font-bold mb-1">Data Factory</div>
                      <div className="text-white/70">ETL/ELT Pipelines</div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur">
                      <div className="font-bold mb-1">Synapse DW</div>
                      <div className="text-white/70">Data Warehouse</div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur">
                      <div className="font-bold mb-1">Synapse DE</div>
                      <div className="text-white/70">Spark/Notebooks</div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur">
                      <div className="font-bold mb-1">Data Science</div>
                      <div className="text-white/70">ML Models</div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur">
                      <div className="font-bold mb-1">Real-Time</div>
                      <div className="text-white/70">KQL/Event Hubs</div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/30">
                    <div className="flex items-center justify-center gap-2 text-sm font-bold">
                      <Database size={16} />
                      OneLake (Delta Lake / Parquet)
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100">
                    <h4 className="text-xs font-black text-gray-900 uppercase mb-2 flex items-center gap-2">
                      <Zap size={14} className="text-purple-600" /> Ventajas
                    </h4>
                    <ul className="text-[11px] text-gray-600 space-y-1">
                      <li>• Un solo almacenamiento (OneLake)</li>
                      <li>• Sin ETL entre servicios</li>
                      <li>• Governanza centralizada</li>
                      <li>• Precio simplificado (CU)</li>
                    </ul>
                  </div>
                  <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100">
                    <h4 className="text-xs font-black text-gray-900 uppercase mb-2 flex items-center gap-2">
                      <AlertTriangle size={14} className="text-amber-600" /> Consideraciones
                    </h4>
                    <ul className="text-[11px] text-gray-600 space-y-1">
                      <li>• Curva de aprendizaje pronunciada</li>
                      <li>• Costo de capacidad F64+</li>
                      <li>• Migración desde PBI Service</li>
                      <li>• Nuevos roles (Data Engineer)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            <Card 
              title="Lakehouse vs Data Warehouse" 
              icon={<Database size={22} />}
              subtitle="Arquitectura Medalion: Bronze → Silver → Gold"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  El <strong>Lakehouse</strong> combina la flexibilidad de un Data Lake (archivos Parquet/Delta) 
                  con el rendimiento de un Data Warehouse (SQL). La arquitectura <strong>Medallion</strong> 
                  organiza datos en capas de calidad creciente.
                </p>

                <div className="bg-gray-900 rounded-2xl p-6 text-white">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-amber-700 rounded-xl flex items-center justify-center text-2xl">
                        🥉
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-amber-400">BRONZE - Raw Data</h4>
                        <p className="text-xs text-gray-400">Datos sin procesar desde fuentes. Calidad desconocida.</p>
                      </div>
                    </div>
                    <div className="h-8 w-0.5 bg-gray-700 ml-8" />
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-500 rounded-xl flex items-center justify-center text-2xl">
                        🥈
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-300">SILVER - Limpio</h4>
                        <p className="text-xs text-gray-400">Datos limpios, deduplicados, tipados. Listos para análisis.</p>
                      </div>
                    </div>
                    <div className="h-8 w-0.5 bg-gray-700 ml-8" />
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-yellow-500 rounded-xl flex items-center justify-center text-2xl">
                        🥇
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-yellow-400">GOLD - Agregado</h4>
                        <p className="text-xs text-gray-400">Tablas de hechos y dimensiones. Optimizado para reporting.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <StepGuide
                  steps={[
                    {
                      number: "01",
                      title: 'Ingesta Bronze',
                      description: 'Copia datos crudos desde fuentes: SQL, APIs, files. Sin transformaciones.'
                    },
                    {
                      number: "02",
                      title: 'Limpieza Silver',
                      description: 'Notebooks Spark o Dataflows para limpiar, tipar, deduplicar. Guardar como Delta.'
                    },
                    {
                      number: "03",
                      title: 'Modelado Gold',
                      description: 'Crear tablas de hechos y dimensiones. Optimizar para Power BI DirectQuery.'
                    },
                    {
                      number: "04",
                      title: 'Consumo BI',
                      description: 'Power BI conecta vía DirectLake a las tablas Gold. Sin import necesario.'
                    }
                  ]}
                />
              </div>
            </Card>

            <Card 
              title="Pipelines y Orquestación" 
              icon={<Workflow size={22} />}
              subtitle="Data Factory en Fabric"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Los <strong>Pipelines</strong> en Fabric son el sucesor de Data Factory v2. Permiten orquestar 
                  flujos de datos complejos con actividades de copia, transformación, notebooks Spark, 
                  y ejecución de stored procedures.
                </p>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                  <h4 className="text-xs font-black text-gray-900 uppercase mb-4">Actividades Disponibles</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 bg-white rounded-xl border border-gray-100 text-center">
                      <div className="font-bold text-blue-600">Copy Data</div>
                      <div className="text-gray-500">Ingesta masiva</div>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-gray-100 text-center">
                      <div className="font-bold text-green-600">Notebook</div>
                      <div className="text-gray-500">Spark/PySpark</div>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-gray-100 text-center">
                      <div className="font-bold text-purple-600">Dataflow</div>
                      <div className="text-gray-500">Power Query</div>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-gray-100 text-center">
                      <div className="font-bold text-orange-600">Stored Proc</div>
                      <div className="text-gray-500">SQL Warehouse</div>
                    </div>
                  </div>
                </div>

                <CodeBlock
                  code={`# Ejemplo: Notebook Spark para transformación Silver → Gold
from pyspark.sql import SparkSession
from pyspark.sql.functions import *

# Leer desde capa Silver
silver_df = spark.read.format("delta").load("/lakehouse/default/Tables/Silver/Ventas")

# Transformaciones
gold_df = silver_df.groupBy("Categoria", "Año", "Mes") \
    .agg(
        sum("Monto").alias("Ventas_Total"),
        countDistinct("ClienteID").alias("Clientes_Unicos"),
        avg("Margen").alias("Margen_Promedio")
    )

# Escribir a capa Gold
gold_df.write.format("delta").mode("overwrite").save("/lakehouse/default/Tables/Gold/Ventas_Agregadas")`}
                  language="python"
                />

                <ProTip>
                  Usa <strong>Schedule</strong> para ejecuciones automáticas o <strong>Trigger</strong> para ejecución basada en eventos (nuevo archivo en OneLake).
                </ProTip>
              </div>
            </Card>

            <Card 
              title="AI en Power BI: Copilot y Features" 
              icon={<Brain size={22} />}
              subtitle="Inteligencia Artificial integrada"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  Power BI integra capacidades de AI de forma nativa. Desde <strong>Copilot</strong> que genera 
                  medidas DAX y resúmenes, hasta visuales de <strong>Key Influencers</strong> y 
                  <strong>Decomposition Tree</strong> que descubren insights automáticamente.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                    <h4 className="text-sm font-black text-gray-900 mb-3 flex items-center gap-2">
                      <Brain size={16} className="text-purple-600" /> Copilot en Power BI
                    </h4>
                    <ul className="text-[11px] text-gray-600 space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Genera medidas DAX desde lenguaje natural</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Crea resúmenes narrativos de reportes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Sugiere visualizaciones óptimas</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Explica insights en lenguaje natural</span>
                      </li>
                    </ul>
                  </div>
                  <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100">
                    <h4 className="text-sm font-black text-gray-900 mb-3 flex items-center gap-2">
                      <Zap size={16} className="text-amber-600" /> Visuales de AI
                    </h4>
                    <ul className="text-[11px] text-gray-600 space-y-2">
                      <li className="flex items-start gap-2">
                        <ArrowRight size={12} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <span><strong>Key Influencers:</strong> Descubre qué factores impactan una métrica</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={12} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <span><strong>Decomposition Tree:</strong> Explora datos jerárquicamente con AI</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={12} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <span><strong>Q&A:</strong> Pregunta en lenguaje natural, obtén visualizaciones</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight size={12} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <span><strong>Anomaly Detection:</strong> Detecta anomalías en series temporales</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                  <h4 className="text-xs font-black text-gray-900 uppercase mb-3">Ejemplo: Prompt para Copilot</h4>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 font-mono text-xs text-gray-600">
                    "Crea una medida DAX que calcule el crecimiento YoY de ventas, manejando divisiones por cero"
                  </div>
                  <div className="mt-3 p-3 bg-green-50 rounded-xl border border-green-200 font-mono text-xs text-green-700">
                    Respuesta Copilot:<br/>
                    Crecimiento YoY = <br/>
                    VAR VentasAct = [Total Ventas]<br/>
                    VAR VentasAnt = CALCULATE([Total Ventas], SAMEPERIODLASTYEAR(Calendar[Date]))<br/>
                    RETURN DIVIDE(VentasAct - VentasAnt, VentasAnt, 0)
                  </div>
                </div>
              </div>
            </Card>

            <Card 
              title="Direct Lake: El Futuro de la Conectividad" 
              icon={<Zap size={22} />}
              subtitle="Sin Import, Sin DirectQuery - Solo DirectLake"
            >
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed font-medium">
                  <strong>Direct Lake</strong> es el nuevo modo de conexión en Fabric. Combina la velocidad de 
                  Import Mode con la frescura de DirectQuery. Carga datos directamente desde OneLake 
                  (Delta/Parquet) a la memoria del engine de Power BI sin necesidad de importación explícita.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <h4 className="text-xs font-bold text-blue-900 mb-2">Import Mode</h4>
                    <p className="text-[10px] text-gray-600">Rápido pero requiere refresh programado. Límite de memoria.</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100">
                    <h4 className="text-xs font-bold text-purple-900 mb-2">DirectQuery</h4>
                    <p className="text-[10px] text-gray-600">Siempre actualizado pero más lento. Cada interacción genera SQL.</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-2xl border border-green-100 ring-2 ring-green-400">
                    <h4 className="text-xs font-bold text-green-900 mb-2">DirectLake ⭐</h4>
                    <p className="text-[10px] text-gray-600">Velocidad de Import + Frescura de DQ. Lee Delta desde OneLake.</p>
                  </div>
                </div>

                <ProTip>
                  DirectLake requiere tablas en formato Delta Lake en OneLake. Es la opción recomendada para datasets grandes (&gt;1GB) que necesitan actualización frecuente.
                </ProTip>
              </div>
            </Card>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <Card title="Evidencia Digital" icon={<CheckCircle size={20} />}>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Database size={14} className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Lakehouse</p>
                    <p className="text-[10px] text-gray-500">Crear capas Bronze/Silver/Gold</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Workflow size={14} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Pipeline</p>
                    <p className="text-[10px] text-gray-500">Orquestar flujo de datos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Brain size={14} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">AI Visuals</p>
                    <p className="text-[10px] text-gray-500">Implementar Key Influencers</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Video Tutorial" icon={<Cloud size={20} />}>
              <VideoTutorial 
                title="Complete DAX Course - From Basics to Advanced"
                duration="3:30:00"
                youtubeId="Z_sK10luXQI"
                description="Microsoft Fabric: dataflows, data factory, lakehouse y arquitectura moderna de datos."
              />
            </Card>

            <Card title="Migración a Fabric" icon={<Server size={20} />}>
              <div className="space-y-3 text-[11px] text-gray-600">
                <div className="p-3 bg-green-50 rounded-xl border border-green-100">
                  <strong className="text-green-700">Fácil:</strong> Datasets existentes se pueden "importar" a Fabric como Lakehouses
                </div>
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-100">
                  <strong className="text-amber-700">Medio:</strong> Dataflows se migran automáticamente a Gen2
                </div>
                <div className="p-3 bg-red-50 rounded-xl border border-red-100">
                  <strong className="text-red-700">Complejo:</strong> Gateway On-Premises requiere reconfiguración
                </div>
              </div>
            </Card>

            <Card title="Roles en Fabric" icon={<Users size={20} />}>
              <ul className="space-y-2 text-[11px] text-gray-600">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <strong>Data Engineer:</strong> Spark, Notebooks, Lakehouses
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <strong>Data Analyst:</strong> Power BI, Dataflows, SQL
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <strong>Data Scientist:</strong> ML Models, Experiments, Predictions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <strong>Fabric Admin:</strong> Capacities, Governance, Security
                </li>
              </ul>
            </Card>
          </div>
        </div>
      ) : (
        <ModuleQuiz 
          questions={getModuleQuiz(10)}
          moduleId={10}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  )
}

export default M10_FabricDataArchitecture
