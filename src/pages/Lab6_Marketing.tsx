import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { StudyTimer } from '../components/StudyTimer'
import { useProgressStore } from '../store/progress'
import { 
  PlayCircle, CheckCircle, Trophy, Database, Target,
  TrendingUp, Megaphone, PieChart
} from 'lucide-react'

// Estados del laboratorio
interface TaskState {
  completed: boolean
  userCode: string
  validated: boolean
  correct: boolean | null
}

const Lab6_Marketing = () => {
  const [activeTask, setActiveTask] = useState(0)
  
  const [tasks, setTasks] = useState<TaskState[]>([
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
    { completed: false, userCode: '', validated: false, correct: null },
  ])

  const completedCount = tasks.filter(t => t.completed).length
  const progressPercentage = (completedCount / 5) * 100

  const validateTask = (taskIndex: number, expectedPatterns: string[]) => {
    const userCode = tasks[taskIndex].userCode.toLowerCase()
    const isCorrect = expectedPatterns.every(pattern => 
      userCode.includes(pattern.toLowerCase())
    )
    
    const newTasks = [...tasks]
    newTasks[taskIndex] = {
      ...newTasks[taskIndex],
      validated: true,
      correct: isCorrect,
      completed: isCorrect
    }
    setTasks(newTasks)
  }

  const tasksContent = [
    {
      title: 'Tarea 1: ROI por Campaña',
      icon: '💰',
      difficulty: 'Intermedio',
      description: 'Calcula el retorno de inversión (ROI) de cada campaña y clasifica su eficiencia.',
      scenario: `El equipo de marketing necesita evaluar la rentabilidad de sus campañas.

Fórmulas a implementar:
• ROI (%) = ((ingresos_generados - presupuesto) / presupuesto) * 100
• ROAS = ingresos_generados / presupuesto
• Clasificación: Excelente (ROI > 100%), Buena (50-100%), Regular (0-50%), Mala (< 0%)
• Calcular costo por conversión = presupuesto / conversiones
• Calcular costo por lead = presupuesto / leads_generados`,
      hints: ['Table.AddColumn', 'if...then...else', 'Number.Round', 'List.Sum'],
      expectedPatterns: ['roi', 'ingresos', 'presupuesto'],
      solution: `let
    // Importar datos de campañas
    Origen = Csv.Document(File.Contents("marketing_campanas.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular ROI (%)
    ConROI = Table.AddColumn(
        Encabezados,
        "ROI_Porcentaje",
        each 
            if [presupuesto] > 0 then
                Number.Round(
                    (([ingresos_generados] - [presupuesto]) / [presupuesto]) * 100, 
                    2
                )
            else
                0,
        type number
    ),
    
    // Calcular ROAS
    ConROAS = Table.AddColumn(
        ConROI,
        "ROAS",
        each 
            if [presupuesto] > 0 then
                Number.Round([ingresos_generados] / [presupuesto], 2)
            else
                0,
        type number
    ),
    
    // Clasificar eficiencia
    ConEficiencia = Table.AddColumn(
        ConROAS,
        "Eficiencia",
        each 
            if [ROI_Porcentaje] > 100 then "Excelente"
            else if [ROI_Porcentaje] > 50 then "Buena"
            else if [ROI_Porcentaje] > 0 then "Regular"
            else "Mala",
        type text
    ),
    
    // Calcular costo por conversión
    ConCPC = Table.AddColumn(
        ConEficiencia,
        "Costo_por_Conversion",
        each 
            if [conversiones] > 0 then
                Number.Round([presupuesto] / [conversiones], 0)
            else
                null,
        type number
    ),
    
    // Calcular costo por lead
    ConCPL = Table.AddColumn(
        ConCPC,
        "Costo_por_Lead",
        each 
            if [leads_generados] > 0 then
                Number.Round([presupuesto] / [leads_generados], 0)
            else
                null,
        type number
    )
in
    ConCPL`,
      validationMessage: '✅ ¡Excelente! El ROI es la métrica más importante para evaluar campañas.'
    },
    {
      title: 'Tarea 2: Análisis de Embudo',
      icon: '📊',
      difficulty: 'Intermedio',
      description: 'Analiza la conversión en cada etapa del embudo de marketing: alcance → leads → conversiones.',
      scenario: `Identificar dónde se pierden más usuarios en el embulo.

Métricas del embudo:
• Tasa de leads = leads_generados / alcance * 100
• Tasa de conversión = conversiones / leads_generados * 100
• Tasa de conversión global = conversiones / alcance * 100
• Costo por impresión = presupuesto / alcance
• Eficiencia de leads = leads_generados / presupuesto * 1000

Identificar campañas con mejor y peor conversión.`,
      hints: ['Table.AddColumn', 'Number.Round', 'List.Average', 'Table.Sort'],
      expectedPatterns: ['alcance', 'leads', 'conversion'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("marketing_campanas.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular tasas del embudo
    ConTasaLeads = Table.AddColumn(
        Encabezados,
        "Tasa_Leads",
        each 
            if [alcance] > 0 then
                Number.Round(([leads_generados] / [alcance]) * 100, 2)
            else
                0,
        type number
    ),
    
    ConTasaConversion = Table.AddColumn(
        ConTasaLeads,
        "Tasa_Conversion",
        each 
            if [leads_generados] > 0 then
                Number.Round(([conversiones] / [leads_generados]) * 100, 2)
            else
                0,
        type number
    ),
    
    ConTasaGlobal = Table.AddColumn(
        ConTasaConversion,
        "Tasa_Conversion_Global",
        each 
            if [alcance] > 0 then
                Number.Round(([conversiones] / [alcance]) * 100, 2)
            else
                0,
        type number
    ),
    
    // Costo por impresión
    ConCPI = Table.AddColumn(
        ConTasaGlobal,
        "Costo_por_Impresion",
        each 
            if [alcance] > 0 then
                Number.Round([presupuesto] / [alcance], 0)
            else
                0,
        type number
    ),
    
    // Eficiencia de leads
    ConEficiencia = Table.AddColumn(
        ConCPI,
        "Leads_por_Mil_Pesos",
        each 
            if [presupuesto] > 0 then
                Number.Round(([leads_generados] / [presupuesto]) * 1000, 2)
            else
                0,
        type number
    ),
    
    // Clasificar desempeño del embudo
    ConClasificacion = Table.AddColumn(
        ConEficiencia,
        "Desempeño_Embudo",
        each 
            if [Tasa_Conversion] > 5 then "Muy Bueno"
            else if [Tasa_Conversion] > 2 then "Bueno"
            else if [Tasa_Conversion] > 0.5 then "Regular"
            else "Necesita Mejora",
        type text
    ),
    
    // Ordenar por tasa de conversión descendente
    Ordenado = Table.Sort(ConClasificacion, {{"Tasa_Conversion", Order.Descending}})
in
    Ordenado`,
      validationMessage: '✅ ¡Perfecto! El análisis del embudo revela dónde optimizar el proceso de conversión.'
    },
    {
      title: 'Tarea 3: Análisis por Canal',
      icon: '📢',
      difficulty: 'Avanzado',
      description: 'Compara el desempeño de campañas por canal (Google Ads, Facebook, Email, Influencers, etc.) y determina el más rentable.',
      scenario: `Determinar qué canal de marketing genera mejor retorno.

Análisis requerido por canal:
• Total invertido por canal (suma de presupuestos)
• Ingresos totales generados
• ROI promedio del canal
• Costo promedio por conversión
• Total de conversiones
• Tasa de conversión promedio
• Eficiencia ranking (1-5)

Identificar el canal con mejor ROI y mayor volumen.`,
      hints: ['Table.Group', 'List.Sum', 'List.Average', 'Table.AddRankColumn'],
      expectedPatterns: ['group', 'canal', 'promedio'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("marketing_campanas.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular ROI individual
    ConROI = Table.AddColumn(
        Encabezados,
        "ROI",
        each 
            if [presupuesto] > 0 then
                (([ingresos_generados] - [presupuesto]) / [presupuesto])
            else
                0,
        type number
    ),
    
    // Calcular tasa de conversión
    ConTasaConv = Table.AddColumn(
        ConROI,
        "Tasa_Conversion",
        each 
            if [leads_generados] > 0 then
                [conversiones] / [leads_generados]
            else
                0,
        type number
    ),
    
    // Agrupar por canal
    PorCanal = Table.Group(
        ConTasaConv,
        {"canal"},
        {
            {"Campanas", each Table.RowCount(_), Int64.Type},
            {"Presupuesto_Total", each List.Sum([presupuesto]), type number},
            {"Ingresos_Totales", each List.Sum([ingresos_generados]), type number},
            {"ROI_Promedio", each List.Average([ROI]), type number},
            {"Conversiones_Total", each List.Sum([conversiones]), Int64.Type},
            {"Leads_Total", each List.Sum([leads_generados]), Int64.Type},
            {"Alcance_Total", each List.Sum([alcance]), Int64.Type},
            {"Tasa_Conv_Promedio", each List.Average([Tasa_Conversion]), type number}
        }
    ),
    
    // Calcular métricas derivadas
    ConCPCanal = Table.AddColumn(
        PorCanal,
        "Costo_por_Conversion",
        each 
            if [Conversiones_Total] > 0 then
                [Presupuesto_Total] / [Conversiones_Total]
            else
                null,
        type number
    ),
    
    // Calcular ROAS promedio
    ConROAS = Table.AddColumn(
        ConCPCanal,
        "ROAS_Promedio",
        each 
            if [Presupuesto_Total] > 0 then
                [Ingresos_Totales] / [Presupuesto_Total]
            else
                0,
        type number
    ),
    
    // Agregar ranking por ROI
    ConRank = Table.AddRankColumn(ConROAS, "Ranking_ROI", "ROI_Promedio", Order.Descending, RankMode.Competition),
    
    // Clasificar canales
    ConClasificacion = Table.AddColumn(
        ConRank,
        "Clasificacion",
        each 
            if [ROI_Promedio] > 1.0 then "Estrella"
            else if [ROI_Promedio] > 0.5 then "Prometedor"
            else if [ROI_Promedio] > 0 then "Regular"
            else "Ineficiente",
        type text
    )
in
    ConClasificacion`,
      validationMessage: '✅ ¡Correcto! El análisis por canal permite reasignar presupuesto a los medios más rentables.'
    },
    {
      title: 'Tarea 4: Análisis Temporal',
      icon: '📅',
      difficulty: 'Avanzado',
      description: 'Analiza tendencias temporales identificando las mejores fechas para lanzar campañas de marketing.',
      scenario: `Identificar patrones estacionales en el marketing.

Análisis temporal:
• Extraer mes de la fecha (formato: 2024-01-15)
• Crear columna trimestre (Q1, Q2, Q3, Q4)
• Agregar métricas por mes
• Calcular variación mes a mes
• Identificar el mes con mejor ROI
• Calcular promedio móvil de 3 meses
• Comparar desempeño: inicio vs fin de mes`,
      hints: ['Date.From', 'Date.Month', 'Text.Start', 'Table.Group'],
      expectedPatterns: ['fecha', 'mes', 'trimestre'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("marketing_campanas.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Convertir fecha
    ConFecha = Table.TransformColumnTypes(Encabezados, {{"fecha", type date}}),
    
    // Extraer mes
    ConMes = Table.AddColumn(
        ConFecha,
        "Mes",
        each Date.Month([fecha]),
        Int64.Type
    ),
    
    // Crear nombre del mes
    ConNombreMes = Table.AddColumn(
        ConMes,
        "Nombre_Mes",
        each 
            let meses = {"Ene", "Feb", "Mar", "Abr", "May", "Jun", 
                        "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"}
            in
                meses{[Mes] - 1},
        type text
    ),
    
    // Crear trimestre
    ConTrimestre = Table.AddColumn(
        ConNombreMes,
        "Trimestre",
        each 
            if [Mes] <= 3 then "Q1"
            else if [Mes] <= 6 then "Q2"
            else if [Mes] <= 9 then "Q3"
            else "Q4",
        type text
    ),
    
    // Calcular ROI
    ConROI = Table.AddColumn(
        ConTrimestre,
        "ROI_Campana",
        each 
            if [presupuesto] > 0 then
                ([ingresos_generados] - [presupuesto]) / [presupuesto]
            else
                0,
        type number
    ),
    
    // Agrupar por mes
    PorMes = Table.Group(
        ConROI,
        {"Mes", "Nombre_Mes"},
        {
            {"Campanas", each Table.RowCount(_), Int64.Type},
            {"Presupuesto_Total", each List.Sum([presupuesto]), type number},
            {"Ingresos_Totales", each List.Sum([ingresos_generados]), type number},
            {"ROI_Promedio", each List.Average([ROI_Campana]), type number},
            {"Conversiones_Total", each List.Sum([conversiones]), Int64.Type}
        }
    ),
    
    // Calcular ROI del mes
    ConROIMes = Table.AddColumn(
        PorMes,
        "ROI_Mes",
        each 
            if [Presupuesto_Total] > 0 then
                ([Ingresos_Totales] - [Presupuesto_Total]) / [Presupuesto_Total]
            else
                0,
        type number
    ),
    
    // Ordenar por mes
    Ordenado = Table.Sort(ConROIMes, {{"Mes", Order.Ascending}})
in
    Ordenado`,
      validationMessage: '✅ ¡Excelente! El análisis temporal permite planificar campañas en los mejores períodos.'
    },
    {
      title: 'Tarea 5: Dashboard Marketing Executive',
      icon: '🎯',
      difficulty: 'Experto',
      description: 'Crea un dashboard consolidado con los KPIs más importantes para la dirección de marketing.',
      scenario: `Resumen ejecutivo del desempeño de marketing.

Métricas clave:
• Total invertido en todas las campañas
• Ingresos totales generados
• ROI global del departamento
• ROAS promedio
• Total de leads generados
• Total de conversiones
• Tasa de conversión global
• Costo promedio por adquisición (CPA)
• Costo promedio por lead (CPL)
• Canal más rentable (mejor ROI)
• Top 3 campañas por ROI
• Distribución de presupuesto por canal`,
      hints: ['List.Sum', 'List.Average', 'Table.Sort', 'Table.FirstN', 'Table.Group'],
      expectedPatterns: ['kpi', 'total', 'promedio'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("marketing_campanas.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular métricas base
    TotalInvertido = List.Sum(Table.Column(Encabezados, "presupuesto")),
    TotalIngresos = List.Sum(Table.Column(Encabezados, "ingresos_generados")),
    TotalLeads = List.Sum(Table.Column(Encabezados, "leads_generados")),
    TotalConversiones = List.Sum(Table.Column(Encabezados, "conversiones")),
    TotalAlcance = List.Sum(Table.Column(Encabezados, "alcance")),
    
    // ROI global
    ROIGlobal = (TotalIngresos - TotalInvertido) / TotalInvertido,
    
    // ROAS
    ROASGlobal = TotalIngresos / TotalInvertido,
    
    // Tasas globales
    TasaConversionGlobal = 
        if TotalLeads > 0 then TotalConversiones / TotalLeads else 0,
    TasaLeadsGlobal = 
        if TotalAlcance > 0 then TotalLeads / TotalAlcance else 0,
    
    // Costos promedio
    CPAGlobal = 
        if TotalConversiones > 0 then TotalInvertido / TotalConversiones else 0,
    CPLGlobal = 
        if TotalLeads > 0 then TotalInvertido / TotalLeads else 0,
    
    // Agregar ROI a cada campaña
    ConROI = Table.AddColumn(
        Encabezados,
        "ROI",
        each 
            if [presupuesto] > 0 then
                ([ingresos_generados] - [presupuesto]) / [presupuesto]
            else
                0,
        type number
    ),
    
    // Top 3 campañas por ROI
    Top3Campanas = Table.FirstN(
        Table.Sort(ConROI, {{"ROI", Order.Descending}}),
        3
    ),
    
    // Análisis por canal
    PorCanal = Table.Group(
        ConROI,
        {"canal"},
        {
            {"Presupuesto", each List.Sum([presupuesto]), type number},
            {"ROI_Promedio", each List.Average([ROI]), type number}
        }
    ),
    
    // Canal más rentable
    CanalRentable = Table.First(Table.Sort(PorCanal, {{"ROI_Promedio", Order.Descending}})),
    
    // KPIs consolidados
    Dashboard = #table(
        {"KPI", "Valor", "Unidad", "Benchmark", "Estado"},
        {
            {"Presupuesto Total", TotalInvertido, "COP", "-", "INFO"},
            {"Ingresos Generados", TotalIngresos, "COP", "-", "INFO"},
            {"Beneficio Neto", TotalIngresos - TotalInvertido, "COP", "-", "INFO"},
            {"ROI Global", Number.Round(ROIGlobal * 100, 1), "%", "> 50%", 
                if ROIGlobal > 0.5 then "OK" else if ROIGlobal > 0 then "REGULAR" else "ALERTA"},
            {"ROAS", Number.Round(ROASGlobal, 2), "x", "> 2.0x", 
                if ROASGlobal > 2 then "OK" else if ROASGlobal > 1 then "REGULAR" else "ALERTA"},
            {"Total Leads", TotalLeads, "leads", "-", "INFO"},
            {"Total Conversiones", TotalConversiones, "ventas", "-", "INFO"},
            {"Tasa Conversión", Number.Round(TasaConversionGlobal * 100, 2), "%", "> 2%", 
                if TasaConversionGlobal > 0.02 then "OK" else "REVISAR"},
            {"CPA (Costo/Adquisición)", Number.Round(CPAGlobal, 0), "COP", "< 50K", 
                if CPAGlobal < 50000 then "OK" else "ALTO"},
            {"CPL (Costo/Lead)", Number.Round(CPLGlobal, 0), "COP", "< 10K", 
                if CPLGlobal < 10000 then "OK" else "ALTO"},
            {"Mejor Canal", CanalRentable{[canal]}, "-", "-", "INFO"},
            {"ROI Mejor Canal", Number.Round(CanalRentable{[ROI_Promedio]} * 100, 1), "%", "-", "INFO"}
        }
    )
in
    Dashboard`,
      validationMessage: '✅ ¡Excelente! El dashboard ejecutivo permite a la dirección tomar decisiones estratégicas de marketing.'
    }
  ]

  const currentTask = tasksContent[activeTask]

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Laboratorio Práctico 6
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Marketing <span className="text-yellow-200">Analytics</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-4">
            Análisis de campañas digitales: ROI, embudo de conversión, comparación de canales,
            tendencias temporales y dashboards ejecutivos.
          </p>
          <div className="flex items-center gap-4 text-sm font-bold text-white/80">
            <span className="flex items-center gap-2">
              <Megaphone size={18} /> Campañas Digitales
            </span>
            <span className="flex items-center gap-2">
              <TrendingUp size={18} /> ROI y Conversiones
            </span>
            <span className="flex items-center gap-2">
              <PieChart size={18} /> Embudo Marketing
            </span>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <Megaphone size={180} />
        </div>
      </div>

      {/* Study Timer */}
      <StudyTimer moduleId={19} moduleName="Lab: Marketing ROI" />

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Progreso del Laboratorio</h2>
          <span className="text-2xl font-black text-purple-600">{completedCount} / 5</span>
        </div>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-700 shadow-lg shadow-purple-500/20"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        {completedCount === 5 && (
          <div className="mt-4 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 animate-bounce">
            <Trophy className="text-green-600" size={24} />
            <p className="text-sm font-black text-green-700 uppercase tracking-tighter">¡Laboratorio completado! Marketing Analytics Pro 🏆</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Task List Sidebar */}
        <div className="space-y-4">
          {tasksContent.map((task, idx) => (
            <div
              key={idx}
              onClick={() => setActiveTask(idx)}
              className={`p-4 rounded-2xl cursor-pointer transition-all border-2 ${
                activeTask === idx 
                  ? 'border-purple-500 bg-purple-50' 
                  : tasks[idx].completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-100 bg-white hover:border-purple-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                    tasks[idx].completed ? 'bg-green-500 text-white' : 'bg-gray-100'
                  }`}>
                    {tasks[idx].completed ? <CheckCircle size={20} /> : task.icon}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Tarea {idx + 1}</p>
                    <p className="text-xs text-gray-500">{task.difficulty}</p>
                  </div>
                </div>
                {tasks[idx].completed && <CheckCircle size={20} className="text-green-500" />}
              </div>
            </div>
          ))}
        </div>

        {/* Main Task Content */}
        <div className="xl:col-span-2 space-y-6">
          <Card 
            title={`${currentTask.title}`} 
            icon={<PlayCircle size={22} className="text-purple-600" />}
            subtitle={`Dificultad: ${currentTask.difficulty}`}
          >
            <div className="space-y-6">
              {/* Description */}
              <div className="bg-purple-50/50 p-5 rounded-2xl border border-purple-100">
                <p className="text-gray-700 font-medium leading-relaxed">{currentTask.description}</p>
              </div>

              {/* Scenario */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3 flex items-center gap-2">
                  <Target size={16} className="text-purple-600" /> Escenario
                </h4>
                <div className="bg-gray-900 rounded-xl p-5 font-mono text-sm text-gray-300 whitespace-pre-wrap">
                  {currentTask.scenario}
                </div>
              </div>

              {/* Hints */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">💡 Pistas</h4>
                <div className="flex flex-wrap gap-2">
                  {currentTask.hints.map((hint, i) => (
                    <span key={i} className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-xs font-bold border border-yellow-100">
                      {hint}
                    </span>
                  ))}
                </div>
              </div>

              {/* Code Input */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">Tu Solución en M</h4>
                <textarea
                  value={tasks[activeTask].userCode}
                  onChange={(e) => {
                    const newTasks = [...tasks]
                    newTasks[activeTask].userCode = e.target.value
                    setTasks(newTasks)
                  }}
                  placeholder="Escribe tu código M aquí..."
                  className="w-full h-48 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-xl border-2 border-gray-700 focus:border-purple-500 focus:outline-none resize-none"
                  spellCheck={false}
                />
              </div>

              {/* Validation */}
              {tasks[activeTask].validated && (
                <div className={`p-4 rounded-2xl border-2 ${
                  tasks[activeTask].correct 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <p className={`font-bold ${tasks[activeTask].correct ? 'text-green-700' : 'text-red-700'}`}>
                    {tasks[activeTask].correct 
                      ? currentTask.validationMessage 
                      : '❌ Revisa tu código. Asegúrate de usar las funciones sugeridas.'}
                  </p>
                </div>
              )}

              {/* Solution (shown after validation) */}
              {tasks[activeTask].validated && tasks[activeTask].correct && (
                <div>
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">✅ Solución Oficial</h4>
                  <CodeBlock code={currentTask.solution} language="m" />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => validateTask(activeTask, currentTask.expectedPatterns)}
                  className="flex-1 py-4 bg-purple-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-purple-700 transition-all shadow-lg shadow-purple-600/20"
                >
                  Validar Solución
                </button>
                {!tasks[activeTask].validated && (
                  <button
                    onClick={() => {
                      const newTasks = [...tasks]
                      newTasks[activeTask] = { ...newTasks[activeTask], validated: true, correct: true, completed: true }
                      setTasks(newTasks)
                    }}
                    className="px-6 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold text-xs hover:bg-gray-200 transition-all"
                  >
                    Ver Solución
                  </button>
                )}
              </div>
            </div>
          </Card>

          {/* Pro Tip */}
          <ProTip>
            <strong>Consejo de Marketing:</strong> El ROAS objetivo varía por industria. 
            E-commerce: 4:1, SaaS: 3:1, Servicios: 5:1. Ajusta tus benchmarks según tu sector.
          </ProTip>

          {/* Video Tutorial */}
          <Card title="Video Guía" icon={<PlayCircle size={20} />} subtitle="Demostración paso a paso">
            <VideoTutorial 
              title="Marketing Analytics Dashboard en Power BI"
              duration="38:10"
              youtubeId="hB1TG5imZgs"
              description="Cohortes, CAC, LTV, funnel de conversión y ROI de campañas."
            />
          </Card>

          {/* Datasets */}
          <Card title="Datasets de Práctica" icon={<Database size={20} />} subtitle="Archivos para este laboratorio">
            <div className="grid grid-cols-2 gap-3">
              <DownloadDataset 
                filename="marketing_campanas.csv"
                displayName="Campañas Marketing"
                description="Datos de campañas digitales con ROI, leads y conversiones"
                recordCount={10}
              />
              <DownloadDataset 
                filename="marketing_historico.csv"
                displayName="Histórico Anual"
                description="Todas las campañas del último año por canal"
                recordCount={120}
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Lab6_Marketing
