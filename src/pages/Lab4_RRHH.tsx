import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { CheckCircle, PlayCircle, Target, Database, Users, TrendingUp, Award, Trophy } from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

// Estados del laboratorio
interface TaskState {
  completed: boolean
  userCode: string
  validated: boolean
  correct: boolean | null
}

const Lab4_RRHH = () => {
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
      title: 'Tarea 1: Pirámide Organizacional',
      icon: '📊',
      difficulty: 'Intermedio',
      description: 'Crea una jerarquía de empleados por departamento y nivel salarial para visualizar la estructura organizacional.',
      scenario: `La empresa necesita entender su estructura jerárquica.

Debes crear:
• Agrupación por departamento
• Niveles salariales (Junior < $3M, Mid $3-5M, Senior > $5M)
• Conteo de empleados por nivel y departamento
• Porcentaje de cada nivel respecto al total`,
      hints: ['Table.Group', 'Table.AddColumn', 'if...then...else'],
      expectedPatterns: ['group', 'addcolumn', 'if'],
      solution: `let
    // Importar datos de RRHH
    Origen = Csv.Document(File.Contents("rrhh_empleados.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Agregar columna de nivel salarial
    ConNivel = Table.AddColumn(
        Encabezados,
        "Nivel_Jerarquico",
        each 
            if [salario_base] > 5000000 then "Senior"
            else if [salario_base] > 3000000 then "Mid"
            else "Junior",
        type text
    ),
    
    // Agrupar por departamento y nivel
    Agrupado = Table.Group(
        ConNivel,
        {"departamento", "Nivel_Jerarquico"},
        {{
            "Cantidad", each Table.RowCount(_), Int64.Type,
            "Salario_Promedio", each List.Average([salario_base]), type number,
            "Total_Nomina", each List.Sum([salario_base]), type number
        }}
    ),
    
    // Calcular porcentaje
    TotalEmpleados = Table.RowCount(Encabezados),
    ConPorcentaje = Table.AddColumn(
        Agrupado,
        "Porcentaje_Total",
        each [Cantidad] / TotalEmpleados,
        type number
    )
in
    ConPorcentaje`,
      validationMessage: '✅ ¡Excelente! Has creado la pirámide organizacional correctamente.'
    },
    {
      title: 'Tarea 2: Análisis de Antigüedad',
      icon: '⏱️',
      difficulty: 'Intermedio',
      description: 'Calcula la antigüedad real de cada empleado y categoriza según rangos establecidos.',
      scenario: `El área de RRHH necesita analizar la retención de talento.

Tareas:
• Calcular años de servicio desde fecha_contratacion
• Categorizar: Trainee (0-1), Junior (1-3), Pleno (3-7), Senior (7+ años)
• Identificar empleados con más de 5 años (para programa de retención)
• Calcular antigüedad promedio por departamento`,
      hints: ['Date.From', 'Date.Year', 'Duration.Days', 'Number.Round'],
      expectedPatterns: ['date.year', 'date.from', 'antig'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("rrhh_empleados.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Convertir fecha a tipo fecha
    FechaTipada = Table.TransformColumnTypes(
        Encabezados,
        {{"fecha_contratacion", type date}}
    ),
    
    // Calcular años de antigüedad
    ConAntiguedad = Table.AddColumn(
        FechaTipada,
        "Antiguedad_Anios",
        each 
            let
                fechaContratacion = Date.From([fecha_contratacion]),
                hoy = Date.From(DateTime.LocalNow()),
                duracion = Duration.Days(hoy - fechaContratacion) / 365.25
            in
                Number.Round(duracion, 1),
        type number
    ),
    
    // Categorizar por antigüedad
    ConCategoria = Table.AddColumn(
        ConAntiguedad,
        "Categoria_Antiguedad",
        each 
            if [Antiguedad_Anios] >= 7 then "Senior"
            else if [Antiguedad_Anios] >= 3 then "Pleno"
            else if [Antiguedad_Anios] >= 1 then "Junior"
            else "Trainee",
        type text
    ),
    
    // Flag para programa de retención (> 5 años)
    ConRetencion = Table.AddColumn(
        ConCategoria,
        "Programa_Retencion",
        each [Antiguedad_Anios] > 5,
        type logical
    )
in
    ConRetencion`,
      validationMessage: '✅ ¡Perfecto! El análisis de antigüedad es clave para la retención del talento.'
    },
    {
      title: 'Tarea 3: Costo de Nómina',
      icon: '💰',
      difficulty: 'Avanzado',
      description: 'Calcula el costo total de nómina, incluyendo prestaciones y beneficios (factor 1.55 del salario base).',
      scenario: `Finanzas requiere el cálculo completo del costo laboral.

Consideraciones:
• Salario base por empleado
• Factor de costo total: 1.55 (incluye prestaciones, salud, pensión, etc.)
• Costo anual = salario_base * 12 * 1.55
• Agrupar costo total por departamento
• Calcular porcentaje del costo total por área`,
      hints: ['Table.AddColumn', 'Table.Group', 'List.Sum', 'Number.Transform'],
      expectedPatterns: ['addcolumn', 'factor', 'costo'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("rrhh_empleados.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular costo mensual total
    CostoMensual = Table.AddColumn(
        Encabezados,
        "Costo_Mensual_Total",
        each [salario_base] * 1.55,
        type number
    ),
    
    // Calcular costo anual
    CostoAnual = Table.AddColumn(
        CostoMensual,
        "Costo_Anual",
        each [Costo_Mensual_Total] * 12,
        type number
    ),
    
    // Costo total de la empresa
    CostoTotalEmpresa = List.Sum(Table.Column(CostoAnual, "Costo_Anual")),
    
    // Agregar porcentaje de costo
    ConPorcentaje = Table.AddColumn(
        CostoAnual,
        "Porcentaje_Costo_Total",
        each [Costo_Anual] / CostoTotalEmpresa,
        type number
    ),
    
    // Agrupar por departamento
    CostoPorDepto = Table.Group(
        ConPorcentaje,
        {"departamento"},
        {
            {"Empleados", each Table.RowCount(_), Int64.Type},
            {"Costo_Anual_Depto", each List.Sum([Costo_Anual]), type number},
            {"Costo_Promedio_Persona", each List.Average([Costo_Anual]), type number},
            {"Salario_Mas_Alto", each List.Max([salario_base]), type number},
            {"Salario_Mas_Bajo", each List.Min([salario_base]), type number}
        }
    ),
    
    // Calcular % del costo por departamento
    ConPorcentajeDepto = Table.AddColumn(
        CostoPorDepto,
        "Porcentaje_Costo_Empresa",
        each [Costo_Anual_Depto] / CostoTotalEmpresa,
        type number
    )
in
    ConPorcentajeDepto`,
      validationMessage: '✅ ¡Correcto! El análisis de costos es fundamental para la planificación presupuestal.'
    },
    {
      title: 'Tarea 4: Rotación Simulada',
      icon: '🔄',
      difficulty: 'Avanzado',
      description: 'Simula un análisis de rotación de personal identificando empleados "inactivos" y calculando tasas por departamento.',
      scenario: `Simula una situación donde algunos empleados están inactivos.

Escenario:
• El campo "estado" indica: Activo, Inactivo, Vacaciones
• Calcular tasa de rotación por departamento
• Identificar departamentos con mayor inactividad
• Calcular costo de reemplazo (1.5x salario mensual por baja)
• Análisis de empleados activos vs inactivos`,
      hints: ['Table.SelectRows', 'Table.Group', 'List.Count', 'Record.Combine'],
      expectedPatterns: ['selectrows', 'estado', 'activo'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("rrhh_empleados.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Separar activos e inactivos
    EmpleadosActivos = Table.SelectRows(Encabezados, each [estado] = "Activo"),
    EmpleadosInactivos = Table.SelectRows(Encabezados, each [estado] <> "Activo"),
    
    // Calcular costo de reemplazo por inactivos
    CostoReemplazoInactivos = Table.AddColumn(
        EmpleadosInactivos,
        "Costo_Reemplazo",
        each [salario_base] * 1.5,
        type number
    ),
    
    // Resumen por departamento
    ResumenDeptos = Table.Group(
        Encabezados,
        {"departamento"},
        {
            {"Total_Empleados", each Table.RowCount(_), Int64.Type},
            {"Activos", each Table.RowCount(Table.SelectRows(_, each [estado] = "Activo")), Int64.Type},
            {"Inactivos", each Table.RowCount(Table.SelectRows(_, each [estado] <> "Activo")), Int64.Type},
            {"Salario_Promedio", each List.Average([salario_base]), type number}
        }
    ),
    
    // Calcular tasa de rotación
    ConTasaRotacion = Table.AddColumn(
        ResumenDeptos,
        "Tasa_Rotacion",
        each [Inactivos] / [Total_Empleados],
        type number
    ),
    
    // Clasificar riesgo de rotación
    ConRiesgo = Table.AddColumn(
        ConTasaRotacion,
        "Nivel_Riesgo",
        each 
            if [Tasa_Rotacion] > 0.2 then "Alto"
            else if [Tasa_Rotacion] > 0.1 then "Medio"
            else "Bajo",
        type text
    )
in
    ConRiesgo`,
      validationMessage: '✅ ¡Muy bien! El análisis de rotación ayuda a prevenir la fuga de talento.'
    },
    {
      title: 'Tarea 5: Dashboard KPIs RRHH',
      icon: '📈',
      difficulty: 'Experto',
      description: 'Consolida todas las métricas clave en una tabla resumen para dashboard ejecutivo.',
      scenario: `Crea una tabla consolidada con los principales KPIs de RRHH:

Métricas requeridas:
• Headcount total y por departamento
• Costo total de nómina mensual y anual
• Antigüedad promedio de la empresa
• Salario promedio, mediana, máximo, mínimo
• Distribución por nivel jerárquico
• Top 5 empleados con mayor antigüedad
• Costo por departamento (% del total)`,
      hints: ['List.Distinct', 'List.Sum', 'List.Average', 'Table.Sort', 'Table.FirstN'],
      expectedPatterns: ['average', 'sum', 'kpi'],
      solution: `let
    // Importar datos
    Origen = Csv.Document(File.Contents("rrhh_empleados.csv"),[Delimiter=",", Encoding=65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars=true]),
    
    // Calcular antigüedad
    FechaTipada = Table.TransformColumnTypes(Encabezados, {{"fecha_contratacion", type date}}),
    ConAntiguedad = Table.AddColumn(
        FechaTipada,
        "Antiguedad",
        each Number.Round(Duration.Days(Date.From(DateTime.LocalNow()) - Date.From([fecha_contratacion])) / 365.25, 1),
        type number
    ),
    
    // KPIs globales
    Headcount = Table.RowCount(ConAntiguedad),
    NominaMensual = List.Sum(Table.Column(ConAntiguedad, "salario_base")),
    NominaAnual = NominaMensual * 12,
    AntiguedadPromedio = List.Average(Table.Column(ConAntiguedad, "Antiguedad")),
    SalarioPromedio = List.Average(Table.Column(ConAntiguedad, "salario_base")),
    SalarioMediana = List.Median(Table.Column(ConAntiguedad, "salario_base")),
    SalarioMax = List.Max(Table.Column(ConAntiguedad, "salario_base")),
    SalarioMin = List.Min(Table.Column(ConAntiguedad, "salario_base")),
    
    // Top 5 por antigüedad
    OrdenadoAntiguedad = Table.Sort(ConAntiguedad, {{"Antiguedad", Order.Descending}}),
    Top5Antiguedad = Table.FirstN(OrdenadoAntiguedad, 5),
    Top5Resumen = Table.SelectColumns(Top5Antiguedad, {"nombre", "departamento", "cargo", "Antiguedad"}),
    
    // Crear tabla de KPIs
    KPIs = #table(
        {"Metrica", "Valor", "Unidad"},
        {
            {"Headcount Total", Headcount, "personas"},
            {"Nómina Mensual", NominaMensual, "COP"},
            {"Nómina Anual", NominaAnual, "COP"},
            {"Antigüedad Promedio", AntiguedadPromedio, "años"},
            {"Salario Promedio", SalarioPromedio, "COP"},
            {"Salario Mediana", SalarioMediana, "COP"},
            {"Salario Máximo", SalarioMax, "COP"},
            {"Salario Mínimo", SalarioMin, "COP"},
            {"Rango Salarial", SalarioMax - SalarioMin, "COP"}
        }
    )
in
    KPIs`,
      validationMessage: '✅ ¡Excelente! Has creado el dashboard de KPIs consolidado para la alta dirección.'
    }
  ]

  const currentTask = tasksContent[activeTask]

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Laboratorio Práctico 4
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            RRHH <span className="text-yellow-300">Analytics</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-4">
            Análisis avanzado de gestión humana: pirámide organizacional, costos de nómina,
            retención de talento y KPIs ejecutivos con Power BI.
          </p>
          <div className="flex items-center gap-4 text-sm font-bold text-white/80">
            <span className="flex items-center gap-2">
              <Users size={18} /> Gestión de Talento
            </span>
            <span className="flex items-center gap-2">
              <TrendingUp size={18} /> KPIs y Métricas
            </span>
            <span className="flex items-center gap-2">
              <Award size={18} /> Costos y Nómina
            </span>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <Users size={180} />
        </div>
      </div>

      {/* Study Timer */}
      <StudyTimer moduleId={17} moduleName="Lab: RRHH Analytics" />

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Progreso del Laboratorio</h2>
          <span className="text-2xl font-black text-blue-600">{completedCount} / 5</span>
        </div>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-700 shadow-lg shadow-blue-500/20"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        {completedCount === 5 && (
          <div className="mt-4 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 animate-bounce">
            <Trophy className="text-green-600" size={24} />
            <p className="text-sm font-black text-green-700 uppercase tracking-tighter">¡Laboratorio completado! HR Analytics Pro 🏆</p>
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
                  ? 'border-blue-500 bg-blue-50' 
                  : tasks[idx].completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-100 bg-white hover:border-blue-200'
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
            icon={<PlayCircle size={22} className="text-blue-600" />}
            subtitle={`Dificultad: ${currentTask.difficulty}`}
          >
            <div className="space-y-6">
              {/* Description */}
              <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
                <p className="text-gray-700 font-medium leading-relaxed">{currentTask.description}</p>
              </div>

              {/* Scenario */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3 flex items-center gap-2">
                  <Target size={16} className="text-blue-600" /> Escenario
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
                  className="w-full h-48 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-xl border-2 border-gray-700 focus:border-blue-500 focus:outline-none resize-none"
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
                  className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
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
            <strong>Consejo de RRHH:</strong> Siempre valida los cálculos de nómina con doble verificación. 
            Un error en los cálculos de antigüedad o costos puede tener implicaciones legales importantes.
          </ProTip>

          {/* Video Tutorial */}
          <Card title="Video Guía" icon={<PlayCircle size={20} />} subtitle="Demostración paso a paso">
            <VideoTutorial 
              title="Dashboard de RRHH con Power BI"
              duration="35:20"
              youtubeId="0q3UhU0A3Ew"
              description="KPIs de recursos humanos: rotación, headcount, engagement y NPS."
            />
          </Card>

          {/* Datasets */}
          <Card title="Datasets de Práctica" icon={<Database size={20} />} subtitle="Archivos para este laboratorio">
            <div className="grid grid-cols-2 gap-3">
              <DownloadDataset 
                filename="rrhh_empleados.csv"
                displayName="Dataset RRHH"
                description="Empleados, departamentos, salarios y antigüedad"
                recordCount={15}
              />
              <DownloadDataset 
                filename="rrhh_historico.csv"
                displayName="Histórico Rotación"
                description="Movimientos de personal últimos 3 años"
                recordCount={45}
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Lab4_RRHH
