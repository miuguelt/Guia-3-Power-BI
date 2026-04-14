import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { CheckCircle, PlayCircle, Target, Database, Package, Truck, BarChart3, Trophy } from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

// Estados del laboratorio
interface TaskState {
  completed: boolean
  userCode: string
  validated: boolean
  correct: boolean | null
}

const Lab5_Logistica = () => {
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
      title: 'Tarea 1: Análisis ABC de Inventario',
      icon: '📊',
      difficulty: 'Intermedio',
      description: 'Clasifica los productos según el principio 80/20: los que generan el 80% del valor (A), el 15% (B), y el 5% (C).',
      scenario: `El almacén necesita priorizar la gestión de inventario.

Objetivos:
• Calcular el valor total de stock por producto (stock_actual * costo_unitario)
• Ordenar productos por valor descendente
• Calcular % acumulado del valor total
• Clasificar: A (>80% acumulado), B (80-95%), C (95-100%)
• Contar cuántos productos hay en cada categoría`,
      hints: ['Table.AddColumn', 'Table.Sort', 'List.Sum', 'List.Cumulate'],
      expectedPatterns: ['addcolumn', 'sort', 'valor'],
      solution: `let
    // Importar datos de inventario
    Origen = Csv.Document(File.Contents("logistica_inventario.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular valor total por producto
    ConValor = Table.AddColumn(
        Encabezados,
        "Valor_Total",
        each [stock_actual] * [costo_unitario],
        type number
    ),
    
    // Calcular valor total del inventario
    ValorInventarioTotal = List.Sum(Table.Column(ConValor, "Valor_Total")),
    
    // Ordenar por valor descendente
    Ordenado = Table.Sort(ConValor, {{"Valor_Total", Order.Descending}}),
    
    // Agregar índice para cálculo acumulado
    ConIndice = Table.AddIndexColumn(Ordenado, "Indice", 1, 1, Int64.Type),
    
    // Calcular valor acumulado y porcentaje
    ConPorcentaje = Table.AddColumn(
        ConIndice,
        "Porcentaje_Valor",
        each [Valor_Total] / ValorInventarioTotal,
        type number
    ),
    
    // Calcular acumulado (usando generación de lista)
    ConAcumulado = Table.AddColumn(
        ConPorcentaje,
        "Valor_Acumulado",
        each 
            let
                currentIndex = [Indice],
                rows = Table.SelectRows(ConPorcentaje, each [Indice] <= currentIndex),
                suma = List.Sum(Table.Column(rows, "Porcentaje_Valor"))
            in
                suma,
        type number
    ),
    
    // Clasificar ABC
    ClasificacionABC = Table.AddColumn(
        ConAcumulado,
        "Clasificacion_ABC",
        each 
            if [Valor_Acumulado] <= 0.80 then "A"
            else if [Valor_Acumulado] <= 0.95 then "B"
            else "C",
        type text
    ),
    
    // Resumen por categoría
    ResumenABC = Table.Group(
        ClasificacionABC,
        {"Clasificacion_ABC"},
        {
            {"Cantidad_Productos", each Table.RowCount(_), Int64.Type},
            {"Valor_Total_Categoria", each List.Sum([Valor_Total]), type number},
            {"Porcentaje_Categoria", each List.Sum([Porcentaje_Valor]), type number}
        }
    )
in
    ResumenABC`,
      validationMessage: '✅ ¡Perfecto! El análisis ABC permite enfocar esfuerzos en los productos más importantes.'
    },
    {
      title: 'Tarea 2: Detección de Stock Bajo',
      icon: '⚠️',
      difficulty: 'Intermedio',
      description: 'Identifica productos con stock bajo que necesitan reabastecimiento urgente y calcula cantidad a ordenar.',
      scenario: `El sistema de inventario debe alertar sobre productos críticos.

Criterios:
• Stock actual < stock_minimo = "CRÍTICO"
• Stock actual entre min y max = "NORMAL"
• Stock actual > stock_maximo = "SOBRESTOCK"
• Para productos críticos: Cantidad a ordenar = stock_maximo - stock_actual
• Calcular días de inventario disponible = stock_actual / rotacion_mensual * 30`,
      hints: ['Table.AddColumn', 'if...then...else', 'Number.IntegerDivide'],
      expectedPatterns: ['if', 'stock_minimo', 'critico'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("logistica_inventario.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Determinar estado del stock
    ConEstado = Table.AddColumn(
        Encabezados,
        "Estado_Stock",
        each 
            if [stock_actual] < [stock_minimo] then "CRITICO"
            else if [stock_actual] > [stock_maximo] then "SOBRESTOCK"
            else "NORMAL",
        type text
    ),
    
    // Calcular cantidad a ordenar (solo para críticos)
    ConOrdenar = Table.AddColumn(
        ConEstado,
        "Cantidad_a_Ordenar",
        each 
            if [Estado_Stock] = "CRITICO" then [stock_maximo] - [stock_actual]
            else 0,
        type number
    ),
    
    // Calcular días de inventario disponible
    ConDias = Table.AddColumn(
        ConOrdenar,
        "Dias_Inventario",
        each 
            if [rotacion_mensual] > 0 then 
                Number.Round([stock_actual] / [rotacion_mensual] * 30, 1)
            else 
                999,
        type number
    ),
    
    // Nivel de urgencia
    ConUrgencia = Table.AddColumn(
        ConDias,
        "Nivel_Urgencia",
        each 
            if [Dias_Inventario] < 7 then "ALTA"
            else if [Dias_Inventario] < 15 then "MEDIA"
            else if [Dias_Inventario] < 30 then "BAJA"
            else "SIN_URGENCIA",
        type text
    ),
    
    // Filtrar solo productos que requieren acción
    RequierenAccion = Table.SelectRows(
        ConUrgencia,
        each [Estado_Stock] = "CRITICO" or [Estado_Stock] = "SOBRESTOCK"
    )
in
    RequierenAccion`,
      validationMessage: '✅ ¡Correcto! La detección temprana de stock bajo evita quiebres de inventario.'
    },
    {
      title: 'Tarea 3: Rotación y Productos Lentos',
      icon: '🐌',
      difficulty: 'Avanzado',
      description: 'Analiza la rotación de inventario y detecta productos de movimiento lento que generan costos de almacenamiento.',
      scenario: `Identificar productos que generan costos sin rotar adecuadamente.

Métricas requeridas:
• Rotación de inventario = rotacion_mensual / stock_actual * 100
• Categorizar: Alta (>50%), Media (20-50%), Baja (<20%), Obsoleto (0%)
• Costo de almacenamiento anual = valor_total_stock * 0.25 (25% anual)
• Identificar productos que no han rotado en 90 días
• Calcular valor del inventario obsoleto`,
      hints: ['Table.AddColumn', 'Number.Round', 'Table.SelectRows', 'List.Sum'],
      expectedPatterns: ['rotacion', 'almacenamiento', 'obsoleto'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("logistica_inventario.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular valor total de stock
    ConValor = Table.AddColumn(
        Encabezados,
        "Valor_Stock",
        each [stock_actual] * [costo_unitario],
        type number
    ),
    
    // Calcular índice de rotación (%)
    ConRotacion = Table.AddColumn(
        ConValor,
        "Indice_Rotacion",
        each 
            if [stock_actual] > 0 then
                Number.Round([rotacion_mensual] / [stock_actual] * 100, 2)
            else
                0,
        type number
    ),
    
    // Categorizar rotación
    ConCategoria = Table.AddColumn(
        ConRotacion,
        "Categoria_Rotacion",
        each 
            if [Indice_Rotacion] = 0 then "OBSOLETO"
            else if [Indice_Rotacion] < 20 then "BAJA"
            else if [Indice_Rotacion] < 50 then "MEDIA"
            else "ALTA",
        type text
    ),
    
    // Calcular costo de almacenamiento anual (25% del valor)
    ConCostoAlmacen = Table.AddColumn(
        ConCategoria,
        "Costo_Almacenamiento_Anual",
        each [Valor_Stock] * 0.25,
        type number
    ),
    
    // Calcular meses de inventario
    ConMeses = Table.AddColumn(
        ConCostoAlmacen,
        "Meses_Inventario",
        each 
                    if [rotacion_mensual] > 0 then
                Number.Round([stock_actual] / [rotacion_mensual], 1)
            else
                999,
        type number
    ),
    
    // Identificar obsoletos (>3 meses sin rotación)
    EsObsoleto = Table.AddColumn(
        ConMeses,
        "Es_Obsoleto",
        each [rotacion_mensual] = 0 or [Meses_Inventario] > 3,
        type logical
    ),
    
    // Resumen de obsolescencia
    ValorObsoleto = List.Sum(
        Table.Column(
            Table.SelectRows(EsObsoleto, each [Es_Obsoleto] = true),
            "Valor_Stock"
        )
    ),
    
    // Agregar información de valor obsoleto
    ConResumen = Table.AddColumn(
        EsObsoleto,
        "Valor_Obsoleto_Total",
        each ValorObsoleto,
        type number
    )
in
    ConResumen`,
      validationMessage: '✅ ¡Excelente! Identificar inventario lento es crucial para liberar capital de trabajo.'
    },
    {
      title: 'Tarea 4: Análisis por Ubicación',
      icon: '📍',
      difficulty: 'Avanzado',
      description: 'Optimiza el almacén analizando la distribución de productos por zonas y su eficiencia operativa.',
      scenario: `El layout del almacén necesita ser optimizado.

Análisis requerido:
• Agrupar productos por ubicacion_almacen (Zona A1, B2, etc.)
• Calcular valor total y cantidad de SKUs por zona
• Determinar densidad de valor = valor_total / cantidad de productos
• Identificar zonas con mayor rotación promedio
• Calcular % del inventario total por zona
• Sugerir reubicación de productos de alta rotación`,
      hints: ['Table.Group', 'List.Average', 'List.Sum', 'Table.RowCount'],
      expectedPatterns: ['group', 'ubicacion', 'zona'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("logistica_inventario.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular valor total
    ConValor = Table.AddColumn(
        Encabezados,
        "Valor_Total",
        each [stock_actual] * [costo_unitario],
        type number
    ),
    
    // Agrupar por zona/ubicación
    PorZona = Table.Group(
        ConValor,
        {"ubicacion_almacen"},
        {
            {"Cantidad_SKUs", each Table.RowCount(_), Int64.Type},
            {"Valor_Total_Zona", each List.Sum([Valor_Total]), type number},
            {"Stock_Total_Unidades", each List.Sum([stock_actual]), Int64.Type},
            {"Rotacion_Promedio", each List.Average([rotacion_mensual]), type number},
            {"Costo_Unitario_Promedio", each List.Average([costo_unitario]), type number},
            {"Productos_Criticos", each Table.RowCount(Table.SelectRows(_, each [stock_actual] < [stock_minimo])), Int64.Type}
        }
    ),
    
    // Calcular valor total del inventario para porcentajes
    ValorTotalInventario = List.Sum(Table.Column(ConValor, "Valor_Total")),
    
    // Agregar porcentajes
    ConPorcentajes = Table.AddColumn(
        PorZona,
        "Porcentaje_Valor_Total",
        each [Valor_Total_Zona] / ValorTotalInventario,
        type number
    ),
    
    // Calcular densidad de valor
    ConDensidad = Table.AddColumn(
        ConPorcentajes,
        "Densidad_Valor",
        each [Valor_Total_Zona] / [Cantidad_SKUs],
        type number
    ),
    
    // Clasificar eficiencia de zona
    ConEficiencia = Table.AddColumn(
        ConDensidad,
        "Eficiencia_Zona",
        each 
            if [Rotacion_Promedio] > 20 and [Densidad_Valor] > 50000000 then "OPTIMIZADA"
            else if [Rotacion_Promedio] > 10 then "ACEPTABLE"
            else "NECESITA_MEJORA",
        type text
    ),
    
    // Ordenar por valor total descendente
    Ordenado = Table.Sort(ConEficiencia, {{"Valor_Total_Zona", Order.Descending}})
in
    Ordenado`,
      validationMessage: '✅ ¡Muy bien! Optimizar la distribución física reduce tiempos de picking y costos operativos.'
    },
    {
      title: 'Tarea 5: Dashboard KPIs Supply Chain',
      icon: '🎯',
      difficulty: 'Experto',
      description: 'Consolida métricas clave de supply chain en un dashboard ejecutivo con indicadores de desempeño.',
      scenario: `Crea un resumen ejecutivo con los KPIs más importantes:

Métricas globales:
• Valor total del inventario (suma de todos los productos)
• Número total de SKUs únicos
• Valor promedio por SKU
• Rotación promedio del almacén
• Porcentaje de productos con stock crítico
• Valor del inventario en riesgo (crítico + sobre-stock)
• Disponibilidad de inventario (% con stock > mínimo)
• Top 5 productos de mayor valor
• Top 5 productos de mayor rotación`,
      hints: ['List.Sum', 'Table.RowCount', 'List.Average', 'Table.Sort', 'Table.FirstN', 'Table.SelectRows'],
      expectedPatterns: ['kpi', 'valor_total', 'rotacion'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("logistica_inventario.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular métricas base
    ValorTotal = Table.AddColumn(
        Encabezados,
        "Valor_Total",
        each [stock_actual] * [costo_unitario],
        type number
    ),
    
    // KPIs globales
    TotalSKUs = Table.RowCount(ValorTotal),
    ValorInventario = List.Sum(Table.Column(ValorTotal, "Valor_Total")),
    UnidadesTotales = List.Sum(Table.Column(ValorTotal, "stock_actual")),
    ValorPromedioSKU = ValorInventario / TotalSKUs,
    RotacionPromedio = List.Average(Table.Column(ValorTotal, "rotacion_mensual")),
    
    // Productos críticos
    ProductosCriticos = Table.SelectRows(ValorTotal, each [stock_actual] < [stock_minimo]),
    CantidadCriticos = Table.RowCount(ProductosCriticos),
    PorcentajeCriticos = CantidadCriticos / TotalSKUs,
    ValorCriticos = List.Sum(Table.Column(ProductosCriticos, "Valor_Total")),
    
    // Sobre-stock
    ProductosSobreStock = Table.SelectRows(ValorTotal, each [stock_actual] > [stock_maximo]),
    ValorSobreStock = List.Sum(Table.Column(ProductosSobreStock, "Valor_Total")),
    
    // Inventario en riesgo
    ValorRiesgo = ValorCriticos + ValorSobreStock,
    
    // Disponibilidad
    ProductosDisponibles = Table.SelectRows(ValorTotal, each [stock_actual] >= [stock_minimo]),
    PorcentajeDisponibilidad = Table.RowCount(ProductosDisponibles) / TotalSKUs,
    
    // Cobertura promedio (días)
    CoberturaPromedio = List.Average(
        Table.Column(
            Table.AddColumn(ValorTotal, "Cobertura", each 
                if [rotacion_mensual] > 0 then [stock_actual] / [rotacion_mensual] * 30 else 999
            ),
            "Cobertura"
        )
    ),
    
    // Top 5 por valor
    Top5Valor = Table.FirstN(
        Table.Sort(ValorTotal, {{"Valor_Total", Order.Descending}}),
        5
    ),
    
    // Top 5 por rotación
    Top5Rotacion = Table.FirstN(
        Table.Sort(ValorTotal, {{"rotacion_mensual", Order.Descending}}),
        5
    ),
    
    // Tabla de KPIs consolidada
    KPIs = #table(
        {"KPI", "Valor", "Unidad", "Benchmark", "Estado"},
        {
            {"Total SKUs", TotalSKUs, "productos", "-", "INFO"},
            {"Valor Inventario", ValorInventario, "COP", "-", "INFO"},
            {"Valor Promedio/SKU", Number.Round(ValorPromedioSKU, 0), "COP", "> 1M", if ValorPromedioSKU > 1000000 then "OK" else "REVISAR"},
            {"Rotación Promedio", Number.Round(RotacionPromedio, 1), "unid/mes", "> 20", if RotacionPromedio > 20 then "OK" else "BAJA"},
            {"Stock Crítico %", Number.Round(PorcentajeCriticos * 100, 1), "%", "< 10%", if PorcentajeCriticos < 0.1 then "OK" else "ALERTA"},
            {"Disponibilidad", Number.Round(PorcentajeDisponibilidad * 100, 1), "%", "> 95%", if PorcentajeDisponibilidad > 0.95 then "OK" else "ALERTA"},
            {"Valor en Riesgo", ValorRiesgo, "COP", "< 20%", if ValorRiesgo / ValorInventario < 0.2 then "OK" else "ALERTA"},
            {"Cobertura Promedio", Number.Round(CoberturaPromedio, 0), "días", "30-60", 
                if CoberturaPromedio >= 30 and CoberturaPromedio <= 60 then "OK" 
                else if CoberturaPromedio < 30 then "BAJO" 
                else "ALTO"}
        }
    )
in
    KPIs`,
      validationMessage: '✅ ¡Excelente! El dashboard de KPIs permite a la dirección tomar decisiones basadas en datos.'
    }
  ]

  const currentTask = tasksContent[activeTask]

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Laboratorio Práctico 5
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Supply Chain <span className="text-yellow-200">Analytics</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-4">
            Optimización de inventarios, análisis ABC, detección de stock crítico,
            rotación de productos y KPIs logísticos con Power BI.
          </p>
          <div className="flex items-center gap-4 text-sm font-bold text-white/80">
            <span className="flex items-center gap-2">
              <Package size={18} /> Gestión de Stock
            </span>
            <span className="flex items-center gap-2">
              <Truck size={18} /> Supply Chain
            </span>
            <span className="flex items-center gap-2">
              <BarChart3 size={18} /> KPIs Logísticos
            </span>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <Package size={180} />
        </div>
      </div>

      {/* Study Timer */}
      <StudyTimer moduleId={18} moduleName="Lab: Supply Chain" />

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Progreso del Laboratorio</h2>
          <span className="text-2xl font-black text-orange-600">{completedCount} / 5</span>
        </div>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-700 shadow-lg shadow-orange-500/20"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        {completedCount === 5 && (
          <div className="mt-4 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 animate-bounce">
            <Trophy className="text-green-600" size={24} />
            <p className="text-sm font-black text-green-700 uppercase tracking-tighter">¡Laboratorio completado! Supply Chain Expert 🏆</p>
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
                  ? 'border-orange-500 bg-orange-50' 
                  : tasks[idx].completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-100 bg-white hover:border-orange-200'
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
            icon={<PlayCircle size={22} className="text-orange-600" />}
            subtitle={`Dificultad: ${currentTask.difficulty}`}
          >
            <div className="space-y-6">
              {/* Description */}
              <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-100">
                <p className="text-gray-700 font-medium leading-relaxed">{currentTask.description}</p>
              </div>

              {/* Scenario */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3 flex items-center gap-2">
                  <Target size={16} className="text-orange-600" /> Escenario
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
                  className="w-full h-48 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-xl border-2 border-gray-700 focus:border-orange-500 focus:outline-none resize-none"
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
                  className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20"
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
            <strong>Consejo Logístico:</strong> El análisis ABC no es estático. Reevalúa las clasificaciones 
            trimestralmente ya que la demanda de los productos cambia con la temporada y tendencias del mercado.
          </ProTip>

          {/* Video Tutorial */}
          <Card title="Video Guía" icon={<PlayCircle size={20} />} subtitle="Demostración paso a paso">
            <VideoTutorial 
              title="Curso Power BI - Análisis de Inventario"
              duration="42:45"
              youtubeId="KJ1c1Rz-zkU"
              description="Supply chain dashboard: inventario, rotación de stock, ABC de proveedores."
            />
          </Card>

          {/* Datasets */}
          <Card title="Datasets de Práctica" icon={<Database size={20} />} subtitle="Archivos para este laboratorio">
            <div className="grid grid-cols-2 gap-3">
              <DownloadDataset 
                filename="logistica_inventario.csv"
                displayName="Inventario General"
                description="Stock, ubicaciones, costos y rotación de productos"
                recordCount={15}
              />
              <DownloadDataset 
                filename="logistica_movimientos.csv"
                displayName="Movimientos"
                description="Entradas y salidas de almacén último trimestre"
                recordCount={150}
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Lab5_Logistica
